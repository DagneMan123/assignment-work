import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '../../hooks/useToast';

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail('');
      toast.success('Successfully subscribed to newsletter!');
      
      // Reset after 5 seconds
      setTimeout(() => setIsSubscribed(false), 5000);
    }, 1500);
  };

  return (
    <section className="py-20">
      <div className="container">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/5 via-purple-50 to-blue-50 dark:from-primary/10 dark:via-gray-900 dark:to-gray-800 rounded-3xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Mail className="h-4 w-4 mr-2" />
                Stay Updated
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Never miss an <span className="gradient-text">update</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Subscribe to our newsletter and get the latest posts, tutorials, 
                and insights delivered directly to your inbox.
              </p>
              
              <ul className="space-y-3">
                {['Weekly curated content', 'Exclusive tutorials', 'Community updates', 'No spam, ever'].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700 dark:text-gray-300">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold mb-2">Join 15,000+ readers</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Get the best content delivered to your inbox
                </p>
                
                {isSubscribed ? (
                  <div className="text-center py-8">
                    <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                      <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">You're subscribed!</h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      Check your email for confirmation
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
                        disabled={isSubmitting}
                      />
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary py-3 text-lg font-medium"
                    >
                      {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
                    </button>
                  </form>
                )}
                
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-6 text-center">
                  By subscribing, you agree to our Privacy Policy
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;