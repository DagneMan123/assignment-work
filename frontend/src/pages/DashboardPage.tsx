import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Eye, 
  Heart, 
  MessageCircle, 
  TrendingUp, 
  Calendar,
  FileText,
  Users,
  BarChart,
  Edit,
  Trash2,
  MoreVertical,
  Plus
} from 'lucide-react';

import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { usePosts } from '../hooks/usePosts';
import LoadingSpinner from '../components/common/LoadingSpinner';
// *** getImageUrl እና formatDate በትክክል መምጣታቸውን አረጋግጥ ***
import { formatDate, getImageUrl } from '../lib/utils';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [isMenuOpen, setIsMenuOpen] = useState<string | null>(null);

  const { data: postsData, isLoading } = usePosts({
    limit: 10,
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please login to access dashboard</h2>
          <Link to="/login" className="btn-primary">
            Login
          </Link>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Total Posts', value: '24', icon: BookOpen, change: '+12%', color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' },
    { label: 'Total Views', value: '12.5K', icon: Eye, change: '+24%', color: 'text-green-600 bg-green-100 dark:bg-green-900/30' },
    { label: 'Total Likes', value: '856', icon: Heart, change: '+8%', color: 'text-red-600 bg-red-100 dark:bg-red-900/30' },
    { label: 'Total Comments', value: '142', icon: MessageCircle, change: '+15%', color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30' },
  ];

  const recentActivities = [
    { action: 'Published new article', title: 'Mastering React Hooks', time: '2 hours ago' },
    { action: 'Received 42 likes on', title: 'TypeScript Best Practices', time: '1 day ago' },
    { action: 'Article featured in', title: 'Weekly Digest', time: '3 days ago' },
    { action: 'New comment on', title: 'State Management Guide', time: '1 week ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Dashboard</h1>
              <p className="text-blue-100">
                Welcome back, {user.firstName}! Here's what's happening with your content.
              </p>
            </div>
            
            <Link
              to="/create-post"
              className="inline-flex items-center justify-center bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              <Plus className="h-5 w-5 mr-2" />
              New Post
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="container -mt-6">
        <div className="flex space-x-1 bg-white dark:bg-gray-800 rounded-xl p-1 shadow-lg">
          {['overview', 'posts', 'analytics', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="container py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`h-12 w-12 rounded-lg ${stat.color.split(' ')[1]} flex items-center justify-center`}>
                  <stat.icon className={`h-6 w-6 ${stat.color.split(' ')[0]}`} />
                </div>
                <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                  stat.change.startsWith('+') 
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                }`}>
                  {stat.change}
                </span>
              </div>
              
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Posts */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Recent Posts
                </h2>
              </div>
              
              <div className="p-6">
                {isLoading ? (
                  <LoadingSpinner />
                ) : postsData && (Array.isArray(postsData) ? postsData : (postsData as any).data)?.length > 0 ? (
                  <div className="space-y-4">
                    {(Array.isArray(postsData) ? postsData : (postsData as any).data).slice(0, 5).map((post: any) => (
                      <div
                        key={post.id}
                        className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
                      >
                        <div className="flex items-center gap-4">
                          {/* *** እዚህ ጋር getImageUrl ተጨምሯል *** */}
                          <div className="h-12 w-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-700">
                            <img
                              src={getImageUrl(post.featured_image || post.featuredImage)}
                              alt={post.title}
                              className="h-full w-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150?text=Blog';
                              }}
                            />
                          </div>
                          
                          <div className="min-w-0">
                            <h3 className="font-medium truncate group-hover:text-blue-600 dark:group-hover:text-blue-400">
                              {post.title}
                            </h3>
                            <div className="flex items-center gap-3 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {formatDate(post.createdAt)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye className="h-3 w-3" />
                                {(post.views || 0).toLocaleString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Heart className="h-3 w-3" />
                                {post.likes || 0}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/edit-post/${post.slug}`}
                            className="p-1.5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                          <button
                            className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No posts yet</h3>
                    <p className="text-gray-500 mb-6">Start by creating your first article</p>
                    <Link to="/create-post" className="btn-primary">
                      Create First Post
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Performance Chart Placeholder */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Performance
                </h2>
              </div>
              <div className="p-6">
                <div className="h-64 flex items-center justify-center">
                  <div className="text-center">
                    <BarChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Performance data will appear here</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Recent Activity
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="h-2 w-2 rounded-full bg-blue-500 mt-2" />
                        {index < recentActivities.length - 1 && (
                          <div className="h-8 w-0.5 bg-gray-200 dark:bg-gray-700 mt-2" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">
                          <span className="font-medium">{activity.action}</span>{' '}
                          <span className="text-blue-600 dark:text-blue-400">"{activity.title}"</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
              <div className="flex items-center gap-4 mb-6">
                {/* *** እዚህ ጋርም getImageUrl ለ Avatar ተጨምሯል *** */}
                <div className="h-16 w-16 rounded-full border-2 border-white/30 overflow-hidden bg-white/20">
                  <img
                    src={getImageUrl(user.avatar)}
                    alt={user.username}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                       (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=fff&color=3B82F6`;
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{user.firstName} {user.lastName}</h3>
                  <p className="text-blue-100">@{user.username}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-blue-100">Member Since</span>
                  <span className="font-medium">{new Date(user.createdAt).getFullYear()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-100">Role</span>
                  <span className="font-medium capitalize">{user.role}</span>
                </div>
              </div>
              
              <Link
                to="/profile"
                className="mt-6 inline-flex items-center justify-center w-full bg-white text-blue-600 py-2.5 rounded-lg font-medium hover:bg-blue-50 transition-colors"
              >
                Edit Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;