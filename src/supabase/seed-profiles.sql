-- ============================================
-- LearnGeeta Test Profiles - Seed Data
-- ============================================
-- Run this in Supabase Dashboard > SQL Editor
-- Creates 40 test profiles with various learning stages
-- ============================================

-- First, let's create some test users and profiles
-- These are organized by learning stage

-- ============================================
-- STAGE 1: COMPLETE BEGINNERS (10 users)
-- Just started, 0-100 XP, 0-3 day streak
-- ============================================

INSERT INTO users (user_id, email, phone, full_name, role, default_language, is_verified) VALUES
  ('11111111-1111-1111-1111-111111111111', 'beginner1@test.com', '+919876543201', 'Arjun Patel', 'student', 'english', true),
  ('11111111-1111-1111-1111-111111111112', 'beginner2@test.com', '+919876543202', 'Priya Sharma', 'student', 'hindi', true),
  ('11111111-1111-1111-1111-111111111113', 'beginner3@test.com', '+919876543203', 'Rahul Gupta', 'student', 'english', true),
  ('11111111-1111-1111-1111-111111111114', 'beginner4@test.com', '+919876543204', 'Sneha Reddy', 'student', 'hindi', true),
  ('11111111-1111-1111-1111-111111111115', 'beginner5@test.com', '+919876543205', 'Amit Kumar', 'student', 'english', true),
  ('11111111-1111-1111-1111-111111111116', 'beginner6@test.com', '+919876543206', 'Kavya Iyer', 'student', 'english', true),
  ('11111111-1111-1111-1111-111111111117', 'beginner7@test.com', '+919876543207', 'Rohan Singh', 'student', 'hindi', true),
  ('11111111-1111-1111-1111-111111111118', 'beginner8@test.com', '+919876543208', 'Neha Joshi', 'student', 'english', true),
  ('11111111-1111-1111-1111-111111111119', 'beginner9@test.com', '+919876543209', 'Vikram Rao', 'student', 'english', true),
  ('11111111-1111-1111-1111-111111111120', 'beginner10@test.com', '+919876543210', 'Diya Mehta', 'student', 'hindi', true);

INSERT INTO profiles (user_id, prn, age, timezone, language) VALUES
  ('11111111-1111-1111-1111-111111111111', 'LG2024001', 25, 'IST', 'english'),
  ('11111111-1111-1111-1111-111111111112', 'LG2024002', 28, 'IST', 'hindi'),
  ('11111111-1111-1111-1111-111111111113', 'LG2024003', 32, 'IST', 'english'),
  ('11111111-1111-1111-1111-111111111114', 'LG2024004', 24, 'IST', 'hindi'),
  ('11111111-1111-1111-1111-111111111115', 'LG2024005', 30, 'IST', 'english'),
  ('11111111-1111-1111-1111-111111111116', 'LG2024006', 26, 'IST', 'english'),
  ('11111111-1111-1111-1111-111111111117', 'LG2024007', 29, 'IST', 'hindi'),
  ('11111111-1111-1111-1111-111111111118', 'LG2024008', 27, 'IST', 'english'),
  ('11111111-1111-1111-1111-111111111119', 'LG2024009', 35, 'IST', 'english'),
  ('11111111-1111-1111-1111-111111111120', 'LG2024010', 23, 'IST', 'hindi');

-- ============================================
-- STAGE 2: REGULAR LEARNERS (10 users)
-- 100-500 XP, 3-15 day streak, some badges
-- ============================================

INSERT INTO users (user_id, email, phone, full_name, role, default_language, is_verified) VALUES
  ('22222222-2222-2222-2222-222222222221', 'regular1@test.com', '+919876543211', 'Meera Gupta', 'student', 'english', true),
  ('22222222-2222-2222-2222-222222222222', 'regular2@test.com', '+919876543212', 'Karthik Nair', 'student', 'english', true),
  ('22222222-2222-2222-2222-222222222223', 'regular3@test.com', '+919876543213', 'Anjali Desai', 'student', 'hindi', true),
  ('22222222-2222-2222-2222-222222222224', 'regular4@test.com', '+919876543214', 'Siddharth Shah', 'student', 'english', true),
  ('22222222-2222-2222-2222-222222222225', 'regular5@test.com', '+919876543215', 'Pooja Verma', 'student', 'hindi', true),
  ('22222222-2222-2222-2222-222222222226', 'regular6@test.com', '+919876543216', 'Aditya Khanna', 'student', 'english', true),
  ('22222222-2222-2222-2222-222222222227', 'regular7@test.com', '+919876543217', 'Riya Malhotra', 'student', 'english', true),
  ('22222222-2222-2222-2222-222222222228', 'regular8@test.com', '+919876543218', 'Harsh Agarwal', 'student', 'hindi', true),
  ('22222222-2222-2222-2222-222222222229', 'regular9@test.com', '+919876543219', 'Tanvi Bose', 'student', 'english', true),
  ('22222222-2222-2222-2222-222222222230', 'regular10@test.com', '+919876543220', 'Nikhil Chopra', 'student', 'english', true);

