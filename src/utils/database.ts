/**
 * Database Utilities with Fallbacks
 * 
 * All functions include:
 * - Comprehensive logging for debugging
 * - Fallback data when database is unavailable
 * - Error handling
 */

import { supabase } from './supabase/client';

// Logging utility
const log = {
  info: (context: string, message: string, data?: any) => {
    console.log(`[DB:${context}] ℹ️ ${message}`, data || '');
  },
  success: (context: string, message: string, data?: any) => {
    console.log(`[DB:${context}] ✅ ${message}`, data || '');
  },
  error: (context: string, message: string, error?: any) => {
    console.error(`[DB:${context}] ❌ ${message}`, error || '');
  },
  fallback: (context: string, message: string) => {
    console.warn(`[DB:${context}] 🔄 ${message} - Using fallback data`);
  }
};

// ============================================
// CLASSES & ENROLLMENTS
// ============================================

export async function getUserClasses(profileId: string) {
  const context = 'getUserClasses';
  log.info(context, `Fetching classes for profile: ${profileId}`);

  try {
    const { data, error } = await supabase
      .from('enrollments')
      .select(`
        enrollment_id,
        status,
        progress_percent,
        attendance_count,
        batch_id,
        class_batches (
          batch_id,
          level_name,
          group_name,
          language,
          start_time,
          end_time,
          capacity,
          trainer_user_id,
          users!trainer_user_id (
            full_name,
            avatar_url
          )
        )
      `)
      .eq('profile_id', profileId);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} enrollments`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Database unavailable');
    return getFallbackClasses();
  }
}

function getFallbackClasses() {
  return [
    {
      enrollment_id: 'fallback-1',
      status: 'active',
      progress_percent: 75,
      attendance_count: 12,
      batch_id: 'batch-1',
      class_batches: {
        batch_id: 'batch-1',
        level_name: 'Bhagavad Gita Chapter 2',
        group_name: 'Morning Batch',
        language: 'english',
        start_time: '2025-01-01T06:00:00Z',
        end_time: '2025-03-31T07:30:00Z',
        capacity: 50,
        trainer_user_id: 'trainer-1',
        users: {
          full_name: 'Dr. Ashu Goyal ji',
          avatar_url: null
        }
      }
    },
    {
      enrollment_id: 'fallback-2',
      status: 'active',
      progress_percent: 45,
      attendance_count: 8,
      batch_id: 'batch-2',
      class_batches: {
        batch_id: 'batch-2',
        level_name: 'Sanskrit Fundamentals',
        group_name: 'Evening Batch',
        language: 'english',
        start_time: '2025-01-15T18:00:00Z',
        end_time: '2025-04-15T19:30:00Z',
        capacity: 30,
        trainer_user_id: 'trainer-2',
        users: {
          full_name: 'Dr. Sanjay Malpani ji',
          avatar_url: null
        }
      }
    }
  ];
}

// ============================================
// COMMUNITY & SOCIAL
// ============================================

export async function getCommunityPosts(limit: number = 10) {
  const context = 'getCommunityPosts';
  log.info(context, `Fetching ${limit} community posts`);

  try {
    const { data, error } = await supabase
      .from('community_posts')
      .select(`
        post_id,
        content,
        image_url,
        location,
        likes_count,
        comments_count,
        shares_count,
        created_at,
        profiles!inner (
          user_id,
          users!inner (
            full_name,
            avatar_url
          )
        )
      `)
      .eq('is_deleted', false)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    // Transform to match UI expectations
    const posts = (data || []).map((post: any) => {
      const timeDiff = Date.now() - new Date(post.created_at).getTime();
      const hoursAgo = Math.floor(timeDiff / (1000 * 60 * 60));
      
      return {
        id: post.post_id,
        user: post.profiles?.users?.full_name || 'User',
        avatar: post.profiles?.users?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.profiles?.users?.full_name || 'User')}&background=F57C00&color=fff`,
        time: hoursAgo < 1 ? 'Just now' : hoursAgo < 24 ? `${hoursAgo}h ago` : `${Math.floor(hoursAgo / 24)}d ago`,
        content: post.content,
        likes: post.likes_count,
        comments: post.comments_count,
        location: post.location
      };
    });

    log.success(context, `Found ${posts.length} posts`);
    return posts.length > 0 ? posts : getFallbackCommunityPosts();
  } catch (error) {
    log.fallback(context, 'Using fallback posts');
    return getFallbackCommunityPosts();
  }
}

