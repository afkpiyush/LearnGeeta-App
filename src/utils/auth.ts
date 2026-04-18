import { supabase } from './supabase/client';

export interface UserProfile {
  user_id: string;
  email: string | null;
  phone: string | null;
  full_name: string | null;
  role: string;
  avatar_url: string | null;
  profile_id?: string;
  prn?: string;
  age?: number;
  language?: string;
  bio?: string;
}

export type OtpChannel = 'phone' | 'email';

/**
 * Request OTP for phone or email authentication.
 * Supabase will create a user automatically when not found.
 */
export async function requestOtp(channel: OtpChannel, value: string) {
  try {
    if (channel === 'phone') {
      const { error } = await supabase.auth.signInWithOtp({
        phone: value,
        options: {
          shouldCreateUser: true,
        },
      });

      if (error) throw error;
      return { success: true };
    }

    const { error } = await supabase.auth.signInWithOtp({
      email: value,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: window.location.origin,
      },
    });

    if (error) throw error;
    return { success: true };
  } catch (error: any) {
    console.error('OTP request error:', error);
    throw new Error(error.message || 'Failed to send OTP');
  }
}

/**
 * Verify OTP and return authenticated user/session/profile payload.
 */
export async function verifyOtp(channel: OtpChannel, value: string, token: string) {
  try {
    const payload =
      channel === 'phone'
        ? { phone: value, token, type: 'sms' as const }
        : { email: value, token, type: 'email' as const };

    const { data, error } = await supabase.auth.verifyOtp(payload);

    if (error) throw error;
    if (!data.user || !data.session) {
      throw new Error('Verification failed. Please try again.');
    }

    const profile = await getUserProfile(data.user.id);
    return { user: data.user, session: data.session, profile };
  } catch (error: any) {
    console.error('OTP verification error:', error);
    throw new Error(error.message || 'Invalid OTP');
  }
}

/**
 * Login with email and password
 */
export async function loginWithEmail(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    // Fetch user profile data
    const profile = await getUserProfile(data.user.id);
    
    return { user: data.user, session: data.session, profile };
  } catch (error: any) {
    console.error('Login error:', error);
    throw new Error(error.message || 'Failed to login');
  }
}

/**
 * Login with phone and password
 */
export async function loginWithPhone(phone: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      phone,
      password,
    });

    if (error) throw error;

    // Fetch user profile data
    const profile = await getUserProfile(data.user.id);
    
    return { user: data.user, session: data.session, profile };
  } catch (error: any) {
    console.error('Login error:', error);
    throw new Error(error.message || 'Failed to login');
  }
}

/**
 * Get user profile from database
 */
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  console.log('[Auth] 👤 Fetching user profile for userId:', userId);
  
  try {
    // Get user from users table
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle(); // Use maybeSingle() to handle 0 or 1 rows gracefully

    if (userError) {
      console.error('[Auth] ❌ Error fetching user:', userError);
      return null;
    }

    if (!userData) {
      console.warn('[Auth] ⚠️ No user found in database for userId:', userId);
      return null;
    }

    console.log('[Auth] ✅ User found:', userData.full_name || userData.email);

    // Get profile from profiles table
    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle(); // Use maybeSingle() instead of single()

    if (profileError) {
      console.error('[Auth] ⚠️ Error fetching profile (non-critical):', profileError);
    } else if (profileData) {
      console.log('[Auth] ✅ Profile found:', profileData.prn || 'No PRN');
    } else {
      console.warn('[Auth] ⚠️ No profile found for user (will use defaults)');
    }

    // Combine user and profile data
    const combinedProfile = {
      ...userData,
      profile_id: profileData?.profile_id,
      prn: profileData?.prn,
      age: profileData?.age,
      language: profileData?.language || userData.default_language,
      bio: profileData?.bio,
    };
    
    console.log('[Auth] 📦 Combined profile ready:', {
      user_id: combinedProfile.user_id,
      name: combinedProfile.full_name,
      profile_id: combinedProfile.profile_id,
      prn: combinedProfile.prn
    });
    
    return combinedProfile;
  } catch (error) {
    console.error('[Auth] ❌ Error in getUserProfile:', error);
    return null;
  }
}

/**
 * Get current session
 */
export async function getCurrentSession() {
  console.log('[Auth] 🔍 Checking for existing session...');
  
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error('[Auth] ❌ Session check error:', error);
      throw error;
    }
    
    if (session) {
      console.log('[Auth] ✅ Session found for user:', session.user.email || session.user.phone);
      const profile = await getUserProfile(session.user.id);
      
      if (profile) {
        console.log('[Auth] ✅ Session and profile ready');
      } else {
        console.warn('[Auth] ⚠️ Session exists but no profile found');
      }
      
      return { session, profile };
    }
    
    console.log('[Auth] ℹ️ No active session found');
    return { session: null, profile: null };
  } catch (error) {
    console.error('[Auth] ❌ Error getting session:', error);
    return { session: null, profile: null };
  }
}

/**
 * Logout
 */
export async function logout() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
}

/**
 * Get user stats (XP, streak, badges)
 */
export async function getUserStats(profileId: string) {
  console.log('[Auth] 📊 Fetching user stats for profile:', profileId);
  
  try {
    // Get total XP
    const { data: xpData, error: xpError } = await supabase
      .from('xp_transactions')
      .select('amount')
      .eq('profile_id', profileId);
    
    if (xpError) {
      console.warn('[Auth] ⚠️ Error fetching XP:', xpError);
    }
    
    const totalXP = xpData?.reduce((sum, t) => sum + t.amount, 0) || 0;

    // Get current streak - use maybeSingle() to handle 0 or 1 rows
    const { data: streakData, error: streakError } = await supabase
      .from('streaks')
      .select('current_streak_days, longest_streak_days')
      .eq('profile_id', profileId)
      .maybeSingle();

    if (streakError) {
      console.warn('[Auth] ⚠️ Error fetching streak:', streakError);
    }

    // Get badge count
    const { count: badgeCount, error: badgeError } = await supabase
      .from('badge_awards')
      .select('*', { count: 'exact', head: true })
      .eq('profile_id', profileId);

    if (badgeError) {
      console.warn('[Auth] ⚠️ Error fetching badges:', badgeError);
    }

    const stats = {
      totalXP,
      currentStreak: streakData?.current_streak_days || 0,
      longestStreak: streakData?.longest_streak_days || 0,
      badgeCount: badgeCount || 0,
    };

    console.log('[Auth] ✅ User stats fetched:', stats);
    return stats;
  } catch (error) {
    console.error('[Auth] ❌ Error fetching user stats:', error);
    return {
      totalXP: 0,
      currentStreak: 0,
      longestStreak: 0,
      badgeCount: 0,
    };
  }
}
