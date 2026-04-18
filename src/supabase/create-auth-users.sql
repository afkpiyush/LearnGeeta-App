-- ============================================
-- Create Auth Users with Matching UUIDs
-- ============================================
-- Run this in Supabase Dashboard > SQL Editor
-- Creates auth users with SAME UUIDs as seed data
-- Password: Test123! for all users
-- ============================================

-- IMPORTANT: This requires using auth.users directly
-- The UUIDs MUST match the ones in seed-profiles.sql

-- ============================================
-- OPTION 1: Use Supabase Auth Admin API
-- ============================================
-- Note: Direct INSERT into auth.users is restricted
-- You need to use the Supabase Auth Admin API or Dashboard

-- ============================================
-- WORKAROUND: Update Seed Data to Match Auth Users
-- ============================================
-- Instead of trying to set specific UUIDs for auth users,
-- we'll update the seed data to match the auth user IDs

-- Step 1: First, create auth users in Dashboard (you already did this)
--   - beginner1@test.com (got UUID: e04b434c-67d8-47c3-a5de-da939d4c5af4 or similar)
--   - regular1@test.com
--   - dedicated1@test.com
--   - advanced1@test.com

-- Step 2: Get the actual auth user IDs
SELECT id, email FROM auth.users WHERE email IN (
  'beginner1@test.com',
  'regular1@test.com', 
  'dedicated1@test.com',
  'advanced1@test.com'
);

-- Step 3: Update the users table to use those auth user IDs
-- (See update-user-ids.sql for the update script)

-- ============================================
-- ALTERNATIVE: Delete and Re-seed with Auth UUIDs
-- ============================================

-- This script will:
-- 1. Delete existing seed data
-- 2. Get auth user IDs
-- 3. Re-insert with correct IDs

DO $$
DECLARE
  v_beginner1_id UUID;
  v_regular1_id UUID;
  v_dedicated1_id UUID;
  v_advanced1_id UUID;