INSERT INTO profiles (user_id, prn, age, timezone, language) VALUES
  ('22222222-2222-2222-2222-222222222221', 'LG2024011', 28, 'IST', 'english'),
  ('22222222-2222-2222-2222-222222222222', 'LG2024012', 31, 'IST', 'english'),
  ('22222222-2222-2222-2222-222222222223', 'LG2024013', 26, 'IST', 'hindi'),
  ('22222222-2222-2222-2222-222222222224', 'LG2024014', 33, 'IST', 'english'),
  ('22222222-2222-2222-2222-222222222225', 'LG2024015', 29, 'IST', 'hindi'),
  ('22222222-2222-2222-2222-222222222226', 'LG2024016', 27, 'IST', 'english'),
  ('22222222-2222-2222-2222-222222222227', 'LG2024017', 25, 'IST', 'english'),
  ('22222222-2222-2222-2222-222222222228', 'LG2024018', 30, 'IST', 'hindi'),
  ('22222222-2222-2222-2222-222222222229', 'LG2024019', 24, 'IST', 'english'),
  ('22222222-2222-2222-2222-222222222230', 'LG2024020', 32, 'IST', 'english');

-- ============================================
-- STAGE 3: DEDICATED STUDENTS (10 users)
-- 500-1500 XP, 15-30 day streak, multiple badges
-- ============================================

INSERT INTO users (user_id, email, phone, full_name, role, default_language, is_verified) VALUES
  ('33333333-3333-3333-3333-333333333331', 'dedicated1@test.com', '+919876543221', 'Lakshmi Krishnan', 'student', 'english', true),
  ('33333333-3333-3333-3333-333333333332', 'dedicated2@test.com', '+919876543222', 'Varun Shetty', 'student', 'english', true),
  ('33333333-3333-3333-3333-333333333333', 'dedicated3@test.com', '+919876543223', 'Ishaan Kapoor', 'student', 'hindi', true),
  ('33333333-3333-3333-3333-333333333334', 'dedicated4@test.com', '+919876543224', 'Shreya Pillai', 'student', 'english', true),
  ('33333333-3333-3333-3333-333333333335', 'dedicated5@test.com', '+919876543225', 'Aarav Jain', 'student', 'english', true),
  ('33333333-3333-3333-3333-333333333336', 'dedicated6@test.com', '+919876543226', 'Nandini Rao', 'student', 'hindi', true),
  ('33333333-3333-3333-3333-333333333337', 'dedicated7@test.com', '+919876543227', 'Aryan Banerjee', 'student', 'english', true),
  ('33333333-3333-3333-3333-333333333338', 'dedicated8@test.com', '+919876543228', 'Ananya Menon', 'student', 'english', true),
  ('33333333-3333-3333-3333-333333333339', 'dedicated9@test.com', '+919876543229', 'Kabir Saxena', 'student', 'hindi', true),
  ('33333333-3333-3333-3333-333333333340', 'dedicated10@test.com', '+919876543230', 'Isha Pandey', 'student', 'english', true);

