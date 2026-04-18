import { supabase } from './client';

/**
 * Database Helper Functions for LearnGeeta
 * These functions provide a clean API for interacting with Supabase
 */

// ============================================
// 🧑‍💼 AUTH & USER MANAGEMENT
// ============================================

export const userService = {
  /**
   * Get current user profile
   */
  async getCurrentProfile() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .single();

    return { data, error };
  },

  /**
   * Update user profile
   */
  async updateProfile(profileId: string, updates: any) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('profile_id', profileId)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Get user settings
   */
  async getSettings(profileId: string) {
    const { data, error } = await supabase
      .from('settings')
      .select('*')
      .eq('profile_id', profileId)
      .single();

    return { data, error };
  },

  /**
   * Update user settings
   */
  async updateSettings(profileId: string, settings: any) {
    const { data, error } = await supabase
      .from('settings')
      .upsert({
        profile_id: profileId,
        ...settings
      })
      .select()
      .single();

    return { data, error };
  }
};

// ============================================
// 🎓 LEARNING MODULE
// ============================================

export const learningService = {
  /**
   * Get user enrollments
   */
  async getEnrollments(profileId: string) {
    const { data, error } = await supabase
      .from('enrollments')
      .select(`
        *,
        batch:class_batches(*)
      `)
      .eq('profile_id', profileId)
      .eq('status', 'active');

    return { data, error };
  },

  /**
   * Get available class batches
   */
  async getAvailableBatches() {
    const { data, error } = await supabase
      .from('class_batches')
      .select(`
        *,
        trainer:users(full_name, avatar_url)
      `)
      .eq('status', 'open')
      .order('start_time', { ascending: true });

    return { data, error };
  },

  /**
   * Enroll in a class
   */
  async enrollInBatch(profileId: string, batchId: string) {
    const { data, error } = await supabase
      .from('enrollments')
      .insert({
        profile_id: profileId,
        batch_id: batchId,
        status: 'active'
      })
      .select()
      .single();

    return { data, error };
  },

  /**
   * Get lessons for a batch
   */
  async getLessons(batchId: string) {
    const { data, error } = await supabase
      .from('lessons')
      .select(`
        *,
        media:media(*)
      `)
      .eq('batch_id', batchId)
      .order('order_index', { ascending: true });

    return { data, error };
  }
};

// ============================================
// 🧘 PRACTICE & PROGRESS
// ============================================

