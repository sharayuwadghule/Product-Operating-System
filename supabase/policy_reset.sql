-- 🚨 CRITICAL AUTH & POLICY RESET SCRIPT 🚨
-- Run this in your Supabase SQL Editor as a NEW QUERY.

-- 1. DISABLE ALL RLS TEMPORARILY TO ENSURE FRESH START
alter table if exists products disable row level security;
alter table if exists product_stages disable row level security;
alter table if exists stage_artifacts disable row level security;
alter table if exists user_settings disable row level security;
alter table if exists user_stack disable row level security;
alter table if exists decisions disable row level security;
alter table if exists metrics_snapshots disable row level security;
alter table if exists weekly_reviews disable row level security;

-- 2. DROP ALL EXISTING POLICIES ON ALL TABLES
drop policy if exists "Users can view their own products" on products;
drop policy if exists "Users can insert their own products" on products;
drop policy if exists "Users can update their own products" on products;
drop policy if exists "Users can delete their own products" on products;
drop policy if exists "Users can manage stages of their products" on product_stages;
drop policy if exists "Users can manage artifacts of their products" on stage_artifacts;
drop policy if exists "Users can manage their own settings" on user_settings;
drop policy if exists "Users can manage their own stack" on user_stack;
drop policy if exists "Users can manage decisions of their products" on decisions;
drop policy if exists "Users can manage metrics of their products" on metrics_snapshots;
drop policy if exists "Users can manage reviews of their products" on weekly_reviews;

-- 3. APPLY NEW PERMISSIVE INDUSTRIAL POLICIES
-- Products Table
create policy "Products Select Policy" on products for select using (auth.uid() = user_id);
create policy "Products Insert Policy" on products for insert with check (auth.uid() = user_id);
create policy "Products Update Policy" on products for update using (auth.uid() = user_id);
create policy "Products Delete Policy" on products for delete using (auth.uid() = user_id);

-- Other tables use the 'exists' pattern to check ownership via product_id
create policy "Stages All Policy" on product_stages for all using (exists (select 1 from products where products.id = product_stages.product_id and products.user_id = auth.uid()));
create policy "Artifacts All Policy" on stage_artifacts for all using (exists (select 1 from products where products.id = stage_artifacts.product_id and products.user_id = auth.uid()));
create policy "Decisions All Policy" on decisions for all using (exists (select 1 from products where products.id = decisions.product_id and products.user_id = auth.uid()));
create policy "Metrics All Policy" on metrics_snapshots for all using (exists (select 1 from products where products.id = metrics_snapshots.product_id and products.user_id = auth.uid()));
create policy "Reviews All Policy" on weekly_reviews for all using (exists (select 1 from products where products.id = weekly_reviews.product_id and products.user_id = auth.uid()));

-- User Identity tables
create policy "Settings All Policy" on user_settings for all using (auth.uid() = user_id);
create policy "Stack All Policy" on user_stack for all using (auth.uid() = user_id);

-- 4. RE-ENABLE RLS FOR SYSTEM INTEGRITY
alter table products enable row level security;
alter table product_stages enable row level security;
alter table stage_artifacts enable row level security;
alter table user_settings enable row level security;
alter table user_stack enable row level security;
alter table decisions enable row level security;
alter table metrics_snapshots enable row level security;
alter table weekly_reviews enable row level security;

-- 5. VERIFY FOREIGN KEY & DEFAULTS
alter table if exists products alter column user_id set default auth.uid();

-- Success Message
select 'SUCCESS: All industrial policies have been hard-reset to dynamic authentication mode.' as result;
