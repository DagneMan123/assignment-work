import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedPosts from '../components/home/FeaturedPosts';
import CategoryGrid from '../components/home/CategoryGrid';
import TrendingPosts from '../components/home/TrendingPosts';
import NewsletterSection from '../components/home/NewsletterSection';
import StatsSection from '../components/home/StatsSection';
import LatestPosts from '../components/home/LatestPosts';
import { useCategories } from '../hooks/useCategories';
import { usePosts } from '../hooks/usePosts';
import { BookOpen, Users, Clock, BarChart } from 'lucide-react';

const HomePage: React.FC = () => {
  const { data: categories = [] } = useCategories({ limit: 6 });
  
  const { data: trendingRes } = usePosts({
    sortBy: 'views',
    sortOrder: 'DESC',
    limit: 4
  });

  const { data: latestRes } = usePosts({
    sortBy: 'created_at',
    sortOrder: 'DESC',
    limit: 6
  });

  // ዳታውን በትክክል ማውጣት (Array መሆኑን ማረጋገጥ)
  const trendingPosts = Array.isArray(trendingRes) ? trendingRes : (trendingRes as any)?.data || [];
  const latestPosts = Array.isArray(latestRes) ? latestRes : (latestRes as any)?.data || [];

  const stats = [
    { label: 'Total Posts', value: '1,234', icon: BookOpen, change: '+12%' },
    { label: 'Monthly Readers', value: '45.2K', icon: Users, change: '+8%' },
    { label: 'Avg. Reading Time', value: '5 min', icon: Clock, change: '+2%' },
    { label: 'Engagement Rate', value: '68%', icon: BarChart, change: '+15%' },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Featured ፖስቶች ምስል እንዲያሳዩ የኮምፖነንቱን ፋይል ማስተካከል ይኖርብሃል */}
      <FeaturedPosts />

      {categories && categories.length > 0 && <CategoryGrid categories={categories} />}

      {/* Trending ፖስቶች ምስል እንዲያሳዩ */}
      {trendingPosts.length > 0 && <TrendingPosts posts={trendingPosts} />}

      <StatsSection stats={stats} />

      {/* Latest ፖስቶች ምስል እንዲያሳዩ */}
      {latestPosts.length > 0 && <LatestPosts posts={latestPosts} />}

      <NewsletterSection />
    </div>
  );
};

export default HomePage;