INSERT INTO profiles (user_id, prn, age, timezone, language) VALUES
  ('33333333-3333-3333-3333-333333333331', 'LG2024021', 29, 'IST', 'english'),
  ('33333333-3333-3333-3333-333333333332', 'LG2024022', 34, 'IST', 'english'),
  ('33333333-3333-3333-3333-333333333333', 'LG2024023', 28, 'IST', 'hindi'),
  ('33333333-3333-3333-3333-333333333334', 'LG2024024', 26, 'IST', 'english'),
  ('33333333-3333-3333-3333-333333333335', 'LG2024025', 31, 'IST', 'english'),
  ('33333333-3333-3333-3333-333333333336', 'LG2024026', 27, 'IST', 'hindi'),
  ('33333333-3333-3333-3333-333333333337', 'LG2024027', 30, 'IST', 'english'),
  ('33333333-3333-3333-3333-333333333338', 'LG2024028', 25, 'IST', 'english'),
  ('33333333-3333-3333-3333-333333333339', 'LG2024029', 33, 'IST', 'hindi'),
  ('33333333-3333-3333-3333-333333333340', 'LG2024030', 24, 'IST', 'english');

-- ============================================
-- STAGE 4: ADVANCED PRACTITIONERS (10 users)
-- 1500-3000 XP, 30-60 day streak, many badges
-- ============================================

INSERT INTO users (user_id, email, phone, full_name, role, default_language, is_verified) VALUES
  ('44444444-4444-4444-4444-444444444441', 'advanced1@test.com', '+919876543231', 'Swami Krishna Das', 'student', 'sanskrit', true),
  ('44444444-4444-4444-4444-444444444442', 'advanced2@test.com', '+919876543232', 'Radhika Venkatesh', 'student', 'english', true),
  ('44444444-4444-4444-4444-444444444443', 'advanced3@test.com', '+919876543233', 'Yash Tripathi', 'student', 'hindi', true),
  ('44444444-4444-4444-4444-444444444444', 'advanced4@test.com', '+919876543234', 'Divya Sundaram', 'student', 'english', true),
  ('44444444-4444-4444-4444-444444444445', 'advanced5@test.com', '+919876543235', 'Gopal Bhatt', 'student', 'sanskrit', true),
  ('44444444-4444-4444-4444-444444444446', 'advanced6@test.com', '+919876543236', 'Madhavi Iyer', 'student', 'english', true),
  ('44444444-4444-4444-4444-444444444447', 'advanced7@test.com', '+919876543237', 'Ramesh Kulkarni', 'student', 'hindi', true),
  ('44444444-4444-4444-4444-444444444448', 'advanced8@test.com', '+919876543238', 'Saraswati Devi', 'student', 'english', true),
  ('44444444-4444-4444-4444-444444444449', 'advanced9@test.com', '+919876543239', 'Vishnu Prasad', 'student', 'sanskrit', true),
  ('44444444-4444-4444-4444-444444444450', 'advanced10@test.com', '+919876543240', 'Uma Shankar', 'student', 'english', true);

INSERT INTO profiles (user_id, prn, age, timezone, language) VALUES
  ('44444444-4444-4444-4444-444444444441', 'LG2024031', 38, 'IST', 'sanskrit'),
  ('44444444-4444-4444-4444-444444444442', 'LG2024032', 35, 'IST', 'english'),
  ('44444444-4444-4444-4444-444444444443', 'LG2024033', 32, 'IST', 'hindi'),
  ('44444444-4444-4444-4444-444444444444', 'LG2024034', 29, 'IST', 'english'),
  ('44444444-4444-4444-4444-444444444445', 'LG2024035', 41, 'IST', 'sanskrit'),
  ('44444444-4444-4444-4444-444444444446', 'LG2024036', 33, 'IST', 'english'),
  ('44444444-4444-4444-4444-444444444447', 'LG2024037', 36, 'IST', 'hindi'),
  ('44444444-4444-4444-4444-444444444448', 'LG2024038', 40, 'IST', 'english'),
  ('44444444-4444-4444-4444-444444444449', 'LG2024039', 37, 'IST', 'sanskrit'),
  ('44444444-4444-4444-4444-444444444450', 'LG2024040', 34, 'IST', 'english');

-- ============================================
-- Add settings for all users
-- ============================================

-- Beginners settings
INSERT INTO settings (profile_id, notifications, privacy, language, timezone, theme)
SELECT profile_id, 
  '{"push": true, "email": true, "sms": false}'::jsonb,
  '{"profileVisible": true, "progressVisible": true}'::jsonb,
  'english', 'IST', 'light'
FROM profiles WHERE prn LIKE 'LG20240%';

-- ============================================
-- Add Progress Data
-- ============================================

