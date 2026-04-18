import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Database, Table, Key, Link2, Lock, Code, Search } from 'lucide-react';

interface Column {
  name: string;
  type: string;
  constraints?: string;
  description?: string;
}

interface Table {
  name: string;
  description: string;
  columns: Column[];
  primaryKey?: string[];
  foreignKeys?: { column: string; references: string }[];
  indexes?: string[];
  rls?: string;
}

interface Method {
  name: string;
  type: 'function' | 'rpc' | 'trigger';
  description: string;
  parameters?: { name: string; type: string }[];
  returns?: string;
}

export function DatabaseSchemaScreen() {
  const [expandedTables, setExpandedTables] = useState<Set<string>>(new Set());
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['tables']));
  const [searchQuery, setSearchQuery] = useState('');

  const toggleTable = (tableName: string) => {
    const newExpanded = new Set(expandedTables);
    if (newExpanded.has(tableName)) {
      newExpanded.delete(tableName);
    } else {
      newExpanded.add(tableName);
    }
    setExpandedTables(newExpanded);
  };

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const expandAll = () => {
    setExpandedTables(new Set(tables.map(t => t.name)));
    setExpandedSections(new Set(['tables', 'methods', 'relationships']));
  };

  const collapseAll = () => {
    setExpandedTables(new Set());
    setExpandedSections(new Set());
  };

  // Database Schema Definition
  const tables: Table[] = [
    {
      name: 'users',
      description: 'Core user profiles and authentication data',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY', description: 'Unique user identifier (synced with auth.users)' },
        { name: 'email', type: 'TEXT', constraints: 'UNIQUE NOT NULL', description: 'User email address' },
        { name: 'full_name', type: 'TEXT', description: 'User\'s full name' },
        { name: 'display_name', type: 'TEXT', description: 'Preferred display name' },
        { name: 'avatar_url', type: 'TEXT', description: 'Profile picture URL' },
        { name: 'phone', type: 'TEXT', description: 'Contact phone number' },
        { name: 'date_of_birth', type: 'DATE', description: 'User\'s date of birth' },
        { name: 'preferred_language', type: 'TEXT', constraints: 'DEFAULT \'en\'', description: 'App language preference (en, hi, etc.)' },
        { name: 'notification_preferences', type: 'JSONB', constraints: 'DEFAULT \'{}\'', description: 'Notification settings object' },
        { name: 'onboarding_completed', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Has completed onboarding flow' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()', description: 'Account creation timestamp' },
        { name: 'updated_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()', description: 'Last update timestamp' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'id', references: 'auth.users(id) ON DELETE CASCADE' }
      ],
      indexes: ['email', 'display_name'],
      rls: 'Enabled - Users can read their own data, admins can read all'
    },
    {
      name: 'user_progress',
      description: 'Tracks user learning progress and activity metrics',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()', description: 'Unique progress record ID' },
        { name: 'user_id', type: 'UUID', constraints: 'NOT NULL REFERENCES users(id)', description: 'Reference to user' },
        { name: 'total_points', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Total gamification points earned' },
        { name: 'current_level', type: 'INTEGER', constraints: 'DEFAULT 1', description: 'Current user level (1-100)' },
        { name: 'current_streak', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Current consecutive days streak' },
        { name: 'longest_streak', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Longest streak achieved' },
        { name: 'shlokas_read', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Total shlokas read count' },
        { name: 'meditation_minutes', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Total meditation time in minutes' },
        { name: 'classes_attended', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Total classes attended' },
        { name: 'last_activity_date', type: 'DATE', description: 'Date of last activity for streak calculation' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
        { name: 'updated_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'user_id', references: 'users(id) ON DELETE CASCADE' }
      ],
      indexes: ['user_id', 'total_points DESC', 'current_level DESC'],
      rls: 'Enabled - Users can read/update their own progress'
    },
    {
      name: 'badges',
      description: 'Available achievement badges in the system',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()', description: 'Unique badge ID' },
        { name: 'name', type: 'TEXT', constraints: 'NOT NULL UNIQUE', description: 'Badge name (e.g., "First Shloka")' },
        { name: 'description', type: 'TEXT', constraints: 'NOT NULL', description: 'Badge description' },
        { name: 'icon', type: 'TEXT', description: 'Badge icon identifier or URL' },
        { name: 'color', type: 'TEXT', description: 'Badge color code (e.g., pastel colors)' },
        { name: 'requirement_type', type: 'TEXT', constraints: 'NOT NULL', description: 'Type: shlokas_read, meditation_minutes, streak_days, etc.' },
        { name: 'requirement_value', type: 'INTEGER', constraints: 'NOT NULL', description: 'Value needed to unlock (e.g., 10 shlokas)' },
        { name: 'points_value', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Points awarded when earned' },
        { name: 'rarity', type: 'TEXT', description: 'common, rare, epic, legendary' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      indexes: ['requirement_type', 'rarity'],
      rls: 'Public read access, admin write'
    },
    {
      name: 'user_badges',
      description: 'Junction table tracking which users earned which badges',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'user_id', type: 'UUID', constraints: 'NOT NULL REFERENCES users(id)', description: 'User who earned badge' },
        { name: 'badge_id', type: 'UUID', constraints: 'NOT NULL REFERENCES badges(id)', description: 'Badge earned' },
        { name: 'earned_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()', description: 'When badge was earned' },
        { name: 'is_featured', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Show on profile' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'user_id', references: 'users(id) ON DELETE CASCADE' },
        { column: 'badge_id', references: 'badges(id) ON DELETE CASCADE' }
      ],
      indexes: ['user_id', 'badge_id', 'earned_at DESC'],
      rls: 'Users can read own badges, system can insert'
    },
    {
      name: 'shlokas',
      description: 'Bhagavad Gita shlokas content library',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'chapter_number', type: 'INTEGER', constraints: 'NOT NULL', description: 'Chapter (1-18)' },
        { name: 'shloka_number', type: 'INTEGER', constraints: 'NOT NULL', description: 'Verse number within chapter' },
        { name: 'sanskrit_text', type: 'TEXT', constraints: 'NOT NULL', description: 'Original Sanskrit text in Devanagari' },
        { name: 'transliteration', type: 'TEXT', description: 'Roman transliteration' },
        { name: 'english_translation', type: 'TEXT', constraints: 'NOT NULL', description: 'English translation' },
        { name: 'hindi_translation', type: 'TEXT', description: 'Hindi translation' },
        { name: 'commentary', type: 'TEXT', description: 'Detailed commentary/explanation' },
        { name: 'audio_url', type: 'TEXT', description: 'URL to audio pronunciation' },
        { name: 'category', type: 'TEXT', description: 'Thematic category (karma, bhakti, jnana, etc.)' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      indexes: ['chapter_number', 'shloka_number', 'category'],
      rls: 'Public read access'
    },
    {
      name: 'user_shloka_progress',
      description: 'Tracks which shlokas users have read and marked',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'user_id', type: 'UUID', constraints: 'NOT NULL REFERENCES users(id)' },
        { name: 'shloka_id', type: 'UUID', constraints: 'NOT NULL REFERENCES shlokas(id)' },
        { name: 'is_read', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Has user read this shloka' },
        { name: 'is_favorite', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'User favorited this' },
        { name: 'notes', type: 'TEXT', description: 'User\'s personal notes' },
        { name: 'read_count', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Number of times read' },
        { name: 'last_read_at', type: 'TIMESTAMPTZ', description: 'Last time user read this' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'user_id', references: 'users(id) ON DELETE CASCADE' },
        { column: 'shloka_id', references: 'shlokas(id) ON DELETE CASCADE' }
      ],
      indexes: ['user_id', 'shloka_id', 'is_favorite'],
      rls: 'Users can read/write their own progress'
    },
    {
      name: 'meditation_sessions',
      description: 'Records of completed meditation sessions',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'user_id', type: 'UUID', constraints: 'NOT NULL REFERENCES users(id)' },
        { name: 'duration_minutes', type: 'INTEGER', constraints: 'NOT NULL', description: 'Session length in minutes' },
        { name: 'meditation_type', type: 'TEXT', description: 'guided, silent, mantra, etc.' },
        { name: 'background_sound', type: 'TEXT', description: 'Selected ambient sound' },
        { name: 'completed', type: 'BOOLEAN', constraints: 'DEFAULT true', description: 'Session completed vs interrupted' },
        { name: 'notes', type: 'TEXT', description: 'User notes about session' },
        { name: 'points_earned', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Gamification points' },
        { name: 'session_date', type: 'DATE', constraints: 'NOT NULL', description: 'Date of meditation' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'user_id', references: 'users(id) ON DELETE CASCADE' }
      ],
      indexes: ['user_id', 'session_date DESC', 'meditation_type'],
      rls: 'Users can read/write their own sessions'
    },
    {
      name: 'classes',
      description: 'Learning classes and sessions information',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'title', type: 'TEXT', constraints: 'NOT NULL', description: 'Class title' },
        { name: 'description', type: 'TEXT', description: 'Class description' },
        { name: 'instructor_id', type: 'UUID', constraints: 'REFERENCES users(id)', description: 'Teacher/instructor' },
        { name: 'scheduled_at', type: 'TIMESTAMPTZ', constraints: 'NOT NULL', description: 'Class start time' },
        { name: 'duration_minutes', type: 'INTEGER', description: 'Expected duration' },
        { name: 'class_type', type: 'TEXT', description: 'live, recorded, audio_room, chat' },
        { name: 'meeting_url', type: 'TEXT', description: 'Virtual meeting link' },
        { name: 'max_participants', type: 'INTEGER', description: 'Capacity limit' },
        { name: 'current_participants', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Current enrollment' },
        { name: 'status', type: 'TEXT', constraints: 'DEFAULT \'scheduled\'', description: 'scheduled, live, completed, cancelled' },
        { name: 'recording_url', type: 'TEXT', description: 'Recorded session URL' },
        { name: 'chapter_focus', type: 'INTEGER', description: 'Focused Gita chapter' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
        { name: 'updated_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'instructor_id', references: 'users(id) ON DELETE SET NULL' }
      ],
      indexes: ['scheduled_at', 'status', 'class_type', 'instructor_id'],
      rls: 'Public read, instructor/admin write'
    },
    {
      name: 'class_enrollments',
      description: 'User enrollments and attendance in classes',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'user_id', type: 'UUID', constraints: 'NOT NULL REFERENCES users(id)' },
        { name: 'class_id', type: 'UUID', constraints: 'NOT NULL REFERENCES classes(id)' },
        { name: 'enrolled_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
        { name: 'attended', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Did user attend' },
        { name: 'attendance_duration', type: 'INTEGER', description: 'Minutes attended' },
        { name: 'feedback_rating', type: 'INTEGER', description: 'Rating 1-5' },
        { name: 'feedback_text', type: 'TEXT', description: 'User feedback' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'user_id', references: 'users(id) ON DELETE CASCADE' },
        { column: 'class_id', references: 'classes(id) ON DELETE CASCADE' }
      ],
      indexes: ['user_id', 'class_id', 'attended'],
      rls: 'Users can read/write their own enrollments'
    },
    {
      name: 'class_messages',
      description: 'Chat messages within class discussions',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'class_id', type: 'UUID', constraints: 'NOT NULL REFERENCES classes(id)' },
        { name: 'user_id', type: 'UUID', constraints: 'NOT NULL REFERENCES users(id)' },
        { name: 'message_text', type: 'TEXT', constraints: 'NOT NULL', description: 'Message content' },
        { name: 'message_type', type: 'TEXT', constraints: 'DEFAULT \'text\'', description: 'text, image, emoji' },
        { name: 'reply_to_id', type: 'UUID', constraints: 'REFERENCES class_messages(id)', description: 'Thread reply reference' },
        { name: 'is_pinned', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Pinned by instructor' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'class_id', references: 'classes(id) ON DELETE CASCADE' },
        { column: 'user_id', references: 'users(id) ON DELETE CASCADE' },
        { column: 'reply_to_id', references: 'class_messages(id) ON DELETE CASCADE' }
      ],
      indexes: ['class_id', 'created_at DESC', 'user_id', 'is_pinned'],
      rls: 'Enrolled users can read/write class messages'
    },
    {
      name: 'news_articles',
      description: 'News and updates feed content',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'title', type: 'TEXT', constraints: 'NOT NULL', description: 'Article title' },
        { name: 'summary', type: 'TEXT', description: 'Brief summary' },
        { name: 'content', type: 'TEXT', description: 'Full article content' },
        { name: 'author', type: 'TEXT', description: 'Author name' },
        { name: 'image_url', type: 'TEXT', description: 'Featured image' },
        { name: 'category', type: 'TEXT', description: 'News category' },
        { name: 'published_at', type: 'TIMESTAMPTZ', constraints: 'NOT NULL', description: 'Publication date' },
        { name: 'is_featured', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Show prominently' },
        { name: 'view_count', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'View counter' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      indexes: ['published_at DESC', 'category', 'is_featured'],
      rls: 'Public read, admin write'
    },
    {
      name: 'volunteer_profiles',
      description: 'Volunteer Management System - Parichay (Profiling) data',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'user_id', type: 'UUID', constraints: 'NOT NULL UNIQUE REFERENCES users(id)', description: 'Reference to user' },
        { name: 'parichay_completed', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Parichay Satra completed' },
        { name: 'skills', type: 'TEXT[]', description: 'Array of skill tags' },
        { name: 'interests', type: 'TEXT[]', description: 'Areas of interest' },
        { name: 'availability', type: 'JSONB', description: 'Available days/times object' },
        { name: 'experience_level', type: 'TEXT', description: 'beginner, intermediate, advanced' },
        { name: 'motivation', type: 'TEXT', description: 'Why they want to volunteer' },
        { name: 'preferred_activities', type: 'TEXT[]', description: 'Types of volunteering preferred' },
        { name: 'languages_spoken', type: 'TEXT[]', description: 'Language proficiency' },
        { name: 'city', type: 'TEXT', description: 'City location' },
        { name: 'state', type: 'TEXT', description: 'State/province' },
        { name: 'country', type: 'TEXT', description: 'Country' },
        { name: 'voice_interview_completed', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Voice bot interview done' },
        { name: 'voice_interview_transcript', type: 'TEXT', description: 'Interview transcript' },
        { name: 'approval_status', type: 'TEXT', constraints: 'DEFAULT \'pending\'', description: 'pending, approved, rejected' },
        { name: 'approved_by', type: 'UUID', constraints: 'REFERENCES users(id)', description: 'Admin who approved' },
        { name: 'approved_at', type: 'TIMESTAMPTZ', description: 'Approval timestamp' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
        { name: 'updated_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'user_id', references: 'users(id) ON DELETE CASCADE' },
        { column: 'approved_by', references: 'users(id) ON DELETE SET NULL' }
      ],
      indexes: ['user_id', 'approval_status', 'parichay_completed'],
      rls: 'Users can read/write own profile, admins read all'
    },
    {
      name: 'volunteer_opportunities',
      description: 'Available volunteering opportunities',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'title', type: 'TEXT', constraints: 'NOT NULL', description: 'Opportunity title' },
        { name: 'description', type: 'TEXT', constraints: 'NOT NULL', description: 'Detailed description' },
        { name: 'category', type: 'TEXT', description: 'Category/type of work' },
        { name: 'required_skills', type: 'TEXT[]', description: 'Skills needed' },
        { name: 'time_commitment', type: 'TEXT', description: 'Expected hours/duration' },
        { name: 'location_type', type: 'TEXT', description: 'remote, onsite, hybrid' },
        { name: 'city', type: 'TEXT', description: 'If onsite, city location' },
        { name: 'start_date', type: 'DATE', description: 'Opportunity start date' },
        { name: 'end_date', type: 'DATE', description: 'Opportunity end date' },
        { name: 'slots_total', type: 'INTEGER', description: 'Total volunteer slots' },
        { name: 'slots_filled', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Filled slots' },
        { name: 'status', type: 'TEXT', constraints: 'DEFAULT \'open\'', description: 'open, closed, completed' },
        { name: 'coordinator_id', type: 'UUID', constraints: 'REFERENCES users(id)', description: 'Opportunity coordinator' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
        { name: 'updated_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'coordinator_id', references: 'users(id) ON DELETE SET NULL' }
      ],
      indexes: ['status', 'category', 'location_type', 'start_date'],
      rls: 'Public read, admin/coordinator write'
    },
    {
      name: 'volunteer_applications',
      description: 'User applications to volunteer opportunities',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'opportunity_id', type: 'UUID', constraints: 'NOT NULL REFERENCES volunteer_opportunities(id)' },
        { name: 'user_id', type: 'UUID', constraints: 'NOT NULL REFERENCES users(id)' },
        { name: 'cover_letter', type: 'TEXT', description: 'Application message' },
        { name: 'status', type: 'TEXT', constraints: 'DEFAULT \'pending\'', description: 'pending, accepted, rejected' },
        { name: 'applied_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
        { name: 'reviewed_by', type: 'UUID', constraints: 'REFERENCES users(id)', description: 'Who reviewed' },
        { name: 'reviewed_at', type: 'TIMESTAMPTZ', description: 'Review timestamp' },
        { name: 'hours_logged', type: 'DECIMAL', constraints: 'DEFAULT 0', description: 'Volunteer hours completed' },
        { name: 'completion_status', type: 'TEXT', description: 'active, completed, withdrawn' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'opportunity_id', references: 'volunteer_opportunities(id) ON DELETE CASCADE' },
        { column: 'user_id', references: 'users(id) ON DELETE CASCADE' },
        { column: 'reviewed_by', references: 'users(id) ON DELETE SET NULL' }
      ],
      indexes: ['opportunity_id', 'user_id', 'status', 'applied_at DESC'],
      rls: 'Users can read/write own applications, coordinators can review'
    },
    {
      name: 'leaderboard_rankings',
      description: 'Cached leaderboard rankings for performance',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'user_id', type: 'UUID', constraints: 'NOT NULL REFERENCES users(id)' },
        { name: 'rank', type: 'INTEGER', constraints: 'NOT NULL', description: 'Current rank position' },
        { name: 'total_points', type: 'INTEGER', constraints: 'NOT NULL', description: 'Total points' },
        { name: 'weekly_points', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Points this week' },
        { name: 'monthly_points', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Points this month' },
        { name: 'ranking_period', type: 'TEXT', constraints: 'NOT NULL', description: 'all_time, weekly, monthly' },
        { name: 'last_updated', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()', description: 'Last ranking update' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'user_id', references: 'users(id) ON DELETE CASCADE' }
      ],
      indexes: ['ranking_period', 'rank', 'total_points DESC'],
      rls: 'Public read access'
    },
    {
      name: 'notifications',
      description: 'User notification messages and alerts',
      columns: [
        { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY DEFAULT uuid_generate_v4()' },
        { name: 'user_id', type: 'UUID', constraints: 'NOT NULL REFERENCES users(id)' },
        { name: 'title', type: 'TEXT', constraints: 'NOT NULL', description: 'Notification title' },
        { name: 'message', type: 'TEXT', constraints: 'NOT NULL', description: 'Notification content' },
        { name: 'notification_type', type: 'TEXT', description: 'badge, class, social, system, etc.' },
        { name: 'is_read', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'User has read' },
        { name: 'action_url', type: 'TEXT', description: 'Deep link to related content' },
        { name: 'metadata', type: 'JSONB', description: 'Additional data object' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()' },
      ],
      primaryKey: ['id'],
      foreignKeys: [
        { column: 'user_id', references: 'users(id) ON DELETE CASCADE' }
      ],
      indexes: ['user_id', 'is_read', 'created_at DESC', 'notification_type'],
      rls: 'Users can read/update their own notifications'
    },
  ];

  const methods: Method[] = [
    // ===== CORE SYSTEM METHODS =====
    {
      name: 'update_user_streak',
      type: 'function',
      description: 'Updates user streak based on daily activity, called after any qualifying action',
      parameters: [
        { name: 'p_user_id', type: 'UUID' }
      ],
      returns: 'VOID'
    },
    {
      name: 'update_updated_at_column',
      type: 'trigger',
      description: 'Trigger function to automatically update updated_at timestamp',
      returns: 'TRIGGER'
    },
    {
      name: 'on_auth_user_created',
      type: 'trigger',
      description: 'Creates users table row when auth.users entry created',
      returns: 'TRIGGER'
    },
    
    // ===== PRACTICE HUB METHODS =====
    {
      name: 'get_shloka_by_chapter_verse',
      type: 'rpc',
      description: '[ShlokaReader] Retrieves specific shloka with translations and audio',
      parameters: [
        { name: 'chapter', type: 'INTEGER' },
        { name: 'verse', type: 'INTEGER' }
      ],
      returns: 'JSON'
    },
    {
      name: 'increment_shloka_read',
      type: 'function',
      description: '[ShlokaReader] Increments shloka read count and updates user progress',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_shloka_id', type: 'UUID' }
      ],
      returns: 'VOID'
    },
    {
      name: 'mark_shloka_favorite',
      type: 'function',
      description: '[ShlokaReader] Toggles favorite status for a shloka',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_shloka_id', type: 'UUID' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'save_shloka_note',
      type: 'function',
      description: '[ShlokaReader] Saves user notes for a shloka',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_shloka_id', type: 'UUID' },
        { name: 'p_notes', type: 'TEXT' }
      ],
      returns: 'VOID'
    },
    {
      name: 'get_user_shloka_progress',
      type: 'rpc',
      description: '[ShlokaReader] Gets user progress for all shlokas with favorites and notes',
      parameters: [
        { name: 'user_id', type: 'UUID' }
      ],
      returns: 'JSON'
    },
    {
      name: 'search_shlokas',
      type: 'rpc',
      description: '[Library/ShlokaReader] Full-text search across shlokas with filters',
      parameters: [
        { name: 'search_query', type: 'TEXT' },
        { name: 'chapter_filter', type: 'INTEGER' },
        { name: 'category_filter', type: 'TEXT' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'log_meditation_session',
      type: 'function',
      description: '[MeditationTimer] Logs meditation session and updates user progress/streak',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_duration', type: 'INTEGER' },
        { name: 'p_type', type: 'TEXT' }
      ],
      returns: 'UUID'
    },
    {
      name: 'get_meditation_stats',
      type: 'rpc',
      description: '[MeditationTimer] Returns meditation history and statistics',
      parameters: [
        { name: 'user_id', type: 'UUID' },
        { name: 'period', type: 'TEXT' }
      ],
      returns: 'JSON'
    },
    {
      name: 'complete_meditation_session',
      type: 'function',
      description: '[MeditationTimer] Logs completed meditation and awards points',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_duration', type: 'INTEGER' },
        { name: 'p_type', type: 'TEXT' },
        { name: 'p_background_sound', type: 'TEXT' }
      ],
      returns: 'UUID'
    },
    {
      name: 'get_practice_hub_summary',
      type: 'rpc',
      description: '[PracticeHub] Returns summary stats for practice activities',
      parameters: [
        { name: 'user_id', type: 'UUID' }
      ],
      returns: 'JSON'
    },
    
    // ===== GAMIFICATION METHODS =====
    {
      name: 'award_badge',
      type: 'function',
      description: '[Gamification] Checks and awards badges when requirements are met',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_badge_id', type: 'UUID' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'get_user_badges_with_progress',
      type: 'rpc',
      description: '[BadgesScreen] Returns earned badges and progress toward unearned ones',
      parameters: [
        { name: 'user_id', type: 'UUID' }
      ],
      returns: 'JSON'
    },
    {
      name: 'check_and_award_badges',
      type: 'function',
      description: '[Background] Checks all badge requirements and awards eligible ones',
      parameters: [
        { name: 'p_user_id', type: 'UUID' }
      ],
      returns: 'UUID[]'
    },
    {
      name: 'notify_new_badge',
      type: 'trigger',
      description: '[Gamification] Sends notification when user earns a new badge',
      returns: 'TRIGGER'
    },
    {
      name: 'calculate_leaderboard',
      type: 'function',
      description: '[Leaderboard] Recalculates and updates leaderboard rankings (scheduled job)',
      parameters: [
        { name: 'p_period', type: 'TEXT' }
      ],
      returns: 'VOID'
    },
    {
      name: 'get_leaderboard_with_user_rank',
      type: 'rpc',
      description: '[LeaderboardScreen] Gets top users and current user rank',
      parameters: [
        { name: 'user_id', type: 'UUID' },
        { name: 'period', type: 'TEXT' },
        { name: 'limit_count', type: 'INTEGER' }
      ],
      returns: 'JSON'
    },
    {
      name: 'calculate_user_level',
      type: 'function',
      description: '[Progress] Calculates user level based on total points',
      parameters: [
        { name: 'total_points', type: 'INTEGER' }
      ],
      returns: 'INTEGER'
    },
    {
      name: 'get_user_dashboard_stats',
      type: 'rpc',
      description: '[ProgressDashboard] Returns comprehensive dashboard statistics for user',
      parameters: [
        { name: 'user_id', type: 'UUID' }
      ],
      returns: 'JSON'
    },
    {
      name: 'get_progress_chart_data',
      type: 'rpc',
      description: '[ProgressDashboard] Returns activity data for charts',
      parameters: [
        { name: 'user_id', type: 'UUID' },
        { name: 'days', type: 'INTEGER' }
      ],
      returns: 'JSON'
    },
    {
      name: 'get_rewards_summary',
      type: 'rpc',
      description: '[RewardsScreen] Gets available rewards and user points balance',
      parameters: [
        { name: 'user_id', type: 'UUID' }
      ],
      returns: 'JSON'
    },
    
    // ===== CLASS MANAGEMENT METHODS =====
    {
      name: 'get_upcoming_classes',
      type: 'rpc',
      description: '[ClassesScreen] Returns upcoming classes with enrollment status',
      parameters: [
        { name: 'user_id', type: 'UUID' },
        { name: 'limit_count', type: 'INTEGER' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'get_enrolled_classes',
      type: 'rpc',
      description: '[ClassesScreen] Returns user enrolled classes',
      parameters: [
        { name: 'user_id', type: 'UUID' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'get_class_details',
      type: 'rpc',
      description: '[ClassDetail] Gets full class info with participants and materials',
      parameters: [
        { name: 'class_id', type: 'UUID' }
      ],
      returns: 'JSON'
    },
    {
      name: 'enroll_in_class',
      type: 'function',
      description: '[Classes] Enrolls user in class with capacity check',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_class_id', type: 'UUID' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'unenroll_from_class',
      type: 'function',
      description: '[Classes] Removes user enrollment from class',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_class_id', type: 'UUID' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'check_class_capacity',
      type: 'trigger',
      description: '[Classes] Prevents enrollment if class is at capacity',
      returns: 'TRIGGER'
    },
    {
      name: 'mark_class_attendance',
      type: 'function',
      description: '[Classes] Marks user as attended and updates progress',
      parameters: [
        { name: 'p_enrollment_id', type: 'UUID' },
        { name: 'p_duration', type: 'INTEGER' }
      ],
      returns: 'VOID'
    },
    {
      name: 'send_class_message',
      type: 'function',
      description: '[ClassChat] Sends message in class chat',
      parameters: [
        { name: 'p_class_id', type: 'UUID' },
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_message', type: 'TEXT' },
        { name: 'p_reply_to', type: 'UUID' }
      ],
      returns: 'UUID'
    },
    {
      name: 'get_class_messages',
      type: 'rpc',
      description: '[ClassChat] Retrieves class chat messages with pagination',
      parameters: [
        { name: 'class_id', type: 'UUID' },
        { name: 'offset_count', type: 'INTEGER' },
        { name: 'limit_count', type: 'INTEGER' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'pin_class_message',
      type: 'function',
      description: '[ClassChat] Pins/unpins important message (instructor only)',
      parameters: [
        { name: 'p_message_id', type: 'UUID' },
        { name: 'p_is_pinned', type: 'BOOLEAN' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'submit_class_feedback',
      type: 'function',
      description: '[Classes] Submits rating and feedback after class',
      parameters: [
        { name: 'p_enrollment_id', type: 'UUID' },
        { name: 'p_rating', type: 'INTEGER' },
        { name: 'p_feedback', type: 'TEXT' }
      ],
      returns: 'VOID'
    },
    
    // ===== VOLUNTEER MANAGEMENT METHODS =====
    {
      name: 'create_volunteer_profile',
      type: 'function',
      description: '[VolunteerParichay] Creates or updates volunteer profile',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_profile_data', type: 'JSONB' }
      ],
      returns: 'UUID'
    },
    {
      name: 'submit_parichay_satra',
      type: 'function',
      description: '[VolunteerParichay] Marks Parichay Satra as completed',
      parameters: [
        { name: 'p_user_id', type: 'UUID' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'save_voice_interview',
      type: 'function',
      description: '[VolunteerVoiceBot] Saves voice bot interview transcript',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_transcript', type: 'TEXT' }
      ],
      returns: 'VOID'
    },
    {
      name: 'get_volunteer_dashboard_stats',
      type: 'rpc',
      description: '[VolunteerDashboard] Returns volunteer activity stats and opportunities',
      parameters: [
        { name: 'user_id', type: 'UUID' }
      ],
      returns: 'JSON'
    },
    {
      name: 'get_recommended_opportunities',
      type: 'rpc',
      description: '[VolunteerOpportunities] Returns personalized volunteer opportunities based on profile',
      parameters: [
        { name: 'user_id', type: 'UUID' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'get_matched_opportunities',
      type: 'rpc',
      description: '[VolunteerOpportunities] Returns opportunities matching profile',
      parameters: [
        { name: 'user_id', type: 'UUID' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'apply_to_opportunity',
      type: 'function',
      description: '[VolunteerOpportunities] Submits application to opportunity',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_opportunity_id', type: 'UUID' },
        { name: 'p_cover_letter', type: 'TEXT' }
      ],
      returns: 'UUID'
    },
    {
      name: 'log_volunteer_hours',
      type: 'function',
      description: '[VolunteerDashboard] Logs hours worked on opportunity',
      parameters: [
        { name: 'p_application_id', type: 'UUID' },
        { name: 'p_hours', type: 'DECIMAL' }
      ],
      returns: 'VOID'
    },
    
    // ===== CONTENT & COMMUNITY METHODS =====
    {
      name: 'get_news_feed',
      type: 'rpc',
      description: '[NewsScreen] Returns paginated news articles',
      parameters: [
        { name: 'category_filter', type: 'TEXT' },
        { name: 'offset_count', type: 'INTEGER' },
        { name: 'limit_count', type: 'INTEGER' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'increment_news_view',
      type: 'function',
      description: '[NewsScreen] Increments view count for article',
      parameters: [
        { name: 'p_article_id', type: 'UUID' }
      ],
      returns: 'VOID'
    },
    {
      name: 'get_calendar_events',
      type: 'rpc',
      description: '[CalendarScreen] Returns events for date range',
      parameters: [
        { name: 'start_date', type: 'DATE' },
        { name: 'end_date', type: 'DATE' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'search_library_content',
      type: 'rpc',
      description: '[LibraryScreen] Full-text search across library resources',
      parameters: [
        { name: 'query', type: 'TEXT' },
        { name: 'content_type', type: 'TEXT' }
      ],
      returns: 'TABLE'
    },
    
    // ===== NOTIFICATION METHODS =====
    {
      name: 'create_notification',
      type: 'function',
      description: '[System] Creates notification for user',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_title', type: 'TEXT' },
        { name: 'p_message', type: 'TEXT' },
        { name: 'p_type', type: 'TEXT' },
        { name: 'p_action_url', type: 'TEXT' }
      ],
      returns: 'UUID'
    },
    {
      name: 'get_user_notifications',
      type: 'rpc',
      description: '[NotificationsScreen] Gets user notifications with unread count',
      parameters: [
        { name: 'user_id', type: 'UUID' },
        { name: 'limit_count', type: 'INTEGER' }
      ],
      returns: 'JSON'
    },
    {
      name: 'mark_notifications_read',
      type: 'function',
      description: '[NotificationsScreen] Marks notifications as read',
      parameters: [
        { name: 'p_notification_ids', type: 'UUID[]' }
      ],
      returns: 'VOID'
    },
    {
      name: 'clear_all_notifications',
      type: 'function',
      description: '[NotificationsScreen] Deletes all notifications for user',
      parameters: [
        { name: 'p_user_id', type: 'UUID' }
      ],
      returns: 'VOID'
    },
    
    // ===== USER & ACCOUNT METHODS =====
    {
      name: 'update_user_profile',
      type: 'function',
      description: '[MyAccount] Updates user profile information',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_profile_data', type: 'JSONB' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'update_user_preferences',
      type: 'function',
      description: '[Settings] Updates notification and app preferences',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_preferences', type: 'JSONB' }
      ],
      returns: 'VOID'
    },
    {
      name: 'get_user_activity_timeline',
      type: 'rpc',
      description: '[MyAccount] Returns recent activity for user profile',
      parameters: [
        { name: 'user_id', type: 'UUID' },
        { name: 'days', type: 'INTEGER' }
      ],
      returns: 'TABLE'
    },
    
    // ===== ADMIN METHODS =====
    {
      name: 'admin_get_user_list',
      type: 'rpc',
      description: '[Admin] Returns paginated user list with stats',
      parameters: [
        { name: 'search_query', type: 'TEXT' },
        { name: 'offset_count', type: 'INTEGER' },
        { name: 'limit_count', type: 'INTEGER' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'admin_get_user_details',
      type: 'rpc',
      description: '[Admin] Full user details with all activity',
      parameters: [
        { name: 'target_user_id', type: 'UUID' }
      ],
      returns: 'JSON'
    },
    {
      name: 'admin_suspend_user',
      type: 'function',
      description: '[Admin] Suspends or unsuspends user account',
      parameters: [
        { name: 'p_user_id', type: 'UUID' },
        { name: 'p_suspended', type: 'BOOLEAN' },
        { name: 'p_reason', type: 'TEXT' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'admin_create_badge',
      type: 'function',
      description: '[Admin] Creates new achievement badge',
      parameters: [
        { name: 'p_badge_data', type: 'JSONB' }
      ],
      returns: 'UUID'
    },
    {
      name: 'admin_update_badge',
      type: 'function',
      description: '[Admin] Updates existing badge',
      parameters: [
        { name: 'p_badge_id', type: 'UUID' },
        { name: 'p_badge_data', type: 'JSONB' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'admin_delete_badge',
      type: 'function',
      description: '[Admin] Deletes badge',
      parameters: [
        { name: 'p_badge_id', type: 'UUID' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'admin_create_class',
      type: 'function',
      description: '[Admin] Creates new class/session',
      parameters: [
        { name: 'p_class_data', type: 'JSONB' }
      ],
      returns: 'UUID'
    },
    {
      name: 'admin_update_class',
      type: 'function',
      description: '[Admin] Updates existing class details',
      parameters: [
        { name: 'p_class_id', type: 'UUID' },
        { name: 'p_class_data', type: 'JSONB' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'admin_delete_class',
      type: 'function',
      description: '[Admin] Deletes class and sends notifications',
      parameters: [
        { name: 'p_class_id', type: 'UUID' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'admin_approve_volunteer',
      type: 'function',
      description: '[Admin] Approves or rejects volunteer application',
      parameters: [
        { name: 'p_profile_id', type: 'UUID' },
        { name: 'p_approved', type: 'BOOLEAN' },
        { name: 'p_admin_id', type: 'UUID' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'admin_create_opportunity',
      type: 'function',
      description: '[Admin] Creates volunteer opportunity',
      parameters: [
        { name: 'p_opportunity_data', type: 'JSONB' }
      ],
      returns: 'UUID'
    },
    {
      name: 'admin_review_application',
      type: 'function',
      description: '[Admin] Reviews volunteer application',
      parameters: [
        { name: 'p_application_id', type: 'UUID' },
        { name: 'p_status', type: 'TEXT' },
        { name: 'p_reviewer_id', type: 'UUID' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'admin_create_news_article',
      type: 'function',
      description: '[Admin] Publishes news article',
      parameters: [
        { name: 'p_article_data', type: 'JSONB' }
      ],
      returns: 'UUID'
    },
    {
      name: 'admin_update_news_article',
      type: 'function',
      description: '[Admin] Updates existing news article',
      parameters: [
        { name: 'p_article_id', type: 'UUID' },
        { name: 'p_article_data', type: 'JSONB' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'admin_delete_news_article',
      type: 'function',
      description: '[Admin] Deletes news article',
      parameters: [
        { name: 'p_article_id', type: 'UUID' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'admin_bulk_send_notification',
      type: 'function',
      description: '[Admin] Sends notification to multiple users',
      parameters: [
        { name: 'p_user_ids', type: 'UUID[]' },
        { name: 'p_notification_data', type: 'JSONB' }
      ],
      returns: 'INTEGER'
    },
    {
      name: 'admin_get_analytics_overview',
      type: 'rpc',
      description: '[Admin] Dashboard analytics overview',
      parameters: [
        { name: 'period', type: 'TEXT' }
      ],
      returns: 'JSON'
    },
    {
      name: 'admin_get_engagement_metrics',
      type: 'rpc',
      description: '[Admin] User engagement metrics and trends',
      parameters: [
        { name: 'start_date', type: 'DATE' },
        { name: 'end_date', type: 'DATE' }
      ],
      returns: 'JSON'
    },
    {
      name: 'admin_export_user_data',
      type: 'rpc',
      description: '[Admin] Exports user data for reporting',
      parameters: [
        { name: 'filter_criteria', type: 'JSONB' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'admin_moderate_content',
      type: 'function',
      description: '[Admin] Moderates user-generated content (messages, notes)',
      parameters: [
        { name: 'p_content_type', type: 'TEXT' },
        { name: 'p_content_id', type: 'UUID' },
        { name: 'p_action', type: 'TEXT' }
      ],
      returns: 'BOOLEAN'
    },
    {
      name: 'admin_get_all_classes',
      type: 'rpc',
      description: '[Admin] Gets all classes with filters',
      parameters: [
        { name: 'status_filter', type: 'TEXT' },
        { name: 'date_from', type: 'DATE' }
      ],
      returns: 'TABLE'
    },
    {
      name: 'admin_get_volunteer_applications',
      type: 'rpc',
      description: '[Admin] Gets pending volunteer applications',
      parameters: [
        { name: 'status_filter', type: 'TEXT' }
      ],
      returns: 'TABLE'
    },
  ];

  const relationships = [
    { from: 'users', to: 'auth.users', type: '1:1', description: 'User profile extends auth user' },
    { from: 'users', to: 'user_progress', type: '1:1', description: 'Each user has one progress record' },
    { from: 'users', to: 'user_badges', type: '1:N', description: 'Users can earn multiple badges' },
    { from: 'badges', to: 'user_badges', type: '1:N', description: 'Badges awarded to many users' },
    { from: 'users', to: 'user_shloka_progress', type: '1:N', description: 'User progress per shloka' },
    { from: 'shlokas', to: 'user_shloka_progress', type: '1:N', description: 'Shloka tracked by many users' },
    { from: 'users', to: 'meditation_sessions', type: '1:N', description: 'User logs multiple sessions' },
    { from: 'users', to: 'volunteer_profiles', type: '1:1', description: 'Optional volunteer profile' },
    { from: 'users', to: 'class_enrollments', type: '1:N', description: 'User enrolls in multiple classes' },
    { from: 'classes', to: 'class_enrollments', type: '1:N', description: 'Class has multiple enrollments' },
    { from: 'classes', to: 'class_messages', type: '1:N', description: 'Class has message thread' },
    { from: 'users', to: 'class_messages', type: '1:N', description: 'User sends multiple messages' },
    { from: 'volunteer_opportunities', to: 'volunteer_applications', type: '1:N', description: 'Opportunity receives applications' },
    { from: 'users', to: 'volunteer_applications', type: '1:N', description: 'User applies to opportunities' },
    { from: 'users', to: 'notifications', type: '1:N', description: 'User receives notifications' },
    { from: 'users', to: 'leaderboard_rankings', type: '1:N', description: 'User appears in multiple periods' },
  ];

  // Filter logic
  const filteredTables = tables.filter(table => 
    searchQuery === '' || 
    table.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    table.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    table.columns.some(col => 
      col.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      col.description?.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const filteredMethods = methods.filter(method =>
    searchQuery === '' ||
    method.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    method.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#F57C00] to-[#B71C1C] text-white px-4 py-6">
        <div className="flex items-center gap-3 mb-2">
          <Database className="w-8 h-8" />
          <h1 className="text-2xl font-semibold">Database Schema</h1>
        </div>
        <p className="text-white/90 text-sm">
          LearnGeeta Application - Complete PostgreSQL Schema Documentation
        </p>
      </div>

      {/* Search and Controls */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tables, columns, methods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={expandAll}
            className="px-3 py-1.5 bg-[#F57C00] text-white rounded text-xs font-medium"
          >
            Expand All
          </button>
          <button
            onClick={collapseAll}
            className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded text-xs font-medium"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-4 space-y-4">
        {/* Overview Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-lg p-3 border border-gray-200 text-center">
            <div className="text-2xl font-bold text-[#F57C00]">{tables.length}</div>
            <div className="text-xs text-gray-600 mt-1">Tables</div>
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-200 text-center">
            <div className="text-2xl font-bold text-[#B71C1C]">{methods.length}</div>
            <div className="text-xs text-gray-600 mt-1">Methods</div>
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-200 text-center">
            <div className="text-2xl font-bold text-gray-700">{relationships.length}</div>
            <div className="text-xs text-gray-600 mt-1">Relations</div>
          </div>
        </div>

        {/* Tables Section */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <button
            onClick={() => toggleSection('tables')}
            className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200"
          >
            <div className="flex items-center gap-2">
              <Table className="w-5 h-5 text-[#F57C00]" />
              <span className="font-semibold text-gray-900">Database Tables ({filteredTables.length})</span>
            </div>
            {expandedSections.has('tables') ? (
              <ChevronDown className="w-5 h-5 text-gray-500" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-500" />
            )}
          </button>

          {expandedSections.has('tables') && (
            <div className="divide-y divide-gray-200">
              {filteredTables.map((table) => (
                <div key={table.name} className="bg-white">
                  <button
                    onClick={() => toggleTable(table.name)}
                    className="w-full flex items-start justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 mb-1">
                        {expandedTables.has(table.name) ? (
                          <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        )}
                        <code className="font-mono text-sm font-semibold text-[#F57C00]">
                          {table.name}
                        </code>
                      </div>
                      <p className="text-xs text-gray-600 ml-6">{table.description}</p>
                      {table.rls && (
                        <div className="flex items-center gap-1 mt-1 ml-6">
                          <Lock className="w-3 h-3 text-green-600" />
                          <span className="text-xs text-green-600 font-medium">RLS Enabled</span>
                        </div>
                      )}
                    </div>
                  </button>

                  {expandedTables.has(table.name) && (
                    <div className="px-4 pb-4 bg-gray-50">
                      {/* Primary Key */}
                      {table.primaryKey && table.primaryKey.length > 0 && (
                        <div className="mb-3">
                          <div className="flex items-center gap-1 mb-1">
                            <Key className="w-3 h-3 text-yellow-600" />
                            <span className="text-xs font-semibold text-gray-700">Primary Key:</span>
                          </div>
                          <code className="text-xs bg-yellow-50 text-yellow-700 px-2 py-1 rounded">
                            {table.primaryKey.join(', ')}
                          </code>
                        </div>
                      )}

                      {/* Columns */}
                      <div className="mb-3">
                        <div className="text-xs font-semibold text-gray-700 mb-2">Columns:</div>
                        <div className="space-y-2">
                          {table.columns.map((col) => (
                            <div key={col.name} className="bg-white rounded border border-gray-200 p-2">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <code className="font-mono text-xs font-semibold text-gray-900">
                                  {col.name}
                                </code>
                                <span className="text-xs text-gray-500 font-mono">
                                  {col.type}
                                </span>
                              </div>
                              {col.constraints && (
                                <div className="text-xs text-blue-600 mb-1">{col.constraints}</div>
                              )}
                              {col.description && (
                                <div className="text-xs text-gray-600">{col.description}</div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Foreign Keys */}
                      {table.foreignKeys && table.foreignKeys.length > 0 && (
                        <div className="mb-3">
                          <div className="flex items-center gap-1 mb-1">
                            <Link2 className="w-3 h-3 text-blue-600" />
                            <span className="text-xs font-semibold text-gray-700">Foreign Keys:</span>
                          </div>
                          <div className="space-y-1">
                            {table.foreignKeys.map((fk, idx) => (
                              <div key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                                <code>{fk.column}</code> → <code>{fk.references}</code>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Indexes */}
                      {table.indexes && table.indexes.length > 0 && (
                        <div className="mb-3">
                          <div className="text-xs font-semibold text-gray-700 mb-1">Indexes:</div>
                          <div className="flex flex-wrap gap-1">
                            {table.indexes.map((idx, i) => (
                              <span key={i} className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded">
                                {idx}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* RLS Policy */}
                      {table.rls && (
                        <div>
                          <div className="flex items-center gap-1 mb-1">
                            <Lock className="w-3 h-3 text-green-600" />
                            <span className="text-xs font-semibold text-gray-700">Row Level Security:</span>
                          </div>
                          <div className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">
                            {table.rls}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Methods Section */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <button
            onClick={() => toggleSection('methods')}
            className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200"
          >
            <div className="flex items-center gap-2">
              <Code className="w-5 h-5 text-[#B71C1C]" />
              <span className="font-semibold text-gray-900">Functions & Methods ({filteredMethods.length})</span>
            </div>
            {expandedSections.has('methods') ? (
              <ChevronDown className="w-5 h-5 text-gray-500" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-500" />
            )}
          </button>

          {expandedSections.has('methods') && (
            <div className="p-4 space-y-3">
              {filteredMethods.map((method) => (
                <div key={method.name} className="bg-gray-50 rounded-lg border border-gray-200 p-3">
                  <div className="flex items-start justify-between mb-2">
                    <code className="font-mono text-sm font-semibold text-[#B71C1C]">
                      {method.name}()
                    </code>
                    <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded uppercase">
                      {method.type}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{method.description}</p>
                  
                  {method.parameters && method.parameters.length > 0 && (
                    <div className="mb-2">
                      <div className="text-xs font-semibold text-gray-700 mb-1">Parameters:</div>
                      <div className="space-y-1">
                        {method.parameters.map((param, idx) => (
                          <div key={idx} className="text-xs">
                            <code className="text-gray-900">{param.name}</code>
                            <span className="text-gray-500"> : </span>
                            <code className="text-blue-600">{param.type}</code>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {method.returns && (
                    <div className="text-xs">
                      <span className="font-semibold text-gray-700">Returns:</span>
                      <code className="text-green-600 ml-1">{method.returns}</code>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Relationships Section */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <button
            onClick={() => toggleSection('relationships')}
            className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200"
          >
            <div className="flex items-center gap-2">
              <Link2 className="w-5 h-5 text-gray-700" />
              <span className="font-semibold text-gray-900">Table Relationships ({relationships.length})</span>
            </div>
            {expandedSections.has('relationships') ? (
              <ChevronDown className="w-5 h-5 text-gray-500" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-500" />
            )}
          </button>

          {expandedSections.has('relationships') && (
            <div className="p-4 space-y-2">
              {relationships.map((rel, idx) => (
                <div key={idx} className="bg-gray-50 rounded border border-gray-200 p-2">
                  <div className="flex items-center gap-2 text-xs mb-1">
                    <code className="text-[#F57C00] font-semibold">{rel.from}</code>
                    <span className="text-gray-500">→</span>
                    <span className="text-xs bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded font-mono">
                      {rel.type}
                    </span>
                    <span className="text-gray-500">→</span>
                    <code className="text-[#B71C1C] font-semibold">{rel.to}</code>
                  </div>
                  <p className="text-xs text-gray-600">{rel.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Project Info */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-lg p-4">
          <h3 className="font-semibold mb-2">Project Information</h3>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-300">Database:</span>
              <span className="font-mono">PostgreSQL (Supabase)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Total Tables:</span>
              <span className="font-mono">{tables.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Functions/Methods:</span>
              <span className="font-mono">{methods.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Relationships:</span>
              <span className="font-mono">{relationships.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Features:</span>
              <span className="font-mono text-xs">Auth, Gamification, VMS, Classes, Social</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