function getFallbackCommunityPosts() {
  return [
    {
      id: 1,
      user: 'Raj Kumar',
      avatar: 'https://ui-avatars.com/api/?name=Raj+Kumar&background=F57C00&color=fff',
      time: '2h ago',
      content: 'Just completed my 30-day meditation streak! 🙏 The journey has been transformative. Grateful for this community.',
      likes: 24,
      comments: 12,
      location: 'Mumbai, India'
    },
    {
      id: 2,
      user: 'Priya Sharma',
      avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=B71C1C&color=fff',
      time: '4h ago',
      content: 'Today\'s shloka really resonated with me: "You have the right to perform your actions, but you are not entitled to the fruits of action."',
      likes: 18,
      comments: 8,
      location: 'Delhi, India'
    }
  ];
}

// ============================================
// EVENTS & CALENDAR
// ============================================

export async function getUpcomingEvents(limit: number = 10) {
  const context = 'getUpcomingEvents';
  log.info(context, `Fetching ${limit} upcoming events`);

  try {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .gte('start_datetime', new Date().toISOString())
      .order('start_datetime', { ascending: true })
      .limit(limit);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} events`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Database unavailable');
    return getFallbackEvents();
  }
}

function getFallbackEvents() {
  return [
    {
      event_id: 'event-1',
      title: 'Janmashtami Celebration',
      description: 'Join us for a special celebration of Lord Krishna\'s birthday',
      start_datetime: '2025-10-20T10:00:00Z',
      end_datetime: '2025-10-20T18:00:00Z',
      location: 'ISKCON Temple, Mumbai',
      is_online: false,
      join_url: null,
      created_at: '2025-01-01T00:00:00Z'
    },
    {
      event_id: 'event-2',
      title: 'Weekly Satsang',
      description: 'Community gathering for devotional singing and spiritual discourse',
      start_datetime: '2025-10-12T18:00:00Z',
      end_datetime: '2025-10-12T20:00:00Z',
      location: 'Online',
      is_online: true,
      join_url: 'https://zoom.us/j/example',
      created_at: '2025-01-01T00:00:00Z'
    }
  ];
}

// ============================================
// LEADERBOARD
// ============================================

export async function getLeaderboard(scope: 'global' | 'batch' | 'friends' = 'global', limit: number = 20) {
  const context = 'getLeaderboard';
  log.info(context, `Fetching ${scope} leaderboard (limit: ${limit})`);

  try {
    const { data, error } = await supabase
      .from('leaderboard_entries')
      .select(`
        leaderboard_entry_id,
        xp_total,
        rank_cache,
        scope,
        profile_id,
        profiles (
          user_id,
          users (
            full_name,
            avatar_url
          )
        )
      `)
      .eq('scope', scope)
      .order('rank_cache', { ascending: true })
      .limit(limit);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} leaderboard entries`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Database unavailable');
    return getFallbackLeaderboard();
  }
}

