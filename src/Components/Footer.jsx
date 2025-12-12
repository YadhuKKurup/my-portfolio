import React from 'react';
import { Heart, Code2, ArrowUp } from 'lucide-react';

const Footer = ({ isDarkMode }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white">YADHUKRISHNA A</span>
          </div>

          <div className="flex items-center gap-1.5 text-gray-400 text-sm">
            <span>© {currentYear} Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
            <span>by Yadhukrishna</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors group text-sm"
          >
            <span>Back to Top</span>
            <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-gray-700 transition-colors border border-gray-700 group-hover:border-gray-600">
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>

        <div className="text-center mt-6 pt-6 border-t border-gray-800">
          <p className="text-gray-500 text-xs">
            Built with React & Tailwind CSS • Crafted with passion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;