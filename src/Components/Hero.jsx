import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown, Download, Mail, MapPin, ArrowRight, Sparkles,
  Zap, Code, Cpu, Globe, Rocket, Terminal,
  Cloud, Server, Database, Briefcase, Palette,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ChessBoard from './ChessBoard';
import Game2 from './Game2';
import TicTacToe from './TicTacToe'; 
import MemoryGame from './MemoryGame'; 


const Hero = ({ isDarkMode }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentGameIndex, setCurrentGameIndex] = useState(0);

  const games = [
    { id: 0, component: ChessBoard, title: "Chess Challenge" },
    { id: 1, component: Game2, title: "Puzzle Game" },
    { id: 3, component: TicTacToe, title: "IQ Test" },
    { id: 4, component: MemoryGame, title: "Memory Test" }
  ];

  const texts = ['Full-Stack Developer', 'React Specialist', 'Project Management', 'UI/UX Designer'];
  const techStack = ['React.js', 'Node.js', 'TypeScript', 'AWS', 'MongoDB'];

  useEffect(() => {
    const currentText = texts[currentIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText.length === currentText.length) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % texts.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentText.substring(0, displayText.length - 1)
            : currentText.substring(0, displayText.length + 1)
        );
      }
    }, isDeleting ? 40 : 60);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex, texts]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const nextGame = () => {
    setCurrentGameIndex((prev) => (prev + 1) % games.length);
  };

  const prevGame = () => {
    setCurrentGameIndex((prev) => (prev - 1 + games.length) % games.length);
  };

  const stats = [
    { number: '3+', label: 'Years', icon: Zap },
    { number: '25+', label: 'Projects', icon: Rocket },
    { number: '100%', label: 'Project Delivery', icon: Sparkles }
  ];

  const floatingIcons = [
    { icon: Code, delay: 0, x: '15%', y: '25%' },
    { icon: Database, delay: 0.3, x: '85%', y: '35%' },
    { icon: Cloud, delay: 0.6, x: '20%', y: '75%' },
    { icon: Terminal, delay: 0.9, x: '80%', y: '65%' }
  ];

  const CurrentGame = games[currentGameIndex].component;

  return (
    <section
      id="home"
      className="min-h-[90vh] flex items-center justify-center relative overflow-hidden px-4 sm:px-6 w-100 py-12 pt-14"
    >
      {/* Subtle Background */}
      <div className="absolute inset-0">
        <div className={`absolute top-1/4 left-10 w-48 h-48 rounded-full blur-3xl ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-500/5'
          }`} />
        <div className={`absolute bottom-1/4 right-10 w-48 h-48 rounded-full blur-3xl ${isDarkMode ? 'bg-purple-500/10' : 'bg-purple-500/5'
          }`} />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(${isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} 1px, transparent 1px),
                            linear-gradient(90deg, ${isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Floating icons - much more subtle */}
      {floatingIcons.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={index}
            className="absolute"
            style={{ left: item.x, top: item.y }}
            animate={{
              y: [0, -10, 0],
              rotate: [0, 90, 0]
            }}
            transition={{
              duration: 8 + index * 2,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut"
            }}
          >
            <Icon className={`w-5 h-5 ${isDarkMode ? 'text-blue-400/20' : 'text-blue-500/20'}`} />
          </motion.div>
        );
      })}

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Compact Layout */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Left Content - Main */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 text-center lg:text-left lg:pr-4"
          >
            {/* Badge - More compact */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6 backdrop-blur-sm"
              style={{
                background: isDarkMode
                  ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))'
                  : 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05))',
              }}
            >
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              <span className={`text-xs font-medium ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
                OPEN FOR WORK
              </span>
            </motion.div>

            {/* Name - More compact */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
              <span className={`block ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Yadhukrishna
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 text-2xl sm:text-3xl md:text-4xl">
                Software Developer
              </span>
            </h1>

            {/* Typewriter - Compact */}
            <div className="h-8 mb-6 flex items-center justify-center lg:justify-start">
              <span className={`text-lg sm:text-xl font-medium ${isDarkMode ? 'text-blue-300' : 'text-blue-600'
                }`}>
                {displayText}
                <span className="animate-pulse ml-1">|</span>
              </span>
            </div>

            {/* Description - More compact */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className={`text-sm sm:text-base mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}
            >
              Building scalable web applications with modern technologies.
              Specialized in creating high-performance solutions that deliver exceptional user experiences.
            </motion.p>

            {/* Tech Stack - Compact */}
            <div className="flex flex-wrap gap-2 mb-6 justify-center lg:justify-start">
              {techStack.map((tech) => (
                <div
                  key={tech}
                  className={`px-3 py-1.5 rounded-full border text-xs ${isDarkMode
                    ? 'bg-gray-900/30 border-gray-800 text-gray-300'
                    : 'bg-white/50 border-gray-300 text-gray-700'
                    }`}
                >
                  {tech}
                </div>
              ))}
            </div>

            {/* Stats - More compact */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex gap-6 mb-8 justify-center lg:justify-start"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className={`text-xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                    {stat.number}
                  </div>
                  <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons - More compact */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 mb-8 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('work')}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold text-sm flex items-center justify-center gap-2"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="/resume.pdf"
                download
                className={`px-5 py-2.5 border rounded-lg font-semibold text-sm flex items-center justify-center gap-2 ${isDarkMode
                  ? 'border-gray-700 text-gray-300 hover:border-blue-500 hover:text-blue-400'
                  : 'border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600'
                  }`}
              >
                Download CV
                <Download className="w-4 h-4" />
              </motion.a>
            </motion.div>

            {/* Contact Info - Compact */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 text-xs sm:text-sm justify-center lg:justify-start"
            >
              <a
                href="mailto:yadhukkurup@gmail.com"
                className={`flex items-center gap-2 ${isDarkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                  }`}
              >
                <Mail className="w-3 h-3" />
                <span>yadhukkurup@gmail.com</span>
              </a>

              <div className={`flex items-center gap-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                <MapPin className="w-3 h-3" />
                <span>Bangalore, India</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - GAME CAROUSEL */}
          <div className="flex-1 relative">
            {/* Game Container with Side Arrows */}
            <div className="relative flex items-center justify-center">
              {/* Left Arrow */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevGame}
                className={`absolute left-0 z-20 p-3 rounded-full ${isDarkMode
                  ? 'bg-gray-800/80 text-gray-300 hover:bg-gray-700/90'
                  : 'bg-gray-200/80 text-gray-700 hover:bg-gray-300/90'
                  } backdrop-blur-sm`}
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>

              {/* Game Content */}
              <div className="relative w-full max-w-md mx-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentGameIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="w-full aspect-square"
                  >
                    <CurrentGame isDarkMode={isDarkMode} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Arrow */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextGame}
                className={`absolute right-0 z-20 p-3 rounded-full ${isDarkMode
                  ? 'bg-gray-800/80 text-gray-300 hover:bg-gray-700/90'
                  : 'bg-gray-200/80 text-gray-700 hover:bg-gray-300/90'
                  } backdrop-blur-sm`}
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - Compact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute -bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            onClick={() => scrollToSection('about')}
            className="cursor-pointer"
          >
            <div className={`text-xs mb-2 ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`}>
              Scroll to explore
            </div>
            <ChevronDown className={`w-4 h-4 mx-auto ${isDarkMode ? 'text-gray-600' : 'text-gray-400'
              }`} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;