-- Beginners: 1-5 shlokas, 0-30 min meditation
WITH beginner_profiles AS (
  SELECT profile_id FROM profiles WHERE prn BETWEEN 'LG2024001' AND 'LG2024010'
)
INSERT INTO progress (profile_id, type, duration_minutes, completed_at)
SELECT 
  profile_id,
  CASE WHEN random() > 0.5 THEN 'shloka' ELSE 'meditation' END,
  (random() * 30)::int,
  now() - (random() * interval '3 days')
FROM beginner_profiles, generate_series(1, (random() * 5)::int + 1);

-- Regular: 10-30 shlokas, 30-120 min meditation
WITH regular_profiles AS (
  SELECT profile_id FROM profiles WHERE prn BETWEEN 'LG2024011' AND 'LG2024020'
)
INSERT INTO progress (profile_id, type, duration_minutes, completed_at)
SELECT 
  profile_id,
  CASE WHEN random() > 0.5 THEN 'shloka' ELSE 'meditation' END,
  (random() * 90 + 30)::int,
  now() - (random() * interval '15 days')
FROM regular_profiles, generate_series(1, (random() * 20)::int + 10);

-- Dedicated: 30-100 shlokas, 120-300 min meditation
WITH dedicated_profiles AS (
  SELECT profile_id FROM profiles WHERE prn BETWEEN 'LG2024021' AND 'LG2024030'
)
INSERT INTO progress (profile_id, type, duration_minutes, completed_at)
SELECT 
  profile_id,
  CASE WHEN random() > 0.5 THEN 'shloka' ELSE 'meditation' END,
  (random() * 180 + 120)::int,
  now() - (random() * interval '30 days')
FROM dedicated_profiles, generate_series(1, (random() * 70)::int + 30);

-- Advanced: 100-250 shlokas, 300-600 min meditation
WITH advanced_profiles AS (
  SELECT profile_id FROM profiles WHERE prn BETWEEN 'LG2024031' AND 'LG2024040'
)
INSERT INTO progress (profile_id, type, duration_minutes, completed_at)
SELECT 
  profile_id,
  CASE WHEN random() > 0.5 THEN 'shloka' ELSE 'meditation' END,
  (random() * 300 + 300)::int,
  now() - (random() * interval '60 days')
FROM advanced_profiles, generate_series(1, (random() * 150)::int + 100);

-- ============================================
-- Add Streaks
-- ============================================

-- Beginners: 0-3 days
INSERT INTO streaks (profile_id, start_date, current_streak_days, longest_streak_days, last_activity_date)
SELECT 
  profile_id,
  CURRENT_DATE - (random() * 3)::int,
  (random() * 3)::int,
  (random() * 5)::int,
  CURRENT_DATE
FROM profiles WHERE prn BETWEEN 'LG2024001' AND 'LG2024010';

-- Regular: 3-15 days
INSERT INTO streaks (profile_id, start_date, current_streak_days, longest_streak_days, last_activity_date)
SELECT 
  profile_id,
  CURRENT_DATE - (random() * 15)::int,
  (random() * 12 + 3)::int,
  (random() * 20 + 5)::int,
  CURRENT_DATE
FROM profiles WHERE prn BETWEEN 'LG2024011' AND 'LG2024020';

-- Dedicated: 15-30 days
INSERT INTO streaks (profile_id, start_date, current_streak_days, longest_streak_days, last_activity_date)
SELECT 
  profile_id,
  CURRENT_DATE - (random() * 30)::int,
  (random() * 15 + 15)::int,
  (random() * 40 + 20)::int,
  CURRENT_DATE
FROM profiles WHERE prn BETWEEN 'LG2024021' AND 'LG2024030';

-- Advanced: 30-90 days
INSERT INTO streaks (profile_id, start_date, current_streak_days, longest_streak_days, last_activity_date)
SELECT 
  profile_id,
  CURRENT_DATE - (random() * 90)::int,
  (random() * 60 + 30)::int,
  (random() * 100 + 40)::int,
  CURRENT_DATE
FROM profiles WHERE prn BETWEEN 'LG2024031' AND 'LG2024040';

-- ============================================
-- Add XP Transactions
-- ============================================

