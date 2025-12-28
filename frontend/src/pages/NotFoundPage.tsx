import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, ArrowLeft, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <div className="h-48 w-48 rounded-full bg-gradient-to-br from-red-100 to-pink-100 dark:from-red-900/20 dark:to-pink-900/20 flex items-center justify-center">
              <AlertCircle className="h-24 w-24 text-red-500" />
            </div>
            <div className="absolute -top-2 -right-2 h-12 w-12 rounded-full bg-red-500 text-white flex items-center justify-center text-2xl font-bold">
              404
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Page Not Found</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Oops! The page you're looking for seems to have wandered off into the digital void. 
            It might have been moved, deleted, or perhaps never existed in the first place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 text-white px-6 py-3 font-medium hover:bg-blue-700 transition-colors"
            >
              <Home className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 font-medium hover:border-blue-600 hover:text-blue-600 dark:hover:border-blue-400 dark:hover:text-blue-400 transition-colors"
            >
              <Search className="h-5 w-5 mr-2" />
              Browse Articles
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 font-medium hover:border-gray-400 hover:text-gray-800 dark:hover:border-gray-600 dark:hover:text-gray-200 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Go Back
            </button>
          </div>

          <div className="max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold mb-4">While you're here, you might want to:</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/blog"
                className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="font-medium mb-1">Read our latest articles</div>
                <div className="text-sm text-gray-500">Discover fresh content</div>
              </Link>
              <Link
                to="/categories"
                className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="font-medium mb-1">Browse categories</div>
                <div className="text-sm text-gray-500">Find topics you love</div>
              </Link>
              <Link
                to="/register"
                className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="font-medium mb-1">Join our community</div>
                <div className="text-sm text-gray-500">Start writing today</div>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFoundPage;