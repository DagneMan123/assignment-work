import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Facebook, Twitter, Instagram, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4 no-underline">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <span className="font-bold text-white">B</span>
              </div>
              <span className="text-2xl font-bold">BlogSphere</span>
            </Link>
            <p className="text-gray-400 mb-4">
              A professional blogging platform for sharing ideas, knowledge, and stories with the world.
              Join our community of writers and readers.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors no-underline">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors no-underline">
                <Twitter size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors no-underline">
                <Instagram size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors no-underline">
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors no-underline">Home</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors no-underline">Blog</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors no-underline">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors no-underline">Contact</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors no-underline">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><Link to="/category/technology" className="text-gray-400 hover:text-white transition-colors no-underline">Technology</Link></li>
              <li><Link to="/category/business" className="text-gray-400 hover:text-white transition-colors no-underline">Business</Link></li>
              <li><Link to="/category/lifestyle" className="text-gray-400 hover:text-white transition-colors no-underline">Lifestyle</Link></li>
              <li><Link to="/category/health" className="text-gray-400 hover:text-white transition-colors no-underline">Health</Link></li>
              <li><Link to="/category/education" className="text-gray-400 hover:text-white transition-colors no-underline">Education</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p className="flex items-center justify-center space-x-1">
            <span>Made with</span>
            <Heart className="text-red-500 mx-1" size={18} />
            <span>by BlogSphere Team</span>
          </p>
          <p className="mt-2">© {new Date().getFullYear()} BlogSphere. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;