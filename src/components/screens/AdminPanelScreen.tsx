import React, { useState } from 'react';
import { 
  Shield, Users, BookOpen, Calendar, Award, FileText, 
  Settings, BarChart3, Bell, MessageSquare, Heart, 
  TrendingUp, UserCheck, ChevronRight, Search, Plus,
  Edit, Trash2, Eye, CheckCircle, XCircle, Clock,
  Download, Filter, RefreshCw, AlertCircle, Database
} from 'lucide-react';

type AdminTab = 'overview' | 'users' | 'classes' | 'content' | 'volunteers' | 'gamification' | 'analytics' | 'settings';

interface Stat {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export function AdminPanelScreen() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data - in real app, fetch from Supabase
  const overviewStats: Stat[] = [
    { label: 'Total Users', value: '12,847', change: '+12%', trend: 'up' },
    { label: 'Active Today', value: '3,421', change: '+8%', trend: 'up' },
    { label: 'Total Classes', value: '156', change: '+4', trend: 'up' },
    { label: 'Avg Session Time', value: '24m', change: '-2%', trend: 'down' },
  ];

  const recentUsers = [
    { id: '1', name: 'Rajesh Kumar', email: 'rajesh@example.com', joined: '2 hours ago', status: 'active' },
    { id: '2', name: 'Priya Sharma', email: 'priya@example.com', joined: '5 hours ago', status: 'active' },
    { id: '3', name: 'Amit Patel', email: 'amit@example.com', joined: '1 day ago', status: 'pending' },
  ];

  const upcomingClasses = [
    { id: '1', title: 'Bhagavad Gita Chapter 2', instructor: 'Swami Ji', date: 'Today, 6:00 PM', enrolled: 45, capacity: 50 },
    { id: '2', title: 'Meditation Basics', instructor: 'Guru Meera', date: 'Tomorrow, 7:00 AM', enrolled: 30, capacity: 40 },
    { id: '3', title: 'Karma Yoga Discussion', instructor: 'Pandit Sharma', date: 'Dec 25, 5:00 PM', enrolled: 22, capacity: 30 },
  ];

  const pendingVolunteers = [
    { id: '1', name: 'Anita Desai', skills: ['Teaching', 'Hindi'], applied: '2 days ago' },
    { id: '2', name: 'Vikram Singh', skills: ['Content Writing', 'English'], applied: '3 days ago' },
    { id: '3', name: 'Sneha Reddy', skills: ['Design', 'Social Media'], applied: '1 week ago' },
  ];