export const progressService = {
  /**
   * Record progress
   */
  async recordProgress(progressData: {
    profile_id: string;
    lesson_id?: string;
    type: string;
    duration_minutes?: number;
    score?: number;
  }) {
    const { data, error } = await supabase
      .from('progress')
      .insert(progressData)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Get user progress
   */
  async getUserProgress(profileId: string) {
    const { data, error } = await supabase
      .from('progress')
      .select('*')
      .eq('profile_id', profileId)
      .order('completed_at', { ascending: false });

    return { data, error };
  },

  /**
   * Update streak
   */
  async updateStreak(profileId: string) {
    const today = new Date().toISOString().split('T')[0];
    
    // Get existing streak
    const { data: existingStreak } = await supabase
      .from('streaks')
      .select('*')
      .eq('profile_id', profileId)
      .single();

    if (!existingStreak) {
      // Create new streak
      return await supabase
        .from('streaks')
        .insert({
          profile_id: profileId,
          start_date: today,
          current_streak_days: 1,
          longest_streak_days: 1,
          last_activity_date: today
        })
        .select()
        .single();
    }

    // Update existing streak
    const lastActivity = new Date(existingStreak.last_activity_date);
    const todayDate = new Date(today);
    const daysDiff = Math.floor((todayDate.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));

    let newStreakDays = existingStreak.current_streak_days;
    
    if (daysDiff === 0) {
      // Same day, no change
      return { data: existingStreak, error: null };
    } else if (daysDiff === 1) {
      // Consecutive day, increment
      newStreakDays = existingStreak.current_streak_days + 1;
    } else {
      // Streak broken, reset
      newStreakDays = 1;
    }

    const { data, error } = await supabase
      .from('streaks')
      .update({
        current_streak_days: newStreakDays,
        longest_streak_days: Math.max(newStreakDays, existingStreak.longest_streak_days),
        last_activity_date: today
      })
      .eq('profile_id', profileId)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Get user streak
   */
  async getStreak(profileId: string) {
    const { data, error } = await supabase
      .from('streaks')
      .select('*')
      .eq('profile_id', profileId)
      .single();

    return { data, error };
  }
};

// ============================================
// 🕉️ GAMIFICATION
// ============================================

export const gamificationService = {
  /**
   * Add XP to user
   */
  async addXP(profileId: string, amount: number, reason: string, referenceId?: string) {
    const { data, error } = await supabase
      .from('xp_transactions')
      .insert({
        profile_id: profileId,
        amount,
        reason,
        reference_id: referenceId
      })
      .select()
      .single();

    // Update leaderboard
    if (data) {
      await gamificationService.updateLeaderboard(profileId);
    }

    return { data, error };
  },

  /**
   * Get user XP total
   */
  async getUserXP(profileId: string) {
    const { data, error } = await supabase
      .from('xp_transactions')
      .select('amount')
      .eq('profile_id', profileId);

    if (error) return { total: 0, error };

    const total = data?.reduce((sum, tx) => sum + tx.amount, 0) || 0;
    return { total, error: null };
  },

  /**
   * Update leaderboard
   */
  async updateLeaderboard(profileId: string) {
    const { total } = await gamificationService.getUserXP(profileId);

    const { data, error } = await supabase
      .from('leaderboard_entries')
      .upsert({
        profile_id: profileId,
        xp_total: total,
        scope: 'global',
        calculated_at: new Date().toISOString()
      })
      .select()
      .single();

    return { data, error };
  },

  /**
   * Get leaderboard
   */
  async getLeaderboard(scope: string = 'global', limit: number = 100) {
    const { data, error } = await supabase
      .from('leaderboard_entries')
      .select(`
        *,
        profile:profiles(user_id, prn),
        user:profiles(user:users(full_name, avatar_url))
      `)
      .eq('scope', scope)
      .order('xp_total', { ascending: false })
      .limit(limit);

    return { data, error };
  },

  /**
   * Get user badges
   */
  async getUserBadges(profileId: string) {
    const { data, error } = await supabase
      .from('badge_awards')
      .select(`
        *,
        badge:badges(*)
      `)
      .eq('profile_id', profileId)
      .order('awarded_at', { ascending: false });

    return { data, error };
  },

  /**
   * Award badge
   */
  async awardBadge(profileId: string, badgeId: string) {
    const { data, error } = await supabase
      .from('badge_awards')
      .insert({
        profile_id: profileId,
        badge_id: badgeId
      })
      .select()
      .single();

    return { data, error };
  }
};

// ============================================
// 🎧 ROOMS & COMMUNITY
// ============================================

export const communityService = {
  /**
   * Get active rooms
   */
  async getActiveRooms() {
    const { data, error } = await supabase
      .from('rooms')
      .select(`
        *,
        host:users(full_name, avatar_url)
      `)
      .eq('is_live', true)
      .order('start_time', { ascending: false });

    return { data, error };
  },

  /**
   * Get room messages with realtime subscription
   */
  async subscribeToRoomMessages(roomId: string, callback: (message: any) => void) {
    const channel = supabase
      .channel(`room:${roomId}`)
      .on('postgres_changes', 
        { 
          event: 'INSERT', 
          schema: 'public', 
          table: 'messages',
          filter: `room_id=eq.${roomId}`
        }, 
        (payload) => {
          callback(payload.new);
        }
      )
      .subscribe();

    return channel;
  },

  /**
   * Send message to room
   */
  async sendMessage(roomId: string, profileId: string, content: string, type: string = 'text') {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        room_id: roomId,
        sender_profile_id: profileId,
        content,
        type
      })
      .select()
      .single();

    return { data, error };
  },

  /**
   * Get room messages
   */
  async getRoomMessages(roomId: string, limit: number = 50) {
    const { data, error } = await supabase
      .from('messages')
      .select(`
        *,
        sender:profiles(user:users(full_name, avatar_url))
      `)
      .eq('room_id', roomId)
      .eq('is_deleted', false)
      .order('sent_at', { ascending: false })
      .limit(limit);

    return { data, error };
  }
};