function getFallbackLeaderboard() {
  return [
    {
      leaderboard_entry_id: '1',
      xp_total: 3500,
      rank_cache: 1,
      scope: 'global',
      profile_id: 'profile-1',
      profiles: {
        user_id: 'user-1',
        users: {
          full_name: 'Swami Krishna Das',
          avatar_url: null
        }
      }
    },
    {
      leaderboard_entry_id: '2',
      xp_total: 2800,
      rank_cache: 2,
      scope: 'global',
      profile_id: 'profile-2',
      profiles: {
        user_id: 'user-2',
        users: {
          full_name: 'Lakshmi Krishnan',
          avatar_url: null
        }
      }
    },
    {
      leaderboard_entry_id: '3',
      xp_total: 2500,
      rank_cache: 3,
      scope: 'global',
      profile_id: 'profile-3',
      profiles: {
        user_id: 'user-3',
        users: {
          full_name: 'Meera Gupta',
          avatar_url: null
        }
      }
    }
  ];
}

// ============================================
// BADGES
// ============================================

export async function getUserBadges(profileId: string) {
  const context = 'getUserBadges';
  log.info(context, `Fetching badges for profile: ${profileId}`);

  try {
    const { data, error } = await supabase
      .from('badge_awards')
      .select(`
        badge_award_id,
        awarded_at,
        badge_id,
        badges (
          badge_id,
          name,
          description,
          icon_url
        )
      `)
      .eq('profile_id', profileId)
      .order('awarded_at', { ascending: false });

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} badges`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Database unavailable');
    return getFallbackBadges();
  }
}

export async function getAllBadges() {
  const context = 'getAllBadges';
  log.info(context, 'Fetching all available badges');

  try {
    const { data, error } = await supabase
      .from('badges')
      .select('*')
      .eq('is_active', true)
      .order('name', { ascending: true });

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} badges`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Database unavailable');
    return getFallbackAllBadges();
  }
}

function getFallbackBadges() {
  return [
    {
      badge_award_id: '1',
      awarded_at: '2025-10-01T00:00:00Z',
      badge_id: 'badge-1',
      badges: {
        badge_id: 'badge-1',
        name: 'First Steps',
        description: 'Complete your first meditation session',
        icon_url: null
      }
    }
  ];
}

function getFallbackAllBadges() {
  return [
    {
      badge_id: 'badge-1',
      name: 'First Steps',
      description: 'Complete your first meditation session',
      icon_url: null,
      criteria_json: { type: 'meditation_count', count: 1 },
      is_active: true
    },
    {
      badge_id: 'badge-2',
      name: '7-Day Warrior',
      description: 'Maintain a 7-day learning streak',
      icon_url: null,
      criteria_json: { type: 'streak', days: 7 },
      is_active: true
    },
    {
      badge_id: 'badge-3',
      name: '30-Day Champion',
      description: 'Maintain a 30-day learning streak',
      icon_url: null,
      criteria_json: { type: 'streak', days: 30 },
      is_active: true
    }
  ];
}

// ============================================
// ROOMS & AUDIO ROOMS
// ============================================

export async function getLiveRooms() {
  const context = 'getLiveRooms';
  log.info(context, 'Fetching live rooms');

  try {
    const { data, error } = await supabase
      .from('rooms')
      .select(`
        room_id,
        title,
        room_type,
        is_live,
        start_time,
        end_time,
        host_user_id,
        users!host_user_id (
          full_name,
          avatar_url
        )
      `)
      .eq('is_live', true)
      .order('start_time', { ascending: true });

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} live rooms`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Database unavailable');
    return getFallbackRooms();
  }
}

function getFallbackRooms() {
  return [
    {
      room_id: 'room-1',
      title: 'Morning Meditation',
      room_type: 'voice',
      is_live: true,
      start_time: '2025-10-09T06:00:00Z',
      end_time: '2025-10-09T07:00:00Z',
      host_user_id: 'host-1',
      users: {
        full_name: 'Dr. Ashu Goyal ji',
        avatar_url: null
      }
    }
  ];
}

// ============================================
// MESSAGES / CHAT
// ============================================

export async function getRoomMessages(roomId: string, limit: number = 50) {
  const context = 'getRoomMessages';
  log.info(context, `Fetching messages for room: ${roomId} (limit: ${limit})`);

  try {
    const { data, error } = await supabase
      .from('messages')
      .select(`
        message_id,
        content,
        type,
        attachment_url,
        sent_at,
        is_deleted,
        sender_profile_id,
        profiles (
          user_id,
          users (
            full_name,
            avatar_url
          )
        )
      `)
      .eq('room_id', roomId)
      .eq('is_deleted', false)
      .order('sent_at', { ascending: true })
      .limit(limit);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} messages`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Database unavailable');
    return getFallbackMessages();
  }
}

