-- ============================================
-- LearnGeeta 2.0 - Complete Database Schema
-- ============================================
-- IMPORTANT: This file should be executed manually in your Supabase Dashboard
-- Go to: Supabase Dashboard > SQL Editor > New Query > Paste and Run
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 🧑‍💼 AUTH & USER MANAGEMENT
-- ============================================

CREATE TABLE IF NOT EXISTS users (
  user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  full_name TEXT,
  role TEXT DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'admin')),
  default_language TEXT DEFAULT 'english',
  avatar_url TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT now(),
  last_login TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS accounts (
  account_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  account_name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS profiles (
  profile_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  prn TEXT UNIQUE,
  age INT,
  timezone TEXT DEFAULT 'IST',
  language TEXT DEFAULT 'english',
  bio TEXT,
  pin_hash TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS family_members (
  family_member_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  account_id UUID REFERENCES accounts(account_id) ON DELETE CASCADE,
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  relation TEXT
);

-- ============================================
-- 🎓 LEARNING MODULE
-- ============================================

CREATE TABLE IF NOT EXISTS class_batches (
  batch_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  level_name TEXT,
  group_name TEXT,
  language TEXT DEFAULT 'english',
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  timezone TEXT DEFAULT 'IST',
  capacity INT DEFAULT 50,
  trainer_user_id UUID REFERENCES users(user_id),
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'closed', 'archived')),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS enrollments (
  enrollment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  batch_id UUID REFERENCES class_batches(batch_id) ON DELETE CASCADE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'dropped')),
  progress_percent DECIMAL DEFAULT 0 CHECK (progress_percent >= 0 AND progress_percent <= 100),
  attendance_count INT DEFAULT 0,
  enrolled_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(profile_id, batch_id)
);