BEGIN
  -- Get the auth user IDs that were created in Dashboard
  SELECT id INTO v_beginner1_id FROM auth.users WHERE email = 'beginner1@test.com';
  SELECT id INTO v_regular1_id FROM auth.users WHERE email = 'regular1@test.com';
  SELECT id INTO v_dedicated1_id FROM auth.users WHERE email = 'dedicated1@test.com';
  SELECT id INTO v_advanced1_id FROM auth.users WHERE email = 'advanced1@test.com';

  -- Only proceed if we found the auth users
  IF v_beginner1_id IS NOT NULL THEN
    RAISE NOTICE 'Found auth users! Will update database records...';
    RAISE NOTICE 'Beginner1: %', v_beginner1_id;
    RAISE NOTICE 'Regular1: %', v_regular1_id;
    RAISE NOTICE 'Dedicated1: %', v_dedicated1_id;
    RAISE NOTICE 'Advanced1: %', v_advanced1_id;

    -- Delete old beginner1 data
    DELETE FROM user_badges WHERE user_id = '11111111-1111-1111-1111-111111111111';
    DELETE FROM xp_system WHERE user_id = '11111111-1111-1111-1111-111111111111';
    DELETE FROM profiles WHERE user_id = '11111111-1111-1111-1111-111111111111';
    DELETE FROM users WHERE user_id = '11111111-1111-1111-1111-111111111111';

    -- Insert with correct auth UUID for beginner1
    INSERT INTO users (user_id, email, phone, full_name, role, default_language, is_verified) 
    VALUES (v_beginner1_id, 'beginner1@test.com', '+919876543201', 'Arjun Patel', 'student', 'english', true);

    INSERT INTO profiles (user_id, prn, age, timezone, language) 
    VALUES (v_beginner1_id, 'LG2024001', 25, 'IST', 'english');

    INSERT INTO xp_system (user_id, total_xp, level, current_streak, longest_streak) 
    VALUES (v_beginner1_id, 50, 1, 2, 2);

    INSERT INTO user_badges (user_id, badge_id, earned_at) 
    VALUES (v_beginner1_id, 1, NOW() - INTERVAL '1 day');

    -- Do the same for regular1 if auth user exists
    IF v_regular1_id IS NOT NULL THEN
      DELETE FROM user_badges WHERE user_id = '22222222-2222-2222-2222-222222222221';
      DELETE FROM xp_system WHERE user_id = '22222222-2222-2222-2222-222222222221';
      DELETE FROM profiles WHERE user_id = '22222222-2222-2222-2222-222222222221';
      DELETE FROM users WHERE user_id = '22222222-2222-2222-2222-222222222221';

      INSERT INTO users (user_id, email, phone, full_name, role, default_language, is_verified) 
      VALUES (v_regular1_id, 'regular1@test.com', '+919876543211', 'Meera Gupta', 'student', 'english', true);

      INSERT INTO profiles (user_id, prn, age, timezone, language) 
      VALUES (v_regular1_id, 'LG2024011', 28, 'IST', 'english');

      INSERT INTO xp_system (user_id, total_xp, level, current_streak, longest_streak) 
      VALUES (v_regular1_id, 500, 3, 10, 12);

      INSERT INTO user_badges (user_id, badge_id, earned_at) VALUES
        (v_regular1_id, 1, NOW() - INTERVAL '14 days'),
        (v_regular1_id, 2, NOW() - INTERVAL '10 days'),
        (v_regular1_id, 5, NOW() - INTERVAL '7 days');
    END IF;

    -- Do the same for dedicated1 if auth user exists
    IF v_dedicated1_id IS NOT NULL THEN
      DELETE FROM user_badges WHERE user_id = '33333333-3333-3333-3333-333333333331';
      DELETE FROM xp_system WHERE user_id = '33333333-3333-3333-3333-333333333331';
      DELETE FROM profiles WHERE user_id = '33333333-3333-3333-3333-333333333331';
      DELETE FROM users WHERE user_id = '33333333-3333-3333-3333-333333333331';

      INSERT INTO users (user_id, email, phone, full_name, role, default_language, is_verified) 
      VALUES (v_dedicated1_id, 'dedicated1@test.com', '+919876543221', 'Lakshmi Krishnan', 'student', 'english', true);

      INSERT INTO profiles (user_id, prn, age, timezone, language) 
      VALUES (v_dedicated1_id, 'LG2024021', 29, 'IST', 'english');

      INSERT INTO xp_system (user_id, total_xp, level, current_streak, longest_streak) 
      VALUES (v_dedicated1_id, 1500, 7, 25, 30);

      INSERT INTO user_badges (user_id, badge_id, earned_at) VALUES
        (v_dedicated1_id, 1, NOW() - INTERVAL '28 days'),
        (v_dedicated1_id, 2, NOW() - INTERVAL '25 days'),
        (v_dedicated1_id, 3, NOW() - INTERVAL '22 days'),
        (v_dedicated1_id, 5, NOW() - INTERVAL '20 days'),
        (v_dedicated1_id, 6, NOW() - INTERVAL '15 days');
    END IF;

    -- Do the same for advanced1 if auth user exists
    IF v_advanced1_id IS NOT NULL THEN
      DELETE FROM user_badges WHERE user_id = '44444444-4444-4444-4444-444444444441';
      DELETE FROM xp_system WHERE user_id = '44444444-4444-4444-4444-444444444441';
      DELETE FROM profiles WHERE user_id = '44444444-4444-4444-4444-444444444441';
      DELETE FROM users WHERE user_id = '44444444-4444-4444-4444-444444444441';

      INSERT INTO users (user_id, email, phone, full_name, role, default_language, is_verified) 
      VALUES (v_advanced1_id, 'advanced1@test.com', '+919876543231', 'Swami Krishna Das', 'teacher', 'english', true);

      INSERT INTO profiles (user_id, prn, age, timezone, language) 
      VALUES (v_advanced1_id, 'LG2024031', 45, 'IST', 'english');

      INSERT INTO xp_system (user_id, total_xp, level, current_streak, longest_streak) 
      VALUES (v_advanced1_id, 3500, 12, 75, 85);

      INSERT INTO user_badges (user_id, badge_id, earned_at) VALUES
        (v_advanced1_id, 1, NOW() - INTERVAL '90 days'),
        (v_advanced1_id, 2, NOW() - INTERVAL '85 days'),
        (v_advanced1_id, 3, NOW() - INTERVAL '80 days'),
        (v_advanced1_id, 4, NOW() - INTERVAL '75 days'),
        (v_advanced1_id, 5, NOW() - INTERVAL '70 days'),
        (v_advanced1_id, 6, NOW() - INTERVAL '65 days'),
        (v_advanced1_id, 7, NOW() - INTERVAL '60 days'),
        (v_advanced1_id, 8, NOW() - INTERVAL '55 days');
    END IF;

    RAISE NOTICE '✅ Database records updated to match auth user IDs!';
  ELSE
    RAISE NOTICE '❌ No auth users found!';
    RAISE NOTICE 'Please create auth users in Supabase Dashboard first:';
    RAISE NOTICE '1. Go to: Authentication > Users > Add User';
    RAISE NOTICE '2. Create: beginner1@test.com with password Test123!';
    RAISE NOTICE '3. ✓ Check "Auto Confirm User"';
    RAISE NOTICE '4. Repeat for: regular1@test.com, dedicated1@test.com, advanced1@test.com';
    RAISE NOTICE '5. Then run this script again';
  END IF;
END $$;
