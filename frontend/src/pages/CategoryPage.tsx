import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, TrendingUp,  Clock, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePosts } from '../hooks/usePosts';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatDate, formatReadTime } from '../lib/utils';
import { Category } from '../types';

const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Backend URL Configuration
  const API_URL = "http://localhost:5000";

  // Helper to ensure valid image URLs
  const getFullUrl = (path: string | undefined | null) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${API_URL}${cleanPath}`;
  };

  useEffect(() => {
    const fetchCategory = async () => {
      setIsLoading(true);
      try {
        // Replace this mock logic with actual API call if necessary
        // e.g., const res = await categoriesApi.getBySlug(slug);
        setTimeout(() => {
          const mockCategories: Record<string, Category> = {
            'react': {
              id: 1,
              name: 'React',
              slug: 'react',
              description: 'Everything about React.js - tutorials, best practices, hooks, and more.',
              color: '#61DAFB',
              postCount: 0
            },
            'javascript': {
              id: 2,
              name: 'JavaScript',
              slug: 'javascript',
              description: 'Modern JavaScript tutorials and web development best practices.',
              color: '#F7DF1E',
              postCount: 0
            },
            'typescript': {
              id: 3,
              name: 'TypeScript',
              slug: 'typescript',
              description: 'Type-safe JavaScript development patterns.',
              color: '#3178C6',
              postCount: 0
            }
          };
          
          const found = mockCategories[slug || ''];
          setCategory(found || {
            id: 0,
            name: slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : 'Category',
            slug: slug || '',
            color: '#3B82F6',
            description: 'Browsing articles in ' + slug
          });
          setIsLoading(false);
        }, 500);
      } catch (error) {
        setIsLoading(false);
      }
    };

    if (slug) fetchCategory();
  }, [slug]);

  const { data: postsData, isLoading: postsLoading } = usePosts({
    category: slug,
    limit: 12,
  });

  if (isLoading) return <div className="min-h-screen py-20"><LoadingSpinner size="lg" /></div>;

  if (!category) return null;

  const totalPosts = postsData?.meta?.total || 0;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Category Header */}
      <div className="relative py-20" style={{ backgroundColor: category.color + '15' }}>
        <div className="container mx-auto px-4">
          <Link to="/blog" className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-500 mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog
          </Link>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block px-4 py-2 rounded-full text-white text-sm font-bold mb-6" style={{ backgroundColor: category.color }}>
                CATEGORY
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 dark:text-white">{category.name}</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">{category.description}</p>
              
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5" style={{ color: category.color }} />
                  <div>
                    <div className="text-2xl font-bold dark:text-white">{totalPosts}</div>
                    <div className="text-gray-500 text-sm">Articles</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="py-20">
        <div className="container mx-auto px-4">
          {postsLoading ? (
            <LoadingSpinner />
          ) : postsData?.data && postsData.data.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {postsData.data.map((post: any) => {
                // FIXED: Using Optional Chaining to prevent 'name' of undefined crash
                const displayCategory = post.category?.name || category.name || "General";
                const postImage = getFullUrl(post.featuredImage || post.featured_image);
                const postDate = post.createdAt || post.created_at;

                return (
                  <motion.article key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="h-full">
                    <Link to={`/blog/${post.slug}`} className="flex flex-col h-full bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all">
                      <div className="h-48 overflow-hidden bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                        {postImage ? (
                          <img src={postImage} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                        ) : (
                          <User className="h-12 w-12 text-gray-300" />
                        )}
                      </div>
                      
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{displayCategory}</span>
                          <span className="text-xs text-gray-500">{formatDate(postDate)}</span>
                        </div>
                        <h3 className="text-xl font-bold mb-3 dark:text-white hover:text-blue-600 transition-colors line-clamp-2">{post.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-6 flex-1">{post.excerpt}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500 pt-4 border-t dark:border-gray-700">
                           <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {formatReadTime(post.readTime || 5)}</span>
                           <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3" /> {post.views || 0} views</span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-3xl border-2 border-dashed dark:border-gray-700">
              <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold dark:text-white">No articles found</h3>
              <p className="text-gray-500 mt-2">Check back later for fresh content.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;