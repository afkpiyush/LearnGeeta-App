import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Create Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-b18c63bb/health", (c) => {
  return c.json({ status: "ok" });
});

// Verify Supabase setup - checks if tables exist
app.get("/make-server-b18c63bb/verify-setup", async (c) => {
  try {
    console.log('Verifying Supabase setup...');
    
    // Check if key tables exist
    const tables = [
      'users',
      'profiles',
      'class_batches',
      'progress',
      'streaks',
      'xp_transactions',
      'badges',
      'leaderboard_entries',
      'rooms',
      'messages',
      'notifications'
    ];
    
    const results: Record<string, boolean> = {};
    
    for (const table of tables) {
      try {
        const { error } = await supabase
          .from(table)
          .select('*')
          .limit(1);
        
        results[table] = !error;
        console.log(`Table ${table}: ${!error ? 'EXISTS' : 'MISSING'}`);
      } catch (e) {
        results[table] = false;
        console.log(`Table ${table}: ERROR - ${e.message}`);
      }
    }
    
    const allTablesExist = Object.values(results).every(v => v === true);
    const existingCount = Object.values(results).filter(v => v === true).length;
    
    return c.json({
      success: true,
      connected: true,
      tablesExist: allTablesExist,
      summary: `${existingCount}/${tables.length} tables found`,
      tables: results,
      message: allTablesExist 
        ? '✅ All tables are set up correctly!' 
        : '⚠️ Some tables are missing. Please run the schema SQL in Supabase Dashboard.',
      instructions: !allTablesExist ? {
        step1: 'Go to https://supabase.com/dashboard/project/chogdybuukuvnduawvwj',
        step2: 'Click "SQL Editor" in left sidebar',
        step3: 'Click "New Query" button',
        step4: 'Copy entire contents of /supabase/schema.sql from your project',
        step5: 'Paste into SQL Editor and click "Run"',
        step6: 'Wait 10-15 seconds for completion',
        step7: 'Refresh this page to verify'
      } : null
    });
  } catch (error) {
    console.error('Verification error:', error);
    return c.json({
      success: false,
      error: error.message,
      message: 'Connection failed. Check your Supabase credentials.',
      troubleshooting: {
        check1: 'Verify SUPABASE_URL is set correctly',
        check2: 'Verify SUPABASE_SERVICE_ROLE_KEY is set',
        check3: 'Check Supabase project is active',
        projectUrl: 'https://supabase.com/dashboard/project/chogdybuukuvnduawvwj'
      }
    }, 500);
  }
});

// Get table statistics
app.get("/make-server-b18c63bb/stats", async (c) => {
  try {
    const stats: Record<string, any> = {};
    
    // Count users
    const { count: usersCount } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true });
    stats.users = usersCount || 0;
    
    // Count profiles
    const { count: profilesCount } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true });
    stats.profiles = profilesCount || 0;
    
    // Count badges
    const { count: badgesCount } = await supabase
      .from('badges')
      .select('*', { count: 'exact', head: true });
    stats.badges = badgesCount || 0;
    
    // Count products
    const { count: productsCount } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true });
    stats.products = productsCount || 0;
    
    return c.json({
      success: true,
      stats,
      message: 'Database statistics retrieved successfully'
    });
  } catch (error) {
    return c.json({
      success: false,
      error: error.message,
      message: 'Tables may not be set up yet. Run schema SQL first.'
    }, 500);
  }
});

Deno.serve(app.fetch);