  const renderOverview = () => (
    <div className="space-y-4">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {overviewStats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="text-xs text-gray-600 mb-1">{stat.label}</div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            {stat.change && (
              <div className={`text-xs mt-1 flex items-center gap-1 ${
                stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-gray-600'
              }`}>
                <TrendingUp className={`w-3 h-3 ${stat.trend === 'down' ? 'rotate-180' : ''}`} />
                {stat.change}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <button className="flex items-center gap-2 px-3 py-2 bg-[#F57C00] text-white rounded-lg text-sm font-medium">
            <Plus className="w-4 h-4" />
            New Class
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-[#B71C1C] text-white rounded-lg text-sm font-medium">
            <FileText className="w-4 h-4" />
            New Article
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
            <Bell className="w-4 h-4" />
            Send Notification
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium">
            <Award className="w-4 h-4" />
            Create Badge
          </button>
        </div>
      </div>

      {/* Recent Users */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900">Recent Users</h3>
          <button className="text-xs text-[#F57C00] font-medium">View All</button>
        </div>
        <div className="space-y-2">
          {recentUsers.map(user => (
            <div key={user.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                <div className="text-xs text-gray-500">{user.email}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">{user.joined}</div>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {user.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Classes */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900">Upcoming Classes</h3>
          <button className="text-xs text-[#F57C00] font-medium">Manage</button>
        </div>
        <div className="space-y-3">
          {upcomingClasses.map(cls => (
            <div key={cls.id} className="bg-gray-50 rounded-lg p-3">
              <div className="text-sm font-semibold text-gray-900 mb-1">{cls.title}</div>
              <div className="text-xs text-gray-600 mb-2">By {cls.instructor} • {cls.date}</div>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  {cls.enrolled}/{cls.capacity} enrolled
                </div>
                <div className="flex gap-2">
                  <button className="p-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50">
                    <Edit className="w-3 h-3 text-gray-600" />
                  </button>
                  <button className="p-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50">
                    <Eye className="w-3 h-3 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Volunteer Approvals */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900">Pending Volunteers</h3>
          <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">{pendingVolunteers.length}</span>
        </div>
        <div className="space-y-2">
          {pendingVolunteers.map(volunteer => (
            <div key={volunteer.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{volunteer.name}</div>
                <div className="flex gap-1 mt-1">
                  {volunteer.skills.map((skill, idx) => (
                    <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-1 ml-2">
                <button className="p-1.5 bg-green-100 rounded hover:bg-green-200">
                  <CheckCircle className="w-4 h-4 text-green-700" />
                </button>
                <button className="p-1.5 bg-red-100 rounded hover:bg-red-200">
                  <XCircle className="w-4 h-4 text-red-700" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg">
            <Filter className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex-1">
              <div className="font-medium text-gray-900">Rajesh Kumar</div>
              <div className="text-xs text-gray-500">rajesh@example.com • Level 12</div>
              <div className="text-xs text-gray-500 mt-1">2,340 points • 45 day streak</div>
            </div>
            <div className="flex gap-1">
              <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50">
                <Eye className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50">
                <Edit className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50">
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
          <div className="text-xl font-bold text-gray-900">12,847</div>
          <div className="text-xs text-gray-600 mt-1">Total Users</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
          <div className="text-xl font-bold text-green-600">3,421</div>
          <div className="text-xs text-gray-600 mt-1">Active</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
          <div className="text-xl font-bold text-blue-600">847</div>
          <div className="text-xs text-gray-600 mt-1">This Week</div>
        </div>
      </div>
    </div>
  );

  const renderClasses = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900">Class Management</h3>
          <button className="px-3 py-1.5 bg-[#F57C00] text-white rounded-lg text-sm font-medium flex items-center gap-1">
            <Plus className="w-4 h-4" />
            New Class
          </button>
        </div>

        <div className="flex gap-2 mb-3">
          <button className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded text-xs font-medium">
            Upcoming (12)
          </button>
          <button className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">
            Live (2)
          </button>
          <button className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">
            Completed (142)
          </button>
        </div>

        <div className="space-y-2">
          {upcomingClasses.map(cls => (
            <div key={cls.id} className="border border-gray-200 rounded-lg p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{cls.title}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {cls.date}
                  </div>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Scheduled</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-600">
                  {cls.enrolled}/{cls.capacity} participants
                </div>
                <div className="flex gap-2">
                  <button className="text-xs text-blue-600 font-medium">Edit</button>
                  <button className="text-xs text-red-600 font-medium">Cancel</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Content Management</h3>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
            <FileText className="w-5 h-5 text-[#F57C00]" />
            <div className="text-left">
              <div className="text-sm font-medium">News Articles</div>
              <div className="text-xs text-gray-500">48 published</div>
            </div>
          </button>
          <button className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
            <BookOpen className="w-5 h-5 text-[#B71C1C]" />
            <div className="text-left">
              <div className="text-sm font-medium">Shlokas</div>
              <div className="text-xs text-gray-500">701 verses</div>
            </div>
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex-1">
              <div className="font-medium text-sm text-gray-900">New Year Celebrations 2027</div>
              <div className="text-xs text-gray-500">Published 2 days ago • 234 views</div>
            </div>
            <div className="flex gap-1">
              <button className="p-1.5 bg-white border border-gray-300 rounded">
                <Edit className="w-3 h-3 text-gray-600" />
              </button>
              <button className="p-1.5 bg-white border border-gray-300 rounded">
                <Trash2 className="w-3 h-3 text-red-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderVolunteers = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Volunteer Management</h3>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-yellow-50 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-yellow-700">{pendingVolunteers.length}</div>
            <div className="text-xs text-yellow-700 mt-1">Pending</div>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-green-700">87</div>
            <div className="text-xs text-green-700 mt-1">Approved</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-blue-700">23</div>
            <div className="text-xs text-blue-700 mt-1">Active</div>
          </div>
        </div>

        <div className="space-y-2">
          {pendingVolunteers.map(volunteer => (
            <div key={volunteer.id} className="border border-gray-200 rounded-lg p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{volunteer.name}</div>
                  <div className="flex gap-1 mt-1">
                    {volunteer.skills.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Applied {volunteer.applied}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 px-3 py-1.5 bg-green-600 text-white rounded text-sm font-medium">
                  Approve
                </button>
                <button className="flex-1 px-3 py-1.5 bg-gray-200 text-gray-700 rounded text-sm font-medium">
                  Review
                </button>
                <button className="px-3 py-1.5 bg-red-100 text-red-700 rounded text-sm font-medium">
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Opportunities</h3>
        <button className="w-full px-3 py-2 bg-[#F57C00] text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" />
          Create Opportunity
        </button>
      </div>
    </div>
  );

  const renderGamification = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Badges & Rewards</h3>
        
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-purple-50 rounded-lg p-3 text-center">
            <Award className="w-6 h-6 text-purple-600 mx-auto mb-1" />
            <div className="text-lg font-bold text-purple-900">47</div>
            <div className="text-xs text-purple-700">Total Badges</div>
          </div>
          <div className="bg-yellow-50 rounded-lg p-3 text-center">
            <TrendingUp className="w-6 h-6 text-yellow-600 mx-auto mb-1" />
            <div className="text-lg font-bold text-yellow-900">3,421</div>
            <div className="text-xs text-yellow-700">Awarded Today</div>
          </div>
        </div>

        <button className="w-full px-3 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 mb-3">
          <Plus className="w-4 h-4" />
          Create New Badge
        </button>

        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <Award className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <div className="font-medium text-sm text-gray-900">First Shloka</div>
                <div className="text-xs text-gray-500">Awarded 1,234 times</div>
              </div>
            </div>
            <button className="p-1.5 bg-white border border-gray-300 rounded">
              <Edit className="w-3 h-3 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Leaderboard Settings</h3>
        <button className="w-full px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Refresh Rankings
        </button>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Analytics Overview</h3>
        
        <div className="space-y-3">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-blue-900">User Engagement</span>
              <span className="text-xs text-blue-700">+12%</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '78%' }}></div>
            </div>
          </div>

          <div className="p-3 bg-green-50 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-green-900">Class Attendance</span>
              <span className="text-xs text-green-700">+8%</span>
            </div>
            <div className="w-full bg-green-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>

          <div className="p-3 bg-orange-50 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-orange-900">Practice Activity</span>
              <span className="text-xs text-orange-700">+15%</span>
            </div>
            <div className="w-full bg-orange-200 rounded-full h-2">
              <div className="bg-orange-600 h-2 rounded-full" style={{ width: '82%' }}></div>
            </div>
          </div>
        </div>

        <button className="w-full mt-4 px-3 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Top Metrics</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Avg. Session Duration</span>
            <span className="font-semibold text-gray-900">24 min</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Daily Active Users</span>
            <span className="font-semibold text-gray-900">3,421</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Total Points Earned</span>
            <span className="font-semibold text-gray-900">2.4M</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">System Settings</h3>
        
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <Database className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium text-gray-900">Database Schema</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>

          <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium text-gray-900">Notification Templates</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>

          <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium text-gray-900">App Configuration</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>

          <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <UserCheck className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium text-gray-900">Admin Roles & Permissions</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Data Management</h3>
        <button className="w-full px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 mb-2">
          <Download className="w-4 h-4" />
          Backup Database
        </button>
        <button className="w-full px-3 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Sync Data
        </button>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-start gap-2 mb-2">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-900 mb-1">Danger Zone</h3>
            <p className="text-xs text-red-700 mb-3">
              These actions are irreversible. Please be careful.
            </p>
            <button className="px-3 py-1.5 bg-red-600 text-white rounded text-sm font-medium">
              Clear All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'classes', label: 'Classes', icon: Calendar },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'volunteers', label: 'Volunteers', icon: Heart },
    { id: 'gamification', label: 'Gamification', icon: Award },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white px-4 py-6 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-8 h-8" />
          <h1 className="text-2xl font-semibold">Admin Panel</h1>
        </div>
        <p className="text-white/80 text-sm">
          Manage all aspects of LearnGeeta application
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-[104px] z-10 overflow-x-auto">
        <div className="flex px-2 py-2 gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#F57C00] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-4">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'users' && renderUsers()}
        {activeTab === 'classes' && renderClasses()}
        {activeTab === 'content' && renderContent()}
        {activeTab === 'volunteers' && renderVolunteers()}
        {activeTab === 'gamification' && renderGamification()}
        {activeTab === 'analytics' && renderAnalytics()}
        {activeTab === 'settings' && renderSettings()}
      </div>
    </div>
  );
}