CREATE TABLE IF NOT EXISTS media (
  media_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type TEXT CHECK (type IN ('video', 'audio', 'text', 'pdf', 'image')),
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration_seconds INT,
  size_bytes BIGINT,
  transcript_url TEXT,
  uploaded_by UUID REFERENCES users(user_id),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lessons (
  lesson_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  batch_id UUID REFERENCES class_batches(batch_id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  type TEXT CHECK (type IN ('video', 'audio', 'text', 'pdf', 'quiz')),
  order_index INT DEFAULT 0,
  media_id UUID REFERENCES media(media_id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 🧘 PRACTICE & PROGRESS
-- ============================================

CREATE TABLE IF NOT EXISTS progress (
  progress_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  lesson_id UUID REFERENCES lessons(lesson_id) ON DELETE CASCADE,
  type TEXT CHECK (type IN ('meditation', 'shloka', 'quiz', 'video', 'audio')),
  duration_minutes INT,
  score DECIMAL,
  completed_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS streaks (
  streak_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  start_date DATE DEFAULT CURRENT_DATE,
  current_streak_days INT DEFAULT 0,
  longest_streak_days INT DEFAULT 0,
  last_activity_date DATE DEFAULT CURRENT_DATE,
  UNIQUE(profile_id)
);

-- ============================================
-- 🕉️ GAMIFICATION
-- ============================================

CREATE TABLE IF NOT EXISTS badges (
  badge_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  icon_url TEXT,
  criteria_json JSONB,
  is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS badge_awards (
  badge_award_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  badge_id UUID REFERENCES badges(badge_id) ON DELETE CASCADE,
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  awarded_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(badge_id, profile_id)
);

CREATE TABLE IF NOT EXISTS xp_transactions (
  xp_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  amount INT NOT NULL,
  reason TEXT,
  reference_id UUID,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS leaderboard_entries (
  leaderboard_entry_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  xp_total INT DEFAULT 0,
  rank_cache INT,
  scope TEXT DEFAULT 'global' CHECK (scope IN ('global', 'batch', 'friends')),
  calculated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(profile_id, scope)
);

-- ============================================
-- 🎧 ROOMS & COMMUNITY
-- ============================================

CREATE TABLE IF NOT EXISTS rooms (
  room_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  host_user_id UUID REFERENCES users(user_id),
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  is_live BOOLEAN DEFAULT FALSE,
  room_type TEXT DEFAULT 'voice' CHECK (room_type IN ('voice', 'video', 'text')),
  zoom_meeting_id TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS messages (
  message_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id UUID REFERENCES rooms(room_id) ON DELETE CASCADE,
  sender_profile_id UUID REFERENCES profiles(profile_id),
  content TEXT,
  type TEXT DEFAULT 'text' CHECK (type IN ('text', 'audio', 'file', 'image')),
  attachment_url TEXT,
  sent_at TIMESTAMPTZ DEFAULT now(),
  is_deleted BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS ask_krish_queries (
  query_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  query_text TEXT,
  query_voice_url TEXT,
  response_text TEXT,
  response_meta JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  processed_at TIMESTAMPTZ
);

-- ============================================
-- 🎯 LIBRARY & PLAYLISTS
-- ============================================

CREATE TABLE IF NOT EXISTS playlists (
  playlist_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  visibility TEXT DEFAULT 'private' CHECK (visibility IN ('private', 'public', 'friends')),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS playlist_items (
  playlist_item_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  playlist_id UUID REFERENCES playlists(playlist_id) ON DELETE CASCADE,
  media_id UUID REFERENCES media(media_id) ON DELETE CASCADE,
  position INT DEFAULT 0,
  UNIQUE(playlist_id, media_id)
);

-- ============================================
-- 📆 EVENTS, VOLUNTEERING, STORE
-- ============================================

CREATE TABLE IF NOT EXISTS events (
  event_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  start_datetime TIMESTAMPTZ NOT NULL,
  end_datetime TIMESTAMPTZ,
  location TEXT,
  is_online BOOLEAN DEFAULT TRUE,
  join_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS volunteer_opportunities (
  opportunity_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  start_date DATE,
  end_date DATE,
  location TEXT,
  slots INT DEFAULT 10,
  signup_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  product_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) DEFAULT 0,
  currency TEXT DEFAULT 'INR',
  stock INT DEFAULT 0,
  image_url TEXT,
  sku TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  order_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  total_amount NUMERIC(10,2) DEFAULT 0,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'shipped', 'delivered', 'cancelled')),
  payment_id TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  order_item_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(order_id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(product_id),
  quantity INT DEFAULT 1,
  unit_price NUMERIC(10,2),
  subtotal NUMERIC(10,2)
);

-- ============================================
-- 🔔 NOTIFICATIONS & SUPPORT
-- ============================================

CREATE TABLE IF NOT EXISTS notifications (
  notification_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT,
  type TEXT CHECK (type IN ('achievement', 'class', 'message', 'system', 'reminder')),
  is_read BOOLEAN DEFAULT FALSE,
  meta_json JSONB,
  sent_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS support_tickets (
  ticket_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  category TEXT CHECK (category IN ('profile', 'group', 'certificate', 'language', 'technical', 'other')),
  description TEXT NOT NULL,
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),
  created_at TIMESTAMPTZ DEFAULT now(),
  resolved_at TIMESTAMPTZ
);

-- ============================================
-- 📜 CERTIFICATES & AUDIT
-- ============================================

CREATE TABLE IF NOT EXISTS certificates (
  certificate_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  batch_id UUID REFERENCES class_batches(batch_id),
  file_url TEXT,
  issued_at TIMESTAMPTZ DEFAULT now(),
  serial_number TEXT UNIQUE
);

CREATE TABLE IF NOT EXISTS audit_logs (
  audit_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id UUID REFERENCES users(user_id),
  action TEXT NOT NULL,
  object_type TEXT,
  object_id UUID,
  timestamp TIMESTAMPTZ DEFAULT now(),
  details_json JSONB
);

-- ============================================
-- ⚙️ SETTINGS & PREFERENCES
-- ============================================

CREATE TABLE IF NOT EXISTS settings (
  settings_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(profile_id) ON DELETE CASCADE,
  notifications JSONB DEFAULT '{"push": true, "email": true, "sms": false}'::jsonb,
  privacy JSONB DEFAULT '{"profileVisible": true, "progressVisible": true}'::jsonb,
  language TEXT DEFAULT 'english',
  timezone TEXT DEFAULT 'IST',
  theme TEXT DEFAULT 'light' CHECK (theme IN ('light', 'dark', 'auto')),
  UNIQUE(profile_id)
);

-- ============================================
-- 📊 INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_profiles_user_id ON profiles(user_id);
CREATE INDEX idx_enrollments_profile_id ON enrollments(profile_id);
CREATE INDEX idx_enrollments_batch_id ON enrollments(batch_id);
CREATE INDEX idx_progress_profile_id ON progress(profile_id);
CREATE INDEX idx_messages_room_id ON messages(room_id);
CREATE INDEX idx_messages_sender ON messages(sender_profile_id);
CREATE INDEX idx_notifications_profile_id ON notifications(profile_id);
CREATE INDEX idx_xp_transactions_profile_id ON xp_transactions(profile_id);
CREATE INDEX idx_leaderboard_scope ON leaderboard_entries(scope, xp_total DESC);

-- ============================================
-- 🔐 ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all user-related tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE xp_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE badge_awards ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE ask_krish_queries ENABLE ROW LEVEL SECURITY;
ALTER TABLE playlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 🛡️ RLS POLICIES
-- ============================================

-- Users: Can view own data
CREATE POLICY "Users can view own data"
  ON users FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own data"
  ON users FOR UPDATE
  USING (auth.uid() = user_id);

-- Profiles: Can view and update own profiles
CREATE POLICY "Users can view own profiles"
  ON profiles FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can update own profiles"
  ON profiles FOR UPDATE
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own profiles"
  ON profiles FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Progress: Can view and insert own progress
CREATE POLICY "Users can view own progress"
  ON progress FOR SELECT
  USING (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

CREATE POLICY "Users can insert own progress"
  ON progress FOR INSERT
  WITH CHECK (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

-- Messages: Can view messages in joined rooms
CREATE POLICY "Users can view room messages"
  ON messages FOR SELECT
  USING (sender_profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid())
    OR room_id IN (SELECT room_id FROM rooms WHERE host_user_id = auth.uid()));

CREATE POLICY "Users can send messages"
  ON messages FOR INSERT
  WITH CHECK (sender_profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

-- Notifications: Can view own notifications
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  USING (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

-- Orders: Can view and create own orders
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  USING (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  WITH CHECK (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

-- Streaks: Can view and update own streaks
CREATE POLICY "Users can view own streaks"
  ON streaks FOR SELECT
  USING (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

CREATE POLICY "Users can upsert own streaks"
  ON streaks FOR INSERT
  WITH CHECK (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

-- XP Transactions: Can view own XP
CREATE POLICY "Users can view own xp"
  ON xp_transactions FOR SELECT
  USING (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

-- Playlists: Can manage own playlists
CREATE POLICY "Users can view own playlists"
  ON playlists FOR SELECT
  USING (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

CREATE POLICY "Users can create own playlists"
  ON playlists FOR INSERT
  WITH CHECK (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

-- Settings: Can manage own settings
CREATE POLICY "Users can view own settings"
  ON settings FOR SELECT
  USING (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

CREATE POLICY "Users can upsert own settings"
  ON settings FOR INSERT
  WITH CHECK (profile_id IN (SELECT profile_id FROM profiles WHERE user_id = auth.uid()));

-- Public read policies for reference tables
CREATE POLICY "Anyone can view badges"
  ON badges FOR SELECT
  USING (is_active = true);

CREATE POLICY "Anyone can view events"
  ON events FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view public media"
  ON media FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view class batches"
  ON class_batches FOR SELECT
  USING (status = 'open');

-- ============================================
-- 📦 STORAGE BUCKETS
-- ============================================
-- NOTE: These need to be created in Supabase Dashboard > Storage
-- Run these commands in the Supabase Dashboard:
/*
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('avatars', 'avatars', true),
  ('media', 'media', true),
  ('certificates', 'certificates', true),
  ('attachments', 'attachments', false);
*/

-- ============================================
-- 🌱 SEED DATA (Optional)
-- ============================================

-- Insert sample badges
INSERT INTO badges (name, description, icon_url, criteria_json) VALUES
  ('First Steps', 'Complete your first shloka reading', '/badges/first-steps.svg', '{"type": "shloka_count", "count": 1}'::jsonb),
  ('Seven Day Warrior', 'Maintain a 7-day meditation streak', '/badges/seven-day.svg', '{"type": "streak", "days": 7}'::jsonb),
  ('Chapter Master', 'Complete an entire Gita chapter', '/badges/chapter-master.svg', '{"type": "chapter_complete", "chapters": 1}'::jsonb),
  ('Knowledge Seeker', 'Read 50 shlokas', '/badges/knowledge-seeker.svg', '{"type": "shloka_count", "count": 50}'::jsonb),
  ('Meditation Master', 'Complete 100 hours of meditation', '/badges/meditation-master.svg', '{"type": "meditation_hours", "hours": 100}'::jsonb);

-- ============================================
-- ✅ SCHEMA SETUP COMPLETE
-- ============================================
-- Next steps:
-- 1. Run this SQL in Supabase Dashboard
-- 2. Create storage buckets manually
-- 3. Set up authentication in Supabase Auth settings
-- 4. Configure frontend with Supabase client
-- ============================================