// ============================================
// 🔔 NOTIFICATIONS
// ============================================

export const notificationService = {
  /**
   * Get user notifications
   */
  async getNotifications(profileId: string) {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('profile_id', profileId)
      .order('sent_at', { ascending: false })
      .limit(50);

    return { data, error };
  },

  /**
   * Mark notification as read
   */
  async markAsRead(notificationId: string) {
    const { data, error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('notification_id', notificationId)
      .select()
      .single();

    return { data, error };
  },

  /**
   * Mark all as read
   */
  async markAllAsRead(profileId: string) {
    const { data, error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('profile_id', profileId)
      .eq('is_read', false);

    return { data, error };
  },

  /**
   * Subscribe to notifications
   */
  subscribeToNotifications(profileId: string, callback: (notification: any) => void) {
    const channel = supabase
      .channel(`notifications:${profileId}`)
      .on('postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `profile_id=eq.${profileId}`
        },
        (payload) => {
          callback(payload.new);
        }
      )
      .subscribe();

    return channel;
  }
};

// ============================================
// 🎯 LIBRARY & PLAYLISTS
// ============================================

export const libraryService = {
  /**
   * Get user playlists
   */
  async getPlaylists(profileId: string) {
    const { data, error } = await supabase
      .from('playlists')
      .select('*')
      .eq('profile_id', profileId)
      .order('created_at', { ascending: false });

    return { data, error };
  },

  /**
   * Create playlist
   */
  async createPlaylist(profileId: string, name: string, description?: string) {
    const { data, error } = await supabase
      .from('playlists')
      .insert({
        profile_id: profileId,
        name,
        description
      })
      .select()
      .single();

    return { data, error };
  },

  /**
   * Add media to playlist
   */
  async addToPlaylist(playlistId: string, mediaId: string, position?: number) {
    const { data, error } = await supabase
      .from('playlist_items')
      .insert({
        playlist_id: playlistId,
        media_id: mediaId,
        position: position || 0
      })
      .select()
      .single();

    return { data, error };
  }
};

// ============================================
// 🛒 STORE
// ============================================

export const storeService = {
  /**
   * Get products
   */
  async getProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .gt('stock', 0)
      .order('created_at', { ascending: false });

    return { data, error };
  },

  /**
   * Create order
   */
  async createOrder(profileId: string, items: Array<{ product_id: string; quantity: number }>) {
    // Get product prices
    const productIds = items.map(i => i.product_id);
    const { data: products } = await supabase
      .from('products')
      .select('*')
      .in('product_id', productIds);

    if (!products) return { data: null, error: new Error('Products not found') };

    // Calculate total
    const total = items.reduce((sum, item) => {
      const product = products.find(p => p.product_id === item.product_id);
      return sum + (product?.price || 0) * item.quantity;
    }, 0);

    // Create order
    const { data: order, error } = await supabase
      .from('orders')
      .insert({
        profile_id: profileId,
        total_amount: total,
        status: 'pending'
      })
      .select()
      .single();

    if (error || !order) return { data: null, error };

    // Create order items
    const orderItems = items.map(item => {
      const product = products.find(p => p.product_id === item.product_id);
      return {
        order_id: order.order_id,
        product_id: item.product_id,
        quantity: item.quantity,
        unit_price: product?.price || 0,
        subtotal: (product?.price || 0) * item.quantity
      };
    });

    await supabase.from('order_items').insert(orderItems);

    return { data: order, error: null };
  }
};
