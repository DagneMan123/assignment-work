import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-20 pb-32">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <TrendingUp className="h-4 w-4 mr-2" />
              Trending in Web Development
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Dive into the world of{' '}
              <span className="gradient-text">tech insights</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10">
              Discover, learn, and grow with our curated collection of articles,
              tutorials, and insights from industry experts and passionate writers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/blog"
                className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center group"
              >
                Start Reading
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/register"
                className="btn-outline text-lg px-8 py-4"
              >
                Become a Writer
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Blogging"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;