function getFallbackMessages() {
  return [
    {
      message_id: 'msg-1',
      content: 'Welcome to the class! 🙏',
      type: 'text',
      attachment_url: null,
      sent_at: '2025-10-09T06:00:00Z',
      is_deleted: false,
      sender_profile_id: 'profile-1',
      profiles: {
        user_id: 'user-1',
        users: {
          full_name: 'Dr. Ashu Goyal ji',
          avatar_url: null
        }
      }
    }
  ];
}

// ============================================
// ASK KRISH HISTORY
// ============================================

export async function getAskKrishHistory(profileId: string, limit: number = 20) {
  const context = 'getAskKrishHistory';
  log.info(context, `Fetching Ask Krish history for profile: ${profileId} (limit: ${limit})`);

  try {
    const { data, error } = await supabase
      .from('ask_krish_queries')
      .select('*')
      .eq('profile_id', profileId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} queries`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Database unavailable');
    return getFallbackAskKrishHistory();
  }
}

function getFallbackAskKrishHistory() {
  return [
    {
      query_id: 'query-1',
      profile_id: 'profile-1',
      query_text: 'What does dharma mean?',
      query_voice_url: null,
      response_text: 'Dharma is a fundamental concept in Hindu philosophy...',
      response_meta: {},
      created_at: '2025-10-08T10:00:00Z',
      processed_at: '2025-10-08T10:00:05Z'
    }
  ];
}

// ============================================
// XP TRANSACTIONS
// ============================================

export async function getXpTransactions(profileId: string, limit: number = 20) {
  const context = 'getXpTransactions';
  log.info(context, `Fetching XP transactions for profile: ${profileId} (limit: ${limit})`);

  try {
    const { data, error } = await supabase
      .from('xp_transactions')
      .select('*')
      .eq('profile_id', profileId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} transactions`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Database unavailable');
    return getFallbackXpTransactions();
  }
}

function getFallbackXpTransactions() {
  return [
    {
      xp_id: 'xp-1',
      profile_id: 'profile-1',
      amount: 50,
      reason: 'Completed meditation session',
      reference_id: 'meditation-1',
      created_at: '2025-10-09T06:00:00Z'
    }
  ];
}

// ============================================
// STORE ITEMS
// ============================================

