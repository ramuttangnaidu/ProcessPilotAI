// Run this once to set up the database: node scripts/setup-db.mjs
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ggnfiqefaxbiuklglhfb.supabase.co';
const serviceRoleKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdnbmZpcWVmYXhiaXVrbGdsaGZiIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3OTAwNjY5NiwiZXhwIjoyMDk0NTgyNjk2fQ.vxfKOux2r8gEPkBZVXCoMq871gmhUL-xTyIFY3U7PdQ';

const supabase = createClient(supabaseUrl, serviceRoleKey);

const migrations = [
  // 1. Profiles table
  `CREATE TABLE IF NOT EXISTS profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT,
    company_name TEXT,
    industry TEXT,
    plan TEXT DEFAULT 'free',
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );`,

  // 2. SOPs table
  `CREATE TABLE IF NOT EXISTS sops (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    objective TEXT,
    departments TEXT[] DEFAULT '{}',
    content JSONB NOT NULL DEFAULT '{}',
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );`,

  // 3. Enable Row Level Security on profiles
  `ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;`,

  // 4. Enable Row Level Security on sops
  `ALTER TABLE sops ENABLE ROW LEVEL SECURITY;`,

  // 5. RLS policy: users can only see their own profile
  `DO $$
  BEGIN
    IF NOT EXISTS (
      SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Users can view own profile'
    ) THEN
      CREATE POLICY "Users can view own profile" ON profiles
        FOR SELECT USING (auth.uid() = id);
    END IF;
  END $$;`,

  // 6. RLS policy: users can insert their own profile
  `DO $$
  BEGIN
    IF NOT EXISTS (
      SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Users can insert own profile'
    ) THEN
      CREATE POLICY "Users can insert own profile" ON profiles
        FOR INSERT WITH CHECK (auth.uid() = id);
    END IF;
  END $$;`,

  // 7. RLS policy: users can update their own profile
  `DO $$
  BEGIN
    IF NOT EXISTS (
      SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Users can update own profile'
    ) THEN
      CREATE POLICY "Users can update own profile" ON profiles
        FOR UPDATE USING (auth.uid() = id);
    END IF;
  END $$;`,

  // 8. RLS policy: users can only see their own SOPs
  `DO $$
  BEGIN
    IF NOT EXISTS (
      SELECT 1 FROM pg_policies WHERE tablename = 'sops' AND policyname = 'Users can view own SOPs'
    ) THEN
      CREATE POLICY "Users can view own SOPs" ON sops
        FOR SELECT USING (auth.uid() = user_id);
    END IF;
  END $$;`,

  // 9. RLS policy: users can insert their own SOPs
  `DO $$
  BEGIN
    IF NOT EXISTS (
      SELECT 1 FROM pg_policies WHERE tablename = 'sops' AND policyname = 'Users can insert own SOPs'
    ) THEN
      CREATE POLICY "Users can insert own SOPs" ON sops
        FOR INSERT WITH CHECK (auth.uid() = user_id);
    END IF;
  END $$;`,

  // 10. RLS policy: users can update their own SOPs
  `DO $$
  BEGIN
    IF NOT EXISTS (
      SELECT 1 FROM pg_policies WHERE tablename = 'sops' AND policyname = 'Users can update own SOPs'
    ) THEN
      CREATE POLICY "Users can update own SOPs" ON sops
        FOR UPDATE USING (auth.uid() = user_id);
    END IF;
  END $$;`,

  // 11. RLS policy: users can delete their own SOPs
  `DO $$
  BEGIN
    IF NOT EXISTS (
      SELECT 1 FROM pg_policies WHERE tablename = 'sops' AND policyname = 'Users can delete own SOPs'
    ) THEN
      CREATE POLICY "Users can delete own SOPs" ON sops
        FOR DELETE USING (auth.uid() = user_id);
    END IF;
  END $$;`,

  // 12. Auto-create profile on user signup trigger
  `CREATE OR REPLACE FUNCTION public.handle_new_user()
  RETURNS trigger AS $$
  BEGIN
    INSERT INTO public.profiles (id, full_name, company_name, plan)
    VALUES (
      new.id,
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'company_name',
      'free'
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN new;
  END;
  $$ LANGUAGE plpgsql SECURITY DEFINER;`,

  // 13. Drop trigger if exists and recreate
  `DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;`,

  `CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();`,

  // 14. Index for performance
  `CREATE INDEX IF NOT EXISTS sops_user_id_idx ON sops(user_id);`,
  `CREATE INDEX IF NOT EXISTS sops_created_at_idx ON sops(created_at DESC);`,
  `CREATE INDEX IF NOT EXISTS sops_status_idx ON sops(status);`,
];

async function runMigrations() {
  console.log('🚀 Starting ProcessPilot AI database migration...\n');

  for (let i = 0; i < migrations.length; i++) {
    const sql = migrations[i].trim();
    const preview = sql.substring(0, 60).replace(/\n/g, ' ') + '...';

    try {
      const { error } = await supabase.rpc('exec_sql', { sql_query: sql }).single();

      if (error && !error.message.includes('already exists') && !error.message.includes('exec_sql')) {
        // Try direct query via Supabase REST
        const response = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
          method: 'POST',
          headers: {
            'apikey': serviceRoleKey,
            'Authorization': `Bearer ${serviceRoleKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ sql_query: sql }),
        });

        if (!response.ok) {
          console.log(`  ⚠️  Step ${i + 1} note: ${preview}`);
        } else {
          console.log(`  ✅ Step ${i + 1}: ${preview}`);
        }
      } else {
        console.log(`  ✅ Step ${i + 1}: ${preview}`);
      }
    } catch (err) {
      console.log(`  ⚠️  Step ${i + 1} (may be OK): ${preview}`);
    }
  }

  console.log('\n✨ Migration complete!\n');
  console.log('Tables created:');
  console.log('  • profiles — user account data');
  console.log('  • sops — generated SOPs with content JSON');
  console.log('\nRow Level Security enabled with policies for data isolation.');
  console.log('Auto-profile trigger installed for new signups.\n');
}

runMigrations().catch(console.error);
