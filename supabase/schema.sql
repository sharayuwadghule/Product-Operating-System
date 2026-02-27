-- Enable Row Level Security (RLS)
alter default privileges in schema public grant all on tables to postgres, anon, authenticated, service_role;

-- 1. Products Table
create table products (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  description text,
  current_stage integer default 1 check (current_stage >= 1 and current_stage <= 9),
  status text default 'active' check (status in ('active', 'paused', 'completed', 'killed')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table products enable row level security;

create policy "Users can view their own products" on products
  for select using (auth.uid() = user_id);

create policy "Users can insert their own products" on products
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own products" on products
  for update using (auth.uid() = user_id);

create policy "Users can delete their own products" on products
  for delete using (auth.uid() = user_id);

-- 2. Stage Progress Table (Tracks completion status of each stage for each product)
create table product_stages (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references products(id) on delete cascade not null,
  stage_number integer not null check (stage_number >= 1 and stage_number <= 9),
  status text default 'locked' check (status in ('locked', 'open', 'completed')),
  started_at timestamptz,
  completed_at timestamptz,
  notes text,
  created_at timestamptz default now(),
  unique(product_id, stage_number)
);

alter table product_stages enable row level security;

create policy "Users can view stages of their products" on product_stages
  for select using (exists (select 1 from products where products.id = product_stages.product_id and products.user_id = auth.uid()));

create policy "Users can update stages of their products" on product_stages
  for update using (exists (select 1 from products where products.id = product_stages.product_id and products.user_id = auth.uid()));

create policy "Users can insert stages of their products" on product_stages
  for insert with check (exists (select 1 from products where products.id = product_stages.product_id and products.user_id = auth.uid())); -- Trigger will handle initial creation usually

-- 3. Checklist Items (Tracks individual checklist items per stage)
create table stage_checklist_items (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references products(id) on delete cascade not null,
  stage_number integer not null,
  description text not null,
  is_completed boolean default false,
  type text default 'activity' check (type in ('entry', 'exit', 'activity')),
  created_at timestamptz default now()
);

alter table stage_checklist_items enable row level security;

create policy "Users can modify checklists of their products" on stage_checklist_items
  for all using (exists (select 1 from products where products.id = stage_checklist_items.product_id and products.user_id = auth.uid()));

-- 4. Artifacts (Tracks the mandatory outputs)
create table stage_artifacts (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references products(id) on delete cascade not null,
  stage_number integer not null,
  name text not null,
  type text not null check (type in ('text', 'link', 'file')),
  content text, -- Stores text content or URL
  is_mandatory boolean default true,
  created_at timestamptz default now()
);

alter table stage_artifacts enable row level security;

create policy "Users can modify artifacts of their products" on stage_artifacts
  for all using (exists (select 1 from products where products.id = stage_artifacts.product_id and products.user_id = auth.uid()));

-- 5. User Stack Table
create table user_stack (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  category text,
  description text,
  status text default 'Active' check (status in ('Active', 'Pending', 'Archived')),
  icon_name text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table user_stack enable row level security;

create policy "Users can manage their own stack" on user_stack
  for all using (auth.uid() = user_id);

-- 6. User Settings Table
create table user_settings (
  user_id uuid references auth.users(id) on delete cascade primary key,
  display_name text,
  organization text,
  email text,
  notifications jsonb default '{"stageTransitions": true, "criteriaBreach": true, "dataSync": false}'::jsonb,
  appearance jsonb default '{"theme": "light", "accentColor": "green"}'::jsonb,
  updated_at timestamptz default now()
);

alter table user_settings enable row level security;

create policy "Users can manage their own settings" on user_settings
  for all using (auth.uid() = user_id);

-- Function to initialize stages when a product is created
create or replace function public.handle_new_product()
returns trigger as $$
begin
  -- Create initial stage entry (Stage 1 is open, others locked)
  insert into public.product_stages (product_id, stage_number, status, started_at)
  values (new.id, 1, 'open', now());

  return new;
end;
$$ language plpgsql security definer;

create trigger on_product_created
  after insert on public.products
  for each row execute procedure public.handle_new_product();

-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.user_settings (user_id, email)
  values (new.id, new.email);

  -- Add default stack items
  insert into public.user_stack (user_id, name, category, description, status, icon_name)
  values 
    (new.id, 'Supabase', 'Database & Auth', 'Universal backend for all products.', 'Active', 'Database'),
    (new.id, 'Vercel', 'Deployment', 'Cloud hosting and edge functions.', 'Active', 'Cloud'),
    (new.id, 'PostHog', 'Intelligence', 'Product analytics and session replay.', 'Active', 'Globe');

  return new;
end;
$$ language plpgsql security definer;

-- Trigger to handle new user signup
-- Note: This trigger should be on auth.users, but since we can't easily do that here, 
-- we define it as a reference. In a real Supabase setup, you'd run this manually.
-- drop trigger if exists on_auth_user_created on auth.users;
-- create trigger on_auth_user_created
--   after insert on auth.users
--   for each row execute procedure public.handle_new_user();