export async function getStoreItems(category?: string, limit: number = 20) {
  const context = 'getStoreItems';
  log.info(context, `Fetching store items ${category ? `(category: ${category})` : ''}`);

  try {
    let query = supabase
      .from('store_items')
      .select('*')
      .eq('is_active', true)
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(limit);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} store items`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Using fallback store items');
    return getFallbackStoreItems();
  }
}

function getFallbackStoreItems() {
  return [
    {
      item_id: '1',
      name: 'Premium Meditation Cushion',
      description: 'Handcrafted meditation cushion for comfortable practice',
      price: 1999,
      currency: 'INR',
      image_url: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597',
      category: 'accessories',
      stock_quantity: 50,
      is_active: true,
      featured: true
    },
    {
      item_id: '2',
      name: 'Bhagavad Gita - Deluxe Edition',
      description: 'Beautiful hardcover edition with commentary',
      price: 799,
      currency: 'INR',
      image_url: 'https://images.unsplash.com/photo-1589998059171-988d887df646',
      category: 'books',
      stock_quantity: 100,
      is_active: true,
      featured: true
    },
    {
      item_id: '3',
      name: 'Meditation Timer',
      description: 'Digital meditation timer with gentle chimes',
      price: 499,
      currency: 'INR',
      image_url: 'https://images.unsplash.com/photo-1508138221679-760a23a2285b',
      category: 'accessories',
      stock_quantity: 30,
      is_active: true,
      featured: false
    }
  ];
}

// ============================================
// NEWS / ARTICLES
// ============================================

export async function getNewsArticles(category?: string, limit: number = 10) {
  const context = 'getNewsArticles';
  log.info(context, `Fetching articles ${category ? `(category: ${category})` : ''} (limit: ${limit})`);

  try {
    let query = supabase
      .from('articles')
      .select(`
        article_id,
        title,
        excerpt,
        content,
        category,
        image_url,
        published_at,
        view_count,
        author_user_id,
        users!author_user_id (
          full_name,
          avatar_url
        )
      `)
      .eq('is_published', true)
      .order('published_at', { ascending: false })
      .limit(limit);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} articles`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Using fallback articles');
    return getFallbackNewsArticles();
  }
}

function getFallbackNewsArticles() {
  return [
    {
      article_id: '1',
      title: 'New Meditation Course Launching Soon',
      excerpt: 'Join our comprehensive 21-day meditation journey starting next month',
      content: 'Full article content...',
      category: 'announcement',
      image_url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773',
      published_at: '2025-10-08T10:00:00Z',
      view_count: 234,
      users: {
        full_name: 'Dr. Ashu Goyal ji',
        avatar_url: null
      }
    },
    {
      article_id: '2',
      title: 'Understanding the Concept of Dharma',
      excerpt: 'A deep dive into one of Hinduism\'s most fundamental principles',
      content: 'Full article content...',
      category: 'article',
      image_url: 'https://images.unsplash.com/photo-1532012197267-da84d127e765',
      published_at: '2025-10-07T10:00:00Z',
      view_count: 567,
      users: {
        full_name: 'Dr. Sanjay Malpani ji',
        avatar_url: null
      }
    },
    {
      article_id: '3',
      title: '5 Ways to Incorporate Bhagavad Gita Wisdom',
      excerpt: 'Practical tips for daily life transformation',
      content: 'Full article content...',
      category: 'tips',
      image_url: 'https://images.unsplash.com/photo-1519834785169-98be25ec3f84',
      published_at: '2025-10-06T10:00:00Z',
      view_count: 892,
      users: {
        full_name: 'Rupal Shukla ji',
        avatar_url: null
      }
    }
  ];
}

// ============================================
// FRIENDS & SOCIAL
// ============================================

export async function getUserFriends(userId: string) {
  const context = 'getUserFriends';
  log.info(context, `Fetching friends for user: ${userId}`);

  try {
    // Note: We'll need to create a friends table for this
    // For now, return fallback
    log.fallback(context, 'Friends table not yet implemented');
    return getFallbackFriends();
  } catch (error) {
    log.error(context, 'Failed to fetch friends', error);
    return getFallbackFriends();
  }
}

function getFallbackFriends() {
  return [
    {
      id: '1',
      name: 'Priya Sharma',
      avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=E91E63&color=fff',
      level: 4,
      status: 'online',
      xp: 2000
    },
    {
      id: '2',
      name: 'Raj Patel',
      avatar: 'https://ui-avatars.com/api/?name=Raj+Patel&background=9C27B0&color=fff',
      level: 2,
      status: 'offline',
      xp: 1000
    },
    {
      id: '3',
      name: 'Meera Gupta',
      avatar: 'https://ui-avatars.com/api/?name=Meera+Gupta&background=FF9800&color=fff',
      level: 5,
      status: 'online',
      xp: 2500
    }
  ];
}

// ============================================
// ALTERNATE ACCOUNTS
// ============================================

