import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Hash, ArrowLeft, BookOpen,  Clock, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePosts } from '../hooks/usePosts';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatDate, formatReadTime } from '../lib/utils';
import { Tag as TagType } from '../types';

const TagPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [tag, setTag] = useState<TagType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const { data: postsData, isLoading: postsLoading } = usePosts({
    tag: slug,
    limit: 12,
    sortBy: 'created_at',
    sortOrder: 'DESC',
  });

  // ባክ-ኤንድ መረጃውን በ .data ውስጥ ቢልከውም ባይልከውም በትክክል ዝርዝሩን ማግኘት
  const posts = Array.isArray(postsData) 
    ? postsData 
    : (postsData as any)?.data || [];

  useEffect(() => {
    const fetchTag = async () => {
      setIsLoading(true);
      try {
        // Mock data - replace with actual API call later
        setTimeout(() => {
          const mockTags: Record<string, TagType> = {
            'react': { id: 1, name: 'React', slug: 'react' },
            'javascript': { id: 2, name: 'JavaScript', slug: 'javascript' },
            'typescript': { id: 3, name: 'TypeScript', slug: 'typescript' },
            'web-development': { id: 4, name: 'Web Development', slug: 'web-development' },
            'frontend': { id: 5, name: 'Frontend', slug: 'frontend' },
            'backend': { id: 6, name: 'Backend', slug: 'backend' },
            'design': { id: 7, name: 'Design', slug: 'design' },
            'devops': { id: 8, name: 'DevOps', slug: 'devops' }
          };
          
          setTag(mockTags[slug || ''] || { id: 0, name: slug || '', slug: slug || '' });
          setIsLoading(false);
        }, 500);
      } catch (error) {
        setIsLoading(false);
      }
    };

    if (slug) fetchTag();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen py-20 flex justify-center items-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const totalPosts = (postsData as any)?.meta?.total || posts.length || 0;
  const color = getColorForTag(tag?.name || slug || "");

  return (
    <div className="min-h-screen">
      {/* Tag Header */}
      <div className="relative py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container">
          <Link
            to="/blog"
            className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>

          <div className="text-center max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 mb-6 text-white">
                <Hash className="h-8 w-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                #{tag?.name || slug}
              </h1>
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5" style={{ color }} />
                  <div>
                    <div className="text-2xl font-bold">{totalPosts}</div>
                    <div className="text-gray-600 dark:text-gray-400">Articles</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-2">
              Articles tagged <span style={{ color }}>#{tag?.name || slug}</span>
            </h2>
          </div>

          {postsLoading ? (
            <div className="flex justify-center py-12"><LoadingSpinner /></div>
          ) : posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post: any, index: number) => (
                <motion.article
                  key={post.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="block h-full bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                      {(post.featuredImage || post.featured_image) && (
                        <img
                          src={post.featuredImage || post.featured_image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      )}
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        {/* FIXED: Added ?. to prevent name of undefined */}
                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                          {post.category?.name || "General"}
                        </span>
                        <span className="text-sm text-gray-500">
                          {formatDate(post.createdAt || post.created_at)}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-gray-400" />
                          {/* FIXED: Added ?. for author safety */}
                          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                            {post.author?.firstName || post.author_first_name || 'Admin'}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Clock className="h-4 w-4" />
                          <span>{formatReadTime(post.readTime || post.read_time || 5)}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold mb-4">No articles yet</h3>
              <Link to="/blog" className="btn-primary">Browse All Posts</Link>
            </div>
          )}
        </div>
      </div>

      {/* Related Tags */}
      <div className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Related Tags</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {getRelatedTags(tag?.name || slug || "").map((relatedTag, index) => (
              <Link
                key={index}
                to={`/tag/${relatedTag.slug}`}
                className="px-6 py-3 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:text-blue-600 transition-colors"
              >
                #{relatedTag.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper functions (Safe from undefined)
function getColorForTag(tagName: string): string {
  const colors: Record<string, string> = {
    'react': '#61DAFB',
    'javascript': '#F7DF1E',
    'typescript': '#3178C6',
    'web-development': '#3776AB',
  };
  return colors[tagName.toLowerCase()] || '#3B82F6';
}

function getRelatedTags(tagName: string): TagType[] {
  const tagMap: Record<string, TagType[]> = {
    'react': [
      { id: 2, name: 'JavaScript', slug: 'javascript' },
      { id: 3, name: 'TypeScript', slug: 'typescript' },
    ],
  };
  return tagMap[tagName.toLowerCase()] || [{ id: 1, name: 'React', slug: 'react' }];
}

export default TagPage;