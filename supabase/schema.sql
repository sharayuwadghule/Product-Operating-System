-- Enable Row Level Security (RLS)
alter default privileges in schema public grant all on tables to postgres, anon, authenticated, service_role;

-- 1. Products Table
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null,
  description text,
  current_stage integer default 1 check (current_stage >= 1 and current_stage <= 9),
  status text default 'active' check (status in ('active', 'paused', 'completed', 'killed')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table products enable row level security;

-- Policy Fix: 
-- 1. 'for select' - OK
-- 2. 'for insert' - IMPORTANT: Check must be (auth.uid() = user_id)
-- 3. 'for update' - OK
-- 4. 'for delete' - OK

do $$ begin
  drop policy if exists "Users can view their own products" on products;
  create policy "Users can view their own products" on products for select using (auth.uid() = user_id);
exception when others then null; end $$;

do $$ begin
  drop policy if exists "Users can insert their own products" on products;
  -- Note: With default auth.uid(), user_id is NOT 'passed' in the insert, but we still need to allow it.
  create policy "Users can insert their own products" on products for insert with check (auth.uid() = user_id);
exception when others then null; end $$;

do $$ begin
  drop policy if exists "Users can update their own products" on products;
  create policy "Users can update their own products" on products for update using (auth.uid() = user_id);
exception when others then null; end $$;

do $$ begin
  drop policy if exists "Users can delete their own products" on products;
  create policy "Users can delete their own products" on products for delete using (auth.uid() = user_id);
exception when others then null; end $$;

-- 2. Stage Progress Table
create table if not exists product_stages (
  id uuid default gen_random_uuid() primary key,
  product_id uuid not null references products(id) on delete cascade,
  stage_number integer not null check (stage_number >= 1 and stage_number <= 9),
  status text not null default 'locked' check (status in ('locked', 'in_progress', 'completed', 'failed')),
  started_at timestamptz,
  completed_at timestamptz,
  notes text,
  created_at timestamptz default now(),
  unique(product_id, stage_number)
);

alter table product_stages enable row level security;

do $$ begin
  drop policy if exists "Users can manage stages of their products" on product_stages;
  create policy "Users can manage stages of their products" on product_stages for all 
  using (exists (select 1 from products where products.id = product_stages.product_id and products.user_id = auth.uid()));
exception when others then null; end $$;

-- 3. Artifacts Table
create table if not exists stage_artifacts (
  id uuid default gen_random_uuid() primary key,
  product_id uuid not null references products(id) on delete cascade,
  stage_number integer not null,
  artifact_type text not null,
  content jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(product_id, stage_number, artifact_type)
);

alter table stage_artifacts enable row level security;

do $$ begin
  drop policy if exists "Users can manage artifacts of their products" on stage_artifacts;
  create policy "Users can manage artifacts of their products" on stage_artifacts for all 
  using (exists (select 1 from products where products.id = stage_artifacts.product_id and products.user_id = auth.uid()));
exception when others then null; end $$;

-- 4. User Settings Table
create table if not exists user_settings (
  user_id uuid not null references auth.users(id) on delete cascade primary key default auth.uid(),
  display_name text,
  organization text,
  email text,
  notifications jsonb default '{"stageTransitions": true, "criteriaBreach": true, "dataSync": false}'::jsonb,
  appearance jsonb default '{"theme": "light", "accentColor": "green"}'::jsonb,
  updated_at timestamptz default now()
);

alter table user_settings enable row level security;

do $$ begin
  drop policy if exists "Users can manage their own settings" on user_settings;
  create policy "Users can manage their own settings" on user_settings for all using (auth.uid() = user_id);
exception when others then null; end $$;

-- 5. User Stack Table
create table if not exists user_stack (
  id uuid default gen_random_uuid() primary key,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null,
  category text,
  description text,
  status text default 'Active' check (status in ('Active', 'Pending', 'Archived')),
  cost numeric default 0,
  url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table user_stack enable row level security;

do $$ begin
  drop policy if exists "Users can manage their own stack" on user_stack;
  create policy "Users can manage their own stack" on user_stack for all using (auth.uid() = user_id);
exception when others then null; end $$;

-- 6. Decisions Table
create table if not exists decisions (
  id uuid default gen_random_uuid() primary key,
  product_id uuid not null references products(id) on delete cascade,
  stage_number integer,
  decision_type text check (decision_type in ('enter_stage', 'exit_stage', 'pivot', 'kill', 'scale')),
  rationale text,
  metrics_context jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

alter table decisions enable row level security;

do $$ begin
  drop policy if exists "Users can manage decisions of their products" on decisions;
  create policy "Users can manage decisions of their products" on decisions for all 
  using (exists (select 1 from products where products.id = decisions.product_id and products.user_id = auth.uid()));
exception when others then null; end $$;

-- 7. Metrics Snapshots
create table if not exists metrics_snapshots (
  id uuid default gen_random_uuid() primary key,
  product_id uuid not null references products(id) on delete cascade,
  week_start_date date not null,
  activation_rate numeric,
  retention_rate numeric,
  conversion_rate numeric,
  revenue numeric,
  churn_rate numeric,
  notes text,
  created_at timestamptz default now(),
  unique(product_id, week_start_date)
);

alter table metrics_snapshots enable row level security;

do $$ begin
  drop policy if exists "Users can manage metrics of their products" on metrics_snapshots;
  create policy "Users can manage metrics of their products" on metrics_snapshots for all 
  using (exists (select 1 from products where products.id = metrics_snapshots.product_id and products.user_id = auth.uid()));
exception when others then null; end $$;

-- 8. Weekly Reviews Table
create table if not exists weekly_reviews (
  id uuid default gen_random_uuid() primary key,
  product_id uuid not null references products(id) on delete cascade,
  week_start date not null,
  summary text,
  actions_for_next_week jsonb default '[]'::jsonb,
  created_at timestamptz default now(),
  unique(product_id, week_start)
);

alter table weekly_reviews enable row level security;

do $$ begin
  drop policy if exists "Users can manage reviews of their products" on weekly_reviews;
  create policy "Users can manage reviews of their products" on weekly_reviews for all 
  using (exists (select 1 from products where products.id = weekly_reviews.product_id and products.user_id = auth.uid()));
exception when others then null; end $$;


-- --- TRIGGERS ---

create or replace function public.handle_new_product()
returns trigger as $$
begin
  insert into public.product_stages (product_id, stage_number, status, started_at)
  values (new.id, 1, 'in_progress', now());
  
  insert into public.product_stages (product_id, stage_number, status)
  select new.id, s, 'locked' from generate_series(2, 9) s;

  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_product_created on public.products;
create trigger on_product_created
  after insert on public.products
  for each row execute procedure public.handle_new_product();