export async function getUserAccounts(userId: string) {
  const context = 'getUserAccounts';
  log.info(context, `Fetching accounts for user: ${userId}`);

  try {
    const { data, error } = await supabase
      .from('accounts')
      .select(`
        account_id,
        account_name,
        created_at,
        owner_user_id
      `)
      .eq('owner_user_id', userId);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} accounts`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Database unavailable');
    return getFallbackAccounts();
  }
}

function getFallbackAccounts() {
  return [
    {
      account_id: 'acc-1',
      account_name: 'Family Account',
      email: 'family@example.com',
      role: 'Shared',
      avatar: 'https://ui-avatars.com/api/?name=Family&background=B71C1C&color=fff'
    },
    {
      account_id: 'acc-2',
      account_name: 'Study Group',
      email: 'study.group@example.com',
      role: 'Member',
      avatar: 'https://ui-avatars.com/api/?name=Study+Group&background=34A853&color=fff'
    }
  ];
}

// ============================================
// HERO BANNERS / FEATURED CONTENT
// ============================================

export async function getHeroBanners() {
  const context = 'getHeroBanners';
  log.info(context, 'Fetching hero banners');

  try {
    const { data, error } = await supabase
      .from('banners')
      .select('*')
      .eq('is_active', true)
      .order('priority', { ascending: false })
      .limit(5);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    // Transform to match UI expectations
    const banners = (data || []).map(banner => ({
      id: banner.banner_id,
      title: banner.title,
      subtitle: banner.subtitle,
      image: banner.image_url,
      action: banner.action_text,
      badge: banner.badge_text
    }));

    log.success(context, `Found ${banners.length} banners`);
    return banners.length > 0 ? banners : getFallbackBanners();
  } catch (error) {
    log.fallback(context, 'Using fallback banners');
    return getFallbackBanners();
  }
}

function getFallbackBanners() {
  return [
    {
      id: 1,
      title: 'Chapter 4: The Yoga of Wisdom',
      subtitle: 'Discover the path of knowledge and divine wisdom',
      image: 'https://images.unsplash.com/photo-1738854928521-b69da80f2452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLcmlzaG5hJTIwQXJqdW5hJTIwY2hhcmlvdCUyMHNwaXJpdHVhbCUyMHRlYWNoaW5nfGVufDF8fHx8MTc1OTUyNjMzNXww&ixlib=rb-4.1.0&q=80&w=1080',
      action: 'Start Learning',
      badge: 'New Chapter'
    },
    {
      id: 2,
      title: 'Daily Meditation Practice',
      subtitle: 'Join 15-minute guided meditation sessions',
      image: 'https://images.unsplash.com/photo-1737639441322-8d083c13eb6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwbmF0dXJlJTIwcGVhY2VmdWwlMjBnYXJkZW58ZW58MXx8fHwxNzU5NTI2MzM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      action: 'Meditate Now',
      badge: 'Live Now'
    }
  ];
}

// ============================================
// CALENDAR HIGHLIGHTS
// ============================================

export async function getTodaySchedule(profileId?: string) {
  const context = 'getTodaySchedule';
  log.info(context, 'Fetching today\'s schedule');

  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get events for today
    const { data: events, error: eventsError } = await supabase
      .from('events')
      .select('*')
      .gte('start_datetime', today.toISOString())
      .lt('start_datetime', tomorrow.toISOString())
      .order('start_datetime', { ascending: true });

    if (eventsError) {
      log.error(context, 'Failed to fetch events', eventsError);
      throw eventsError;
    }

    // Get rooms for today  
    const { data: rooms, error: roomsError } = await supabase
      .from('rooms')
      .select('*')
      .gte('start_time', today.toISOString())
      .lt('start_time', tomorrow.toISOString())
      .order('start_time', { ascending: true });

    if (roomsError) {
      log.error(context, 'Failed to fetch rooms', roomsError);
    }

    // Combine and format
    const schedule = [
      ...(events || []).map(e => ({
        id: e.event_id,
        time: new Date(e.start_datetime).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        title: e.title,
        type: e.is_online ? 'online' : 'event',
        participants: 0
      })),
      ...(rooms || []).map(r => ({
        id: r.room_id,
        time: new Date(r.start_time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        title: r.title,
        type: r.room_type,
        participants: 0
      }))
    ].sort((a, b) => a.time.localeCompare(b.time));

    log.success(context, `Found ${schedule.length} items for today`);
    return schedule;
  } catch (error) {
    log.fallback(context, 'Using fallback schedule');
    return getFallbackSchedule();
  }
}

function getFallbackSchedule() {
  return [
    {
      id: 1,
      time: '6:00 AM',
      title: 'Morning Meditation',
      type: 'live',
      participants: 23
    },
    {
      id: 2,
      time: '7:30 PM',
      title: 'Chapter 2 Discussion',
      type: 'class',
      participants: 45
    }
  ];
}

// ============================================
// REWARDS
// ============================================

export async function getAvailableRewards(limit: number = 20) {
  const context = 'getAvailableRewards';
  log.info(context, `Fetching available rewards (limit: ${limit})`);

  try {
    const { data, error } = await supabase
      .from('rewards_catalog')
      .select('*')
      .eq('is_active', true)
      .order('xp_cost', { ascending: true })
      .limit(limit);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} rewards`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Using fallback rewards');
    return getFallbackRewards();
  }
}

