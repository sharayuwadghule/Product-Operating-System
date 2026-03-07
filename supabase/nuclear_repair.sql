-- 🚨 NUCLEAR REPAIR: FOREIGN KEY CONFLICT 🚨
-- This script fixes the "Key not present in table profiles" error.

-- 1. Identify and Drop the offending constraint
-- Some previous script linked products to a "profiles" table. 
-- We'll re-link it directly to auth.users for industrial stability.

ALTER TABLE products DROP CONSTRAINT IF EXISTS products_user_id_fkey;

-- 2. Re-establish the link directly to Supabase Auth
ALTER TABLE products 
ADD CONSTRAINT products_user_id_fkey 
FOREIGN KEY (user_id) 
REFERENCES auth.users(id) 
ON DELETE CASCADE;

-- 3. ENSURE the current user has a record in products if needed (Metadata check)
-- Re-confirming column default
ALTER TABLE products ALTER COLUMN user_id SET DEFAULT auth.uid();

-- 4. CLEAN up previous policy naming conflicts
DROP POLICY IF EXISTS "Products_Universal_Insert" ON products;
DROP POLICY IF EXISTS "Products_Owner_Access" ON products;
DROP POLICY IF EXISTS "Products_Bypass_Insert" ON products;
DROP POLICY IF EXISTS "Products_Private_Select" ON products;

-- 5. APPLY FINAL INDUSTRIAL POLICIES
CREATE POLICY "industrial_insert" ON products FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "industrial_select" ON products FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "industrial_update" ON products FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "industrial_delete" ON products FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Success Confirmation
SELECT 'NUCLEAR REPAIR SUCCESSFUL: Product link restored to auth.users' as status;
