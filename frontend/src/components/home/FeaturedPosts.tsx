import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar, Clock, User} from 'lucide-react';
import { motion } from 'framer-motion';
import { usePosts } from '../../hooks/usePosts';
// *** getImageUrl ከ utils መጠራቱን እርግጠኛ ሁን ***
import { formatDate, formatReadTime, getImageUrl } from '../../lib/utils';

const FeaturedPosts: React.FC = () => {
  const { data: postsData, isLoading } = usePosts({
    limit: 3,
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });

  // ዳታው Array መሆኑን እናረጋግጣለን
  const posts = Array.isArray(postsData) 
    ? postsData 
    : (postsData as any)?.data || [];

  if (isLoading || posts.length === 0) {
    return null;
  }

  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
            <Star className="h-4 w-4 mr-2" />
            EDITOR'S PICK
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Featured</span> Articles
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Handpicked content from our editorial team
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post: any, index: number) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <Link
                to={`/blog/${post.slug}`}
                className="block h-full bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-xl transition-all duration-300"
              >
                {/* *** ምስሉ እንዲታይ እዚህ ጋር ተስተካክሏል *** */}
                <div className="h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <img
                    src={getImageUrl(post.featured_image || post.featuredImage)}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                       (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x250?text=Blog+Image';
                    }}
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                      {post.category?.name || post.category_name || "Uncategorized"}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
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
                        <span>{formatReadTime(post.read_time || post.readTime)}</span>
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
      </div>
    </section>
  );
};

export default FeaturedPosts;