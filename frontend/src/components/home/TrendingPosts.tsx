import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Eye, Clock, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Post } from '../../types';
// *** getImageUrl ከ utils መጠራቱን እርግጠኛ ሁን ***
import { formatDate, formatReadTime, getImageUrl } from '../../lib/utils';

interface TrendingPostsProps {
  posts: Post[];
}

const TrendingPosts: React.FC<TrendingPostsProps> = ({ posts }) => {
  // ፖስቶች ገና ካልመጡ ወይም አሬይ ካልሆኑ ምንም እንዳያሳይ ጥንቃቄ
  if (!posts || !Array.isArray(posts) || posts.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
              < Flame className="h-4 w-4 mr-2" />
              Hot This Week
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="gradient-text">Trending</span> Articles
            </h2>
          </div>
          <Link
            to="/blog?sort=views&order=desc"
            className="btn-outline hidden sm:inline-flex"
          >
            View All Trending
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {posts.map((post: any, index: number) => (
            <motion.article
              key={post.id || index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <Link
                to={`/blog/${post.slug}`}
                className="flex flex-col sm:flex-row gap-6 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300"
              >
                {/* *** Image Section Fixed: getImageUrl ተጨምሯል *** */}
                <div className="sm:w-48 h-48 sm:h-auto rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-700">
                  {post.featured_image || post.featuredImage ? (
                    <img
                      src={getImageUrl(post.featured_image || post.featuredImage)}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                         (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x250?text=No+Image';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                      No Image
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                      {post.category?.name || post.category_name || "General"}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDate(post.created_at || post.createdAt)}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>{(post.views || 0).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{post.comments_count || post.commentsCount || 0}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{formatReadTime(post.read_time || post.readTime || 5)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      {/* *** Author Avatar ምስል እንዲታይ getImageUrl ተጨምሯል *** */}
                      <img
                        src={getImageUrl(post.author?.avatar || post.author_avatar)}
                        alt="author"
                        className="h-8 w-8 rounded-full border border-gray-200 object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${post.author?.firstName || 'A'}&background=random`;
                        }}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
        
        <div className="text-center mt-12 sm:hidden">
          <Link
            to="/blog?sort=views&order=desc"
            className="btn-outline"
          >
            View All Trending
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TrendingPosts;