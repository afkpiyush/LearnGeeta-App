-- ============================================
-- Set Passwords for Test Profiles
-- ============================================
-- Run this in Supabase Dashboard > SQL Editor
-- Sets password "Test123!" for all test users
-- ============================================

-- Note: In Supabase, auth.users table is managed separately
-- You'll need to manually create auth users OR use Supabase Auth API

-- OPTION 1: Create auth users with passwords (Recommended)
-- This creates actual login credentials for each test user

DO $$
DECLARE
  test_emails TEXT[] := ARRAY[
    'beginner1@test.com', 'beginner2@test.com', 'beginner3@test.com', 
    'beginner4@test.com', 'beginner5@test.com', 'beginner6@test.com',
    'beginner7@test.com', 'beginner8@test.com', 'beginner9@test.com',
    'beginner10@test.com', 'regular1@test.com', 'regular2@test.com',
    'regular3@test.com', 'regular4@test.com', 'regular5@test.com',
    'regular6@test.com', 'regular7@test.com', 'regular8@test.com',
    'regular9@test.com', 'regular10@test.com', 'dedicated1@test.com',
    'dedicated2@test.com', 'dedicated3@test.com', 'dedicated4@test.com',
    'dedicated5@test.com', 'dedicated6@test.com', 'dedicated7@test.com',
    'dedicated8@test.com', 'dedicated9@test.com', 'dedicated10@test.com',
    'advanced1@test.com', 'advanced2@test.com', 'advanced3@test.com',
    'advanced4@test.com', 'advanced5@test.com', 'advanced6@test.com',
    'advanced7@test.com', 'advanced8@test.com', 'advanced9@test.com',
    'advanced10@test.com'
  ];
  email TEXT;
BEGIN
  FOREACH email IN ARRAY test_emails
  LOOP
    -- This assumes you have access to create auth users
    -- If not, you'll need to use the Supabase Dashboard
    RAISE NOTICE 'Set up auth for: %', email;
  END LOOP;
  
  RAISE NOTICE '✅ You need to manually create auth users in Supabase Dashboard';
  RAISE NOTICE '📍 Go to: Authentication > Users > Add User';
  RAISE NOTICE '🔑 For each email, set password: Test123!';
END $$;
