import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, User, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Post } from '../../types';
// *** getImageUrl ከ utils መጠራቱን እርግጠኛ ሁን ***
import { formatDate, formatReadTime, getImageUrl } from '../../lib/utils';

interface LatestPostsProps {
  posts: Post[];
}

const LatestPosts: React.FC<LatestPostsProps> = ({ posts }) => {
  // ፖስቶች ከሌሉ ወይም አሬይ ካልሆኑ ምንም እንዳያሳይ ጥንቃቄ
  if (!posts || !Array.isArray(posts) || posts.length === 0) {
    return null;
  }

  return (
    <section className="py-20">
      <div className="container">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Latest</span> Articles
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Fresh content from our community of writers
            </p>
          </div>
          <Link
            to="/blog"
            className="btn-primary hidden sm:inline-flex items-center"
          >
            View All Posts
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: any, index: number) => (
            <motion.article
              key={post.id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="group"
            >
              <Link
                to={`/blog/${post.slug}`}
                className="block h-full bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300"
              >
                {/* *** Image Section Fixed: getImageUrl ተጨምሯል *** */}
                <div className="h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                  {(post.featuredImage || post.featured_image) ? (
                    <img
                      src={getImageUrl(post.featured_image || post.featuredImage)}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                         (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x250?text=No+Image';
                      }}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                      <ImageIcon className="h-8 w-8 opacity-20" />
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                      {post.category?.name || post.category_name || "General"}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(post.created_at || post.createdAt)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{formatReadTime(post.read_time || post.readTime || 5)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span className="font-medium">
                        {post.author?.firstName || post.author_first_name || 'Admin'}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
        
        <div className="text-center mt-12 sm:hidden">
          <Link to="/blog" className="btn-primary inline-flex items-center">
            View All Posts
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestPosts;