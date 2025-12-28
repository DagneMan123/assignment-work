import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid, List } from 'lucide-react';
import { usePosts } from '../hooks/usePosts';
import { useCategories } from '../hooks/useCategories';
import PostCard from '../components/blog/PostCard';
import CategoryFilter from '../components/blog/CategoryFilter';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Pagination from '../components/common/Pagination';


const BlogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const page = parseInt(searchParams.get('page') || '1');
  const category = searchParams.get('category') || undefined;
  const search = searchParams.get('search') || undefined;
  const sortBy = searchParams.get('sort') || 'created_at';

  const { data: postsData, isLoading } = usePosts({
    page,
    limit: 12,
    sortBy,
    category,
    search,
  });

  const { data: categories } = useCategories();

  const handlePageChange = (newPage: number) => {
    setSearchParams(prev => {
      prev.set('page', newPage.toString());
      return prev;
    });
  };

  const handleCategoryChange = (categorySlug: string | undefined) => {
    setSearchParams(prev => {
      if (categorySlug) {
        prev.set('category', categorySlug);
      } else {
        prev.delete('category');
      }
      prev.set('page', '1');
      return prev;
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen py-20">
        <div className="container">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover articles, tutorials, and insights from our community
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-outline inline-flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
            </button>
            {category && (
              <button
                onClick={() => handleCategoryChange(undefined)}
                className="text-sm px-4 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100 dark:bg-gray-800' : ''}`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-gray-100 dark:bg-gray-800' : ''}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters */}
          {showFilters && categories && (
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <CategoryFilter
                  categories={categories}
                  selectedCategory={category}
                  onCategoryChange={handleCategoryChange}
                />
              </div>
            </div>
          )}

          {/* Posts */}
          <div className={showFilters ? 'lg:col-span-3' : 'col-span-full'}>
            {postsData && postsData.data.length > 0 ? (
              <>
                <div className={`
                  ${viewMode === 'grid' 
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
                    : 'space-y-6'
                  }
                `}>
                  {postsData.data.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      viewMode={viewMode}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {postsData.meta.totalPages > 1 && (
                  <div className="mt-12">
                    <Pagination
                      currentPage={page}
                      totalPages={postsData.meta.totalPages}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <h3 className="text-2xl font-bold mb-4">No posts found</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Try adjusting your filters or search terms
                </p>
                <button
                  onClick={() => {
                    setSearchParams({});
                    setShowFilters(false);
                  }}
                  className="btn-primary"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;