export async function getUserRedeemedRewards(profileId: string) {
  const context = 'getUserRedeemedRewards';
  log.info(context, `Fetching redeemed rewards for profile: ${profileId}`);

  try {
    const { data, error } = await supabase
      .from('user_rewards')
      .select(`
        user_reward_id,
        redeemed_at,
        status,
        reward_id,
        rewards_catalog (
          name,
          description,
          xp_cost,
          reward_type,
          icon_url
        )
      `)
      .eq('profile_id', profileId)
      .order('redeemed_at', { ascending: false });

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} redeemed rewards`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Using fallback redeemed rewards');
    return [];
  }
}

function getFallbackRewards() {
  return [
    {
      reward_id: '1',
      name: 'Custom Profile Theme',
      description: 'Unlock special profile themes',
      xp_cost: 500,
      reward_type: 'virtual',
      icon_url: null,
      is_active: true
    },
    {
      reward_id: '2',
      name: 'Free Course Access',
      description: 'Access to any premium course for 1 month',
      xp_cost: 2000,
      reward_type: 'feature',
      icon_url: null,
      is_active: true
    },
    {
      reward_id: '3',
      name: 'Meditation Cushion',
      description: 'Physical meditation cushion delivered',
      xp_cost: 5000,
      reward_type: 'physical',
      icon_url: null,
      is_active: true
    },
    {
      reward_id: '4',
      name: '10% Store Discount',
      description: 'Discount code for store purchases',
      xp_cost: 1000,
      reward_type: 'discount',
      icon_url: null,
      is_active: true
    }
  ];
}

// ============================================
// PRACTICE SESSIONS
// ============================================

export async function getPracticeSessions(profileId: string, limit: number = 10) {
  const context = 'getPracticeSessions';
  log.info(context, `Fetching practice sessions for profile: ${profileId}`);

  try {
    const { data, error } = await supabase
      .from('practice_sessions')
      .select('*')
      .eq('profile_id', profileId)
      .order('completed_at', { ascending: false })
      .limit(limit);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} practice sessions`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Using fallback practice sessions');
    return getFallbackPracticeSessions();
  }
}

function getFallbackPracticeSessions() {
  return [
    {
      session_id: '1',
      practice_type: 'meditation',
      duration_minutes: 15,
      xp_earned: 50,
      completed_at: new Date().toISOString()
    },
    {
      session_id: '2',
      practice_type: 'shloka',
      duration_minutes: 10,
      xp_earned: 30,
      completed_at: new Date(Date.now() - 86400000).toISOString()
    }
  ];
}

