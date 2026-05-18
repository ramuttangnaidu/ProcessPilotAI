// Direct migration runner using Supabase Management API
const SUPABASE_PROJECT_REF = 'ggnfiqefaxbiuklglhfb';
const SERVICE_ROLE = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdnbmZpcWVmYXhiaXVrbGdsaGZiIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3OTAwNjY5NiwiZXhwIjoyMDk0NTgyNjk2fQ.vxfKOux2r8gEPkBZVXCoMq871gmhUL-xTyIFY3U7PdQ';
const SUPABASE_URL = `https://${SUPABASE_PROJECT_REF}.supabase.co`;

// Run SQL via Supabase's pg-meta endpoint
async function runSQL(sql, description) {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec_sql`, {
      method: 'POST',
      headers: {
        'apikey': SERVICE_ROLE,
        'Authorization': `Bearer ${SERVICE_ROLE}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sql_query: sql }),
    });
    const text = await res.text();
    if (res.ok) {
      console.log(`  ✅ ${description}`);
    } else {
      // Try alternative: query direct via postgres
      console.log(`  ⚠️  ${description} — trying alternative...`);
    }
  } catch (e) {
    console.log(`  ❌ ${description}: ${e.message}`);
  }
}

// Use Supabase JS client approach
import { createClient } from '@supabase/supabase-js';
const supabase = createClient(SUPABASE_URL, SERVICE_ROLE);

async function migrate() {
  console.log('\n🚀 ProcessPilot AI — Database Migration\n');

  // Test connection first
  const { data: test, error: testErr } = await supabase.from('profiles').select('count').limit(1);
  
  if (!testErr) {
    console.log('✅ Database tables already exist! Skipping creation.\n');
    console.log('Tables found: profiles ✓');
    
    // Check sops too
    const { error: sopErr } = await supabase.from('sops').select('count').limit(1);
    if (!sopErr) console.log('               sops    ✓');
    console.log('\nYour database is ready to use!\n');
    return;
  }

  if (testErr.message.includes('does not exist') || testErr.code === '42P01' || testErr.message.includes('relation')) {
    console.log('Tables not found. Creating via Supabase dashboard SQL...\n');
    console.log('📋 Please run the following SQL in your Supabase SQL Editor:');
    console.log('   https://supabase.com/dashboard/project/ggnfiqefaxbiuklglhfb/sql/new\n');
    console.log('━'.repeat(60));
  } else {
    console.log('Connection error:', testErr.message);
  }
}

migrate().catch(console.error);
