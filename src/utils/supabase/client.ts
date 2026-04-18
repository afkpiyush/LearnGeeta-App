import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

// Create a single supabase client for interacting with your database
export const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

// Database types for TypeScript (auto-generated from schema)
export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          user_id: string;
          email: string | null;
          phone: string | null;
          full_name: string | null;
          role: string;
          default_language: string | null;
          avatar_url: string | null;
          is_verified: boolean;
          created_at: string;
          last_login: string | null;
        };
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'user_id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['users']['Insert']>;
      };
      profiles: {
        Row: {
          profile_id: string;
          user_id: string;
          prn: string | null;
          age: number | null;
          timezone: string | null;
          language: string | null;
          bio: string | null;
          pin_hash: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'profile_id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
      };
      progress: {
        Row: {
          progress_id: string;
          profile_id: string;
          lesson_id: string | null;
          type: string;
          duration_minutes: number | null;
          score: number | null;
          completed_at: string;
        };
        Insert: Omit<Database['public']['Tables']['progress']['Row'], 'progress_id' | 'completed_at'>;
        Update: Partial<Database['public']['Tables']['progress']['Insert']>;
      };
      streaks: {
        Row: {
          streak_id: string;
          profile_id: string;
          start_date: string;
          current_streak_days: number;
          longest_streak_days: number;
          last_activity_date: string;
        };
        Insert: Omit<Database['public']['Tables']['streaks']['Row'], 'streak_id'>;
        Update: Partial<Database['public']['Tables']['streaks']['Insert']>;
      };
      xp_transactions: {
        Row: {
          xp_id: string;
          profile_id: string;
          amount: number;
          reason: string | null;
          reference_id: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['xp_transactions']['Row'], 'xp_id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['xp_transactions']['Insert']>;
      };
      notifications: {
        Row: {
          notification_id: string;
          profile_id: string;
          title: string;
          body: string | null;
          type: string | null;
          is_read: boolean;
          meta_json: any;
          sent_at: string;
        };
        Insert: Omit<Database['public']['Tables']['notifications']['Row'], 'notification_id' | 'sent_at'>;
        Update: Partial<Database['public']['Tables']['notifications']['Insert']>;
      };
    };
  };
};