// ============================================
// NOTIFICATIONS
// ============================================

export async function getUserNotifications(userId: string, limit: number = 20) {
  const context = 'getUserNotifications';
  log.info(context, `Fetching notifications for user: ${userId}`);

  try {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('profile_id', userId)  // ✅ Fixed: Changed from user_id to profile_id
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} notifications`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Using fallback notifications');
    return getFallbackNotifications();
  }
}

function getFallbackNotifications() {
  return [
    {
      notification_id: '1',
      user_id: 'default',
      type: 'class',
      title: 'Chapter 2 Discussion starting in 30 minutes',
      message: 'Join the live session with Dr. Ashu Goyal ji',
      icon: 'calendar',
      action_link: '/class-chat',
      is_read: false,
      created_at: new Date(Date.now() - 1800000).toISOString() // 30 min ago
    },
    {
      notification_id: '2',
      user_id: 'default',
      type: 'achievement',
      title: 'Congratulations! You\'ve earned a new badge',
      message: '7-Day Meditation Streak badge unlocked',
      icon: 'award',
      action_link: '/badges',
      is_read: false,
      created_at: new Date(Date.now() - 3600000).toISOString() // 1h ago
    },
    {
      notification_id: '3',
      user_id: 'default',
      type: 'social',
      title: 'Priya Sharma liked your reflection',
      message: 'On today\'s shloka about karma yoga',
      icon: 'heart',
      action_link: '/social',
      is_read: false,
      created_at: new Date(Date.now() - 7200000).toISOString() // 2h ago
    },
    {
      notification_id: '4',
      user_id: 'default',
      type: 'reminder',
      title: 'Time for your evening meditation',
      message: '15-minute guided session available',
      icon: 'clock',
      action_link: '/meditation-timer',
      is_read: true,
      created_at: new Date(Date.now() - 10800000).toISOString() // 3h ago
    }
  ];
}

// ============================================
// SUGGESTED QUESTIONS (Ask Krish)
// ============================================

export async function getSuggestedQuestions(category?: string, limit: number = 10) {
  const context = 'getSuggestedQuestions';
  log.info(context, `Fetching suggested questions ${category ? `(category: ${category})` : ''}`);

  try {
    let query = supabase
      .from('suggested_questions')
      .select('*')
      .eq('is_active', true)
      .order('priority', { ascending: false })
      .limit(limit);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) {
      log.error(context, 'Database query failed', error);
      throw error;
    }

    log.success(context, `Found ${data?.length || 0} suggested questions`);
    return data || [];
  } catch (error) {
    log.fallback(context, 'Using fallback questions');
    return getFallbackSuggestedQuestions();
  }
}

function getFallbackSuggestedQuestions() {
  return [
    {
      question_id: '1',
      question_text: 'What is the meaning of dharma?',
      category: 'concepts',
      priority: 100
    },
    {
      question_id: '2',
      question_text: 'How can I start meditating?',
      category: 'practice',
      priority: 90
    },
    {
      question_id: '3',
      question_text: 'Explain the concept of karma',
      category: 'concepts',
      priority: 85
    }
  ];
}

// ============================================
// UTILITY: Check Database Availability
// ============================================

export async function checkDatabaseAvailability(): Promise<boolean> {
  const context = 'checkDatabaseAvailability';
  log.info(context, 'Checking database connection');

  try {
    const { error } = await supabase
      .from('users')
      .select('user_id')
      .limit(1);

    if (error) {
      log.error(context, 'Database connection failed', error);
      return false;
    }

    log.success(context, 'Database is available');
    return true;
  } catch (error) {
    log.error(context, 'Database connection check failed', error);
    return false;
  }
}
