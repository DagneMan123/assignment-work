import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, Eye, MessageCircle, Heart, Share2, Bookmark, ChevronLeft, Tag, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatDate, formatReadTime } from '../lib/utils';
import { Post } from '../types';

const PostDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [views, setViews] = useState(0);
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState(0);

  useEffect(() => {
    const fetchPost = async () => {
      setIsLoading(true);
      try {
        // Mock data - replace with actual API call
        setTimeout(() => {
          const mockPost: Post = {
            id: 1,
            title: 'Mastering React Hooks: A Comprehensive Guide',
            slug: slug || 'mastering-react-hooks',
            excerpt: 'Learn how to effectively use React Hooks to build modern React applications with cleaner and more maintainable code.',
            content: `# Mastering React Hooks: A Comprehensive Guide

React Hooks revolutionized how we write React components. Introduced in React 16.8, hooks allow you to use state and other React features without writing a class.

## What are React Hooks?

Hooks are functions that let you "hook into" React state and lifecycle features from function components. They don't work inside classes — they let you use React without classes.

### Key Benefits:
- Simpler Code: No more "this" keyword confusion
- Reusable Logic: Extract component logic into reusable functions
- Better Organization: Related logic stays together
- Easier Testing: Functions are easier to test than classes

## Most Commonly Used Hooks

### 1. useState
The \`useState\` hook is the most basic hook that allows you to add state to functional components.

\`\`\`javascript
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}


### 2. useEffect
The \`useEffect\` hook lets you perform side effects in function components.

\`\`\`javascript
import React, { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      const response = await fetch(\`/api/users/\${userId}\`);
      const data = await response.json();
      setUser(data);
      setLoading(false);
    }

    fetchUser();
    
    // Cleanup function
    return () => {
      // Cancel any pending requests
    };
  }, [userId]); // Only re-run if userId changes

  if (loading) return <div>Loading...</div>;
  return <div>{user.name}</div>;
}
\`\`\`

## Best Practices

1. **Only Call Hooks at the Top Level**
   Don't call hooks inside loops, conditions, or nested functions.

2. Only Call Hooks from React Functions
   Call hooks from React function components or custom hooks.

3. Create Custom Hooks for Reusable Logic
   Extract component logic into reusable custom hooks.

## Conclusion

React Hooks have fundamentally changed how we write React applications. By embracing hooks, you can write cleaner, more maintainable code that's easier to test and reuse.

Start using hooks in your next project and experience the benefits firsthand!`,
            featuredImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            author: {
              id: 1,
              username: 'johndoe',
              email: 'john@example.com',
              firstName: 'John',
              lastName: 'Doe',
              avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
              role: 'author',
              createdAt: '2023-01-15',
              updatedAt: '2023-12-01'
            },
            category: {
              id: 1,
              name: 'React',
              slug: 'react',
              description: 'Everything about React.js',
              color: '#61DAFB'
            },
            tags: [
              { id: 1, name: 'React', slug: 'react' },
              { id: 2, name: 'JavaScript', slug: 'javascript' },
              { id: 3, name: 'Frontend', slug: 'frontend' },
              { id: 4, name: 'Web Development', slug: 'web-development' }
            ],
            views: 12458,
            likes: 423,
            commentsCount: 89,
            readTime: 8,
            isPublished: true,
            createdAt: '2023-11-15T10:30:00Z',
            updatedAt: '2023-11-20T14:45:00Z'
          };
          setPost(mockPost);
          setViews(mockPost.views);
          setLikes(mockPost.likes);
          setComments(mockPost.commentsCount);
          setIsLoading(false);
        }, 1000);
      } catch (error) {
        toast.error('Failed to load post');
        setIsLoading(false);
      }
    };

    if (slug) {
      fetchPost();
    }
  }, [slug, toast]);

  const handleLike = () => {
    if (!user) {
      toast.error('Please login to like posts');
      navigate('/login');
      return;
    }
    
    const newLiked = !isLiked;
    setIsLiked(newLiked);
    setLikes(prev => newLiked ? prev + 1 : prev - 1);
    toast.success(newLiked ? 'Post liked!' : 'Like removed');
  };

  const handleBookmark = () => {
    if (!user) {
      toast.error('Please login to bookmark posts');
      navigate('/login');
      return;
    }
    
    const newBookmarked = !isBookmarked;
    setIsBookmarked(newBookmarked);
    toast.success(newBookmarked ? 'Post bookmarked!' : 'Bookmark removed');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post?.title,
          text: post?.excerpt,
          url: window.location.href,
        });
        toast.success('Post shared successfully!');
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      // Implement delete logic
      toast.success('Post deleted successfully');
      navigate('/blog');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen py-20">
        <div className="container">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen py-20">
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">Post not found</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            The post you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/blog" className="btn-primary">
            Browse All Posts
          </Link>
        </div>
      </div>
    );
  }

  const isAuthor = user?.id === post.author.id || user?.role === 'admin';

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        {/* Back button */}
        <Link
          to="/blog"
          className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 mb-8 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Blog
        </Link>

        {/* Post Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          {/* Category */}
          <div className="flex items-center justify-between mb-6">
            <Link
              to={`/category/${post.category.slug}`}
              className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
              style={{ backgroundColor: post.category.color + '20' }}
            >
              {post.category.name}
            </Link>
            
            {/* Actions */}
            <div className="flex items-center gap-3">
              {isAuthor && (
                <>
                  <Link
                    to={`/edit-post/${post.slug}`}
                    className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    title="Edit post"
                  >
                    <Edit className="h-5 w-5" />
                  </Link>
                  <button
                    onClick={handleDelete}
                    className="p-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    title="Delete post"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              {/* Author */}
              <Link
                to={`/author/${post.author.username}`}
                className="flex items-center gap-3 group"
              >
                <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-blue-200 dark:border-blue-800">
                  <img
                    src={post.author.avatar}
                    alt={post.author.username}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {post.author.firstName} {post.author.lastName}
                  </p>
                  <p className="text-sm text-gray-500">Author</p>
                </div>
              </Link>

              {/* Date & Read Time */}
              <div className="hidden md:block">
                <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(post.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{formatReadTime(post.readTime)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Eye className="h-5 w-5" />
                <span className="font-medium">{views.toLocaleString()}</span>
              </div>
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 ${isLiked ? 'text-red-600' : 'text-gray-600 dark:text-gray-400 hover:text-red-600'}`}
              >
                <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
                <span className="font-medium">{likes}</span>
              </button>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <MessageCircle className="h-5 w-5" />
                <span className="font-medium">{comments}</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          {post.featuredImage && (
            <div className="relative rounded-2xl overflow-hidden mb-8">
              <img
                src={post.featuredImage}
                alt={post.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-12">
          {/* Article Content */}
          <motion.article
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            {/* Quick Actions */}
            <div className="sticky top-24 mb-8">
              <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleLike}
                    className={`p-2 rounded-lg ${isLiked ? 'bg-red-50 dark:bg-red-900/20 text-red-600' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'}`}
                    title={isLiked ? 'Unlike' : 'Like'}
                  >
                    <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={handleBookmark}
                    className={`p-2 rounded-lg ${isBookmarked ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'}`}
                    title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
                  >
                    <Bookmark className={`h-5 w-5 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
                    title="Share"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="text-sm text-gray-500">
                  {Math.ceil(post.content.split(' ').length / 200)} min read
                </div>
              </div>
            </div>

            {/* Post Content */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <div className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {/* This is where the post content would be rendered */}
                {post.content.split('\n\n').map((paragraph, index) => {
                  if (paragraph.startsWith('# ')) {
                    return <h1 key={index} className="text-4xl font-bold mb-6">{paragraph.substring(2)}</h1>;
                  } else if (paragraph.startsWith('## ')) {
                    return <h2 key={index} className="text-3xl font-bold mb-4 mt-8">{paragraph.substring(3)}</h2>;
                  } else if (paragraph.startsWith('### ')) {
                    return <h3 key={index} className="text-2xl font-bold mb-3 mt-6">{paragraph.substring(4)}</h3>;
                  } else if (paragraph.startsWith('```')) {
                    const code = paragraph.substring(3, paragraph.length - 3);
                    return (
                      <pre key={index} className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-6">
                        <code>{code}</code>
                      </pre>
                    );
                  } else {
                    return <p key={index} className="mb-6">{paragraph}</p>;
                  }
                })}
              </div>
            </div>

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <Tag className="h-5 w-5 text-gray-400" />
                <h3 className="text-lg font-semibold">Tags</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link
                    key={tag.id}
                    to={`/tag/${tag.slug}`}
                    className="px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {tag.name}
                  </Link>
                ))}
              </div>
            </div>
          </motion.article>

          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24 space-y-8">
              {/* Author Card */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <Link
                  to={`/author/${post.author.username}`}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-blue-100 dark:border-blue-900 mb-4">
                    <img
                      src={post.author.avatar}
                      alt={post.author.username}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {post.author.firstName} {post.author.lastName}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Senior Frontend Developer
                  </p>
                  <div className="text-sm text-gray-500">
                    {post.author.role.charAt(0).toUpperCase() + post.author.role.slice(1)}
                  </div>
                </Link>
              </div>

              {/* Related Posts (Mock) */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Link
                      key={i}
                      to="/blog/react-context-api"
                      className="block group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                          <span className="text-blue-600 dark:text-blue-400 font-bold">R</span>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                            Understanding React Context API
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">4 min read</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
};

export default PostDetailPage;