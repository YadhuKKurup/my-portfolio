import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Code2 } from 'lucide-react';

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const sections = ['home', 'about', 'skills', 'work', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 80 && rect.bottom >= 80;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'work', label: 'WORK' },
    { id: 'contact', label: 'CONTACT' }
  ];

  return (
    <>
      {mobileMenuOpen && (
        <div className={`fixed inset-0 z-40 backdrop-blur-md md:hidden animate-fadeIn ${
          isDarkMode ? 'bg-gray-950/95' : 'bg-white/95'
        }`}>
          <div className="flex flex-col items-center justify-center h-full space-y-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-xl font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-blue-600 scale-105'
                    : isDarkMode ? 'text-white hover:text-blue-400' : 'text-gray-800 hover:text-blue-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            className={`absolute top-5 right-5 p-2 ${
              isDarkMode ? 'text-white' : 'text-gray-800'
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>
      )}

      <nav className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
        scrolled 
          ? `${isDarkMode ? 'bg-gray-950/80' : 'bg-white/80'} backdrop-blur-md py-2 shadow-lg` 
          : 'bg-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          <button
            onClick={() => scrollToSection('home')}
            className="group flex items-center gap-2 text-lg font-bold tracking-tight"
          >
            <div className="relative">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white transform group-hover:rotate-12 transition-transform duration-300">
                <Code2 size={16} />
              </div>
            </div>
            <span className={isDarkMode ? "text-white" : "text-gray-900"}>YK</span>
          </button>

          <div className="flex items-center gap-4">
            <div className={`hidden md:flex items-center gap-1 rounded-full p-1 backdrop-blur-md border ${
              isDarkMode 
                ? 'bg-gray-900/50 border-gray-800' 
                : 'bg-white/50 border-gray-200'
            }`}>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow'
                      : isDarkMode 
                        ? 'text-gray-400 hover:text-white hover:bg-gray-800' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-lg border transition-all duration-300 hover:scale-105 ${
                isDarkMode 
                  ? 'bg-gray-900 border-gray-800 hover:border-gray-700' 
                  : 'bg-white border-gray-300 hover:border-gray-400'
              }`}
            >
              {isDarkMode ? (
                <Sun size={16} className="text-yellow-400" />
              ) : (
                <Moon size={16} className="text-gray-600" />
              )}
            </button>

            <button
              className={`md:hidden p-1.5 ${
                isDarkMode ? 'text-white' : 'text-gray-800'
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;