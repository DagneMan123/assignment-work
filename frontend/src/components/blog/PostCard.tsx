import React from 'react';
import { Link } from 'react-router-dom';
import { Clock,  Eye, MessageCircle, Image as ImageIcon } from 'lucide-react';
import { Post } from '../../types';
import { formatDate, formatReadTime } from '../../lib/utils';

// 1. የባክኤንድ ሰርቨርህን አድራሻ እዚህ ጋር እናስቀምጣለን
const API_URL = "http://localhost:5000";

interface PostCardProps {
  post: Post;
  viewMode: 'grid' | 'list';
}

const PostCard: React.FC<PostCardProps> = ({ post, viewMode }) => {
  // መከላከያ - ፖስቱ ራሱ ከሌለ ምንም እንዳያሳይ
  if (!post) return null;

  // 2. ምስሉን ለማሳየት ትክክለኛውን ሙሉ አድራሻ (URL) እዚህ ጋር እንሰራለን
  const postImageRaw = post.featuredImage || (post as any).featured_image;
  
  // ምስሉ በ http ከጀመረ (ለምሳሌ Unsplash) እንዳለ ይወስደዋል፣ 
  // ካልሆነ ግን (ለምሳሌ /uploads/...) የሰርቨር አድራሻ ይጨምርበታል
  const imageUrl = postImageRaw 
    ? (postImageRaw.startsWith('http') ? postImageRaw : `${API_URL}${postImageRaw}`)
    : null;

  const categoryName = post.category?.name || "General";
  const authorFirstName = post.author?.firstName || "Admin";
  const authorAvatar = post.author?.avatar || `https://ui-avatars.com/api/?name=${authorFirstName}`;
  const publishDate = post.createdAt || (post as any).created_at;
  const viewCount = post.views || 0;

  if (viewMode === 'list') {
    return (
      <article className="group">
        <Link
          to={`/blog/${post.slug}`}
          className="flex flex-col lg:flex-row gap-6 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300"
        >
          <div className="lg:w-64 h-48 lg:h-auto rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-700">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x250?text=Image+Not+Found"; }}
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                <ImageIcon className="h-12 w-12 opacity-20" />
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                {categoryName}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {formatDate(publishDate)}
              </span>
            </div>
            
            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
              {post.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-2">
              {post.excerpt}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full overflow-hidden bg-gray-200">
                    <img src={authorAvatar} alt="author" className="h-full w-full object-cover" />
                  </div>
                  <span className="font-medium">{authorFirstName}</span>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{viewCount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{post.commentsCount || 0}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{formatReadTime(post.readTime || 5)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  // Grid view
  return (
    <article className="group">
      <Link
        to={`/blog/${post.slug}`}
        className="block h-full bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-xl transition-all duration-300"
      >
        <div className="h-48 overflow-hidden bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x250?text=Image+Not+Found"; }}
            />
          ) : (
            <div className="flex flex-col items-center text-gray-400">
               <ImageIcon className="h-10 w-10 opacity-20 mb-2" />
               <span className="text-xs">No image provided</span>
            </div>
          )}
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
              {categoryName}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {formatDate(publishDate)}
            </span>
          </div>
          
          <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 text-sm">
            {post.excerpt}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full overflow-hidden bg-gray-200 border">
                <img src={authorAvatar} alt="author" className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="text-sm font-medium">{authorFirstName}</p>
                <p className="text-[10px] text-gray-500 uppercase">Author</p>
              </div>
            </div>
            
            <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
              <Eye className="h-4 w-4" />
              <span>{viewCount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default PostCard;