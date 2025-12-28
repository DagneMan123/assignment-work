import React from 'react';
import {  Target, Globe, Award, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutPage: React.FC = () => {
  const teamMembers = [
    {
      name: 'John Doe',
      role: 'Founder & Editor',
      bio: 'Full-stack developer with 10+ years of experience',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Jane Smith',
      role: 'Content Director',
      bio: 'Former tech journalist at major publications',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Mike Johnson',
      role: 'Community Manager',
      bio: 'Helping developers grow their skills since 2018',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Quality Content',
      description: 'We ensure every article meets our high standards before publication'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Connecting developers from all around the world'
    },
    {
      icon: Award,
      title: 'Expert Insights',
      description: 'Content created and reviewed by industry professionals'
    },
    {
      icon: Heart,
      title: 'Passion-Driven',
      description: 'We write about what we love and what matters to developers'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-purple-900/20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="gradient-text">BlogSphere</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              We're a community-driven platform dedicated to sharing knowledge, 
              insights, and stories about technology and software development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  Founded in 2020, BlogSphere started as a small blog by a group of developers 
                  who wanted to share their knowledge and experiences. What began as a personal 
                  project quickly grew into a thriving community of writers and readers.
                </p>
                <p>
                  Today, we're proud to host thousands of articles written by developers from 
                  all around the world. Our mission is to create a space where anyone can learn, 
                  share, and grow together.
                </p>
                <p>
                  Whether you're a beginner just starting your coding journey or an experienced 
                  developer looking to share your expertise, BlogSphere is here for you.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                <div className="text-6xl font-bold mb-4">15K+</div>
                <div className="text-xl font-semibold mb-2">Active Community Members</div>
                <p className="text-blue-100">
                  Join thousands of developers who learn and grow together every day
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center"
              >
                <div className="h-16 w-16 mx-auto mb-4 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <value.icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The passionate people behind BlogSphere
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="h-48 w-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-100 dark:border-blue-900">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 dark:text-gray-400">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join Our Growing Community
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Whether you want to read, write, or both, there's a place for you at BlogSphere
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/register"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors"
              >
                Join Now
              </a>
              <a
                href="/blog"
                className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors"
              >
                Explore Articles
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;