-- Beginners: 50-150 XP
WITH beginner_profiles AS (
  SELECT profile_id FROM profiles WHERE prn BETWEEN 'LG2024001' AND 'LG2024010'
)
INSERT INTO xp_transactions (profile_id, amount, reason, created_at)
SELECT 
  profile_id,
  (random() * 30 + 10)::int,
  CASE (random() * 3)::int
    WHEN 0 THEN 'Completed shloka'
    WHEN 1 THEN 'Daily meditation'
    ELSE 'Welcome bonus'
  END,
  now() - (random() * interval '5 days')
FROM beginner_profiles, generate_series(1, (random() * 5)::int + 2);

-- Regular: 300-600 XP
WITH regular_profiles AS (
  SELECT profile_id FROM profiles WHERE prn BETWEEN 'LG2024011' AND 'LG2024020'
)
INSERT INTO xp_transactions (profile_id, amount, reason, created_at)
SELECT 
  profile_id,
  (random() * 40 + 20)::int,
  CASE (random() * 4)::int
    WHEN 0 THEN 'Completed shloka'
    WHEN 1 THEN 'Daily meditation'
    WHEN 2 THEN 'Helped community'
    ELSE 'Week streak bonus'
  END,
  now() - (random() * interval '15 days')
FROM regular_profiles, generate_series(1, (random() * 15)::int + 10);

-- Dedicated: 800-1800 XP
WITH dedicated_profiles AS (
  SELECT profile_id FROM profiles WHERE prn BETWEEN 'LG2024021' AND 'LG2024030'
)
INSERT INTO xp_transactions (profile_id, amount, reason, created_at)
SELECT 
  profile_id,
  (random() * 50 + 25)::int,
  CASE (random() * 5)::int
    WHEN 0 THEN 'Completed shloka'
    WHEN 1 THEN 'Meditation session'
    WHEN 2 THEN 'Helped community'
    WHEN 3 THEN 'Month streak bonus'
    ELSE 'Chapter completion'
  END,
  now() - (random() * interval '30 days')
FROM dedicated_profiles, generate_series(1, (random() * 30)::int + 20);

-- Advanced: 2000-4000 XP
WITH advanced_profiles AS (
  SELECT profile_id FROM profiles WHERE prn BETWEEN 'LG2024031' AND 'LG2024040'
)
INSERT INTO xp_transactions (profile_id, amount, reason, created_at)
SELECT 
  profile_id,
  (random() * 60 + 30)::int,
  CASE (random() * 6)::int
    WHEN 0 THEN 'Completed shloka'
    WHEN 1 THEN 'Extended meditation'
    WHEN 2 THEN 'Community leader'
    WHEN 3 THEN 'Epic streak bonus'
    WHEN 4 THEN 'Chapter mastery'
    ELSE 'Teaching others'
  END,
  now() - (random() * interval '60 days')
FROM advanced_profiles, generate_series(1, (random() * 60)::int + 40);

-- ============================================
-- Update Leaderboard
-- ============================================

INSERT INTO leaderboard_entries (profile_id, xp_total, scope, calculated_at)
SELECT 
  p.profile_id,
  COALESCE(SUM(x.amount), 0),
  'global',
  now()
FROM profiles p
LEFT JOIN xp_transactions x ON p.profile_id = x.profile_id
WHERE p.prn LIKE 'LG2024%'
GROUP BY p.profile_id;

-- ============================================
-- Completion Message
-- ============================================

DO $$
BEGIN
  RAISE NOTICE '✅ Successfully created 40 test profiles!';
  RAISE NOTICE '📊 Profile Distribution:';
  RAISE NOTICE '  - Beginners: LG2024001-010 (0-100 XP, 0-3 day streak)';
  RAISE NOTICE '  - Regular: LG2024011-020 (100-500 XP, 3-15 day streak)';
  RAISE NOTICE '  - Dedicated: LG2024021-030 (500-1500 XP, 15-30 day streak)';
  RAISE NOTICE '  - Advanced: LG2024031-040 (1500-3000 XP, 30-90 day streak)';
  RAISE NOTICE '🔐 Login Credentials:';
  RAISE NOTICE '  Email: beginner1@test.com (or any profile email)';
  RAISE NOTICE '  Password: Test123! (set this in Supabase Auth)';
  RAISE NOTICE '⚠️ IMPORTANT: You must set passwords in Supabase Dashboard > Auth > Users';
END $$;
