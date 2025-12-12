import React, { useState, useRef, useEffect } from 'react';
import { Code2, Database, Palette, Server, GitBranch, Sparkles, Zap, Cpu, Play, Pause, RotateCcw, Info } from 'lucide-react';

// Enhanced Planet Component with better tooltips and interactions
const TechPlanet = ({ tech, index, isDarkMode, isPaused }) => {
  const [isHovered, setIsHovered] = useState(false);

  const renderStars = (rating) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`text-xs ${star <= rating ? 'text-yellow-400' : isDarkMode ? 'text-gray-600' : 'text-gray-400'}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div
      className={`absolute ${tech.color} ${tech.size} rounded-full flex items-center justify-center text-white font-bold cursor-pointer transition-all duration-300 ${
        isHovered ? 'scale-125 z-50' : 'z-20'
      }`}
      style={{
        animation: isPaused ? 'none' : `orbit-${tech.orbit} ${tech.speed}s linear infinite`,
        animationDelay: tech.angle ? `-${(tech.angle / 360) * tech.speed}s` : `-${(index * tech.speed) / 8}s`,
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        animationPlayState: isPaused ? 'paused' : 'running'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Planet Core */}
      <div className="relative z-10 text-sm select-none">
        {tech.icon}
      </div>
      
      {/* Enhanced Glow Effect */}
      <div className={`absolute inset-0 ${tech.color} rounded-full transition-all duration-300 ${
        isHovered ? 'opacity-50 scale-150 blur-sm' : 'opacity-20'
      }`}></div>
      
      {/* Ring Effect on Hover */}
      <div className={`absolute inset-0 rounded-full transition-all duration-200 ${
        isHovered ? `ring-4 ring-white/40 ring-offset-4 ${isDarkMode ? 'ring-offset-gray-900' : 'ring-offset-white'}` : ''
      }`}></div>
      
      {/* Premium Tooltip */}
      <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 transition-all duration-300 pointer-events-none z-50 ${
        isHovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'
      }`}>
        <div className={`min-w-64 rounded-2xl p-4 border-2 shadow-2xl backdrop-blur-xl ${
          isDarkMode 
            ? 'bg-gray-800/95 text-white border-gray-700' 
            : 'bg-white/95 text-gray-900 border-gray-200'
        }`}>
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 ${tech.color} rounded-full animate-pulse`}></div>
              <div className="font-bold text-base">{tech.name}</div>
            </div>
            {renderStars(tech.rating)}
          </div>
          
          {/* Description */}
          <p className={`text-sm mb-3 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {tech.description}
          </p>
          
          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-700/30">
            <span className={`text-xs px-2 py-1 rounded-full ${
              isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
            }`}>
              {tech.category}
            </span>
            <span className={`text-xs font-semibold ${
              tech.rating >= 4 ? 'text-green-500' : 'text-blue-500'
            }`}>
              {tech.rating >= 5 ? 'Expert' : tech.rating >= 4 ? 'Advanced' : 'Proficient'}
            </span>
          </div>
        </div>
        {/* Tooltip Arrow */}
        <div className={`absolute top-full left-1/2 transform -translate-x-1/2 border-8 border-transparent ${
          isDarkMode ? 'border-t-gray-800' : 'border-t-white'
        }`}></div>
      </div>

      {/* Connection Beam to Sun */}
      <div className={`absolute top-1/2 left-1/2 h-0.5 bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent transform -translate-y-1/2 transition-all duration-500 origin-left ${
        isHovered ? 'opacity-100 w-32 scale-x-100' : 'opacity-0 w-0 scale-x-0'
      }`}
      style={{ transformOrigin: 'left center' }}
      ></div>

      {/* Pulse Ring on Hover */}
      {isHovered && (
        <div className={`absolute inset-0 ${tech.color} rounded-full animate-ping opacity-40`}></div>
      )}
    </div>
  );
};

const Skills = ({ isDarkMode }) => {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedOrbit, setSelectedOrbit] = useState('all');
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = {
    frontend: {
      icon: Code2,
      title: "Frontend Development",
      color: "from-blue-500 to-cyan-500",
      gradient: "bg-gradient-to-br from-blue-500 to-cyan-500",
      description: "Creating responsive and interactive user interfaces",
      skills: [
        { name: "React JS", level: 90, icon: "⚛️",},
        { name: "Next JS", level: 80, icon: "▲",  },
        { name: "TypeScript", level: 85, icon: "📘", },
        { name: "JavaScript", level: 90, icon: "🟨",},
        { name: "Angular JS", level: 70, icon: "🅰️", },
        { name: "Redux", level: 85, icon: "🗃️", }
      ]
    },
    backend: {
      icon: Server,
      title: "Backend Development",
      color: "from-purple-500 to-pink-500",
      gradient: "bg-gradient-to-br from-purple-500 to-pink-500",
      description: "Building robust server-side applications and APIs",
      skills: [
        { name: "C#", level: 85, icon: "C#"},
        { name: "ASP.NET", level: 85, icon: "🌐"},
        { name: "Node.js", level: 75, icon: "🟢"},
        { name: "SQL Server", level: 80, icon: "🗄️"},
        { name: "MongoDB", level: 70, icon: "🍃" },
        { name: "REST APIs", level: 85, icon: "🔗" }
      ]
    },
    styling: {
      icon: Palette,
      title: "UI/UX & Styling",
      color: "from-green-500 to-emerald-500",
      gradient: "bg-gradient-to-br from-green-500 to-emerald-500",
      description: "Designing beautiful and user-friendly interfaces",
      skills: [
        { name: "HTML/CSS", level: 90, icon: "🎨"  },
        { name: "Tailwind CSS", level: 85, icon: "💨" },
        { name: "Bootstrap", level: 90, icon: "B" },
        { name: "Material UI", level: 80, icon: "⚡" },
        { name: "Sass", level: 60, icon: "S"},
        { name: "Figma", level: 85, icon: "🎯" }
      ]
    },
    tools: {
      icon: GitBranch,
      title: "Tools & DevOps",
      color: "from-orange-500 to-red-500",
      gradient: "bg-gradient-to-br from-orange-500 to-red-500",
      description: "Development tools and deployment processes",
      skills: [
        { name: "Git", level: 80, icon: "📚" },
        { name: "Figma", level: 85, icon: "✏️"},
        { name: "Docker", level: 60, icon: "🐳"},
      ]
    }
  };

  const currentCategory = skillCategories[activeCategory];

  // Solar system technologies - organized by orbit
  const solarSystemTechs = [
    // Inner Orbit - Core Technologies (100px)
    { name: "React", color: "bg-blue-500", size: "w-8 h-8", orbit: 100, speed: 15, icon: "⚛️", category: "Frontend", description: "Component-based library for building dynamic web interfaces", rating: 5 },
    { name: "TypeScript", color: "bg-blue-600", size: "w-7 h-7", orbit: 100, speed: 15, angle: 180, icon: "TS", category: "Language", description: "Statically typed superset of JavaScript for robust code", rating: 4 },
    
    // Middle Orbit - Primary Stack (160px)
    { name: "C#/.NET", color: "bg-purple-600", size: "w-9 h-9", orbit: 160, speed: 25, icon: "C#", category: "Backend", description: "Enterprise-grade framework for scalable applications", rating: 4 },
    { name: "Node.js", color: "bg-green-500", size: "w-7 h-7", orbit: 160, speed: 25, angle: 120, icon: "🟢", category: "Backend", description: "JavaScript runtime for building fast server applications", rating: 3 },
    { name: "Tailwind", color: "bg-cyan-500", size: "w-8 h-8", orbit: 160, speed: 25, angle: 240, icon: "💨", category: "Styling", description: "Utility-first CSS framework for rapid UI development", rating:  4},
    
    // Outer Orbit - Tools & Databases (220px)
    { name: "SQL Server", color: "bg-red-500", size: "w-6 h-6", orbit: 220, speed: 35, icon: "🗄️", category: "Database", description: "Enterprise relational database management system", rating: 4 },
    { name: "MongoDB", color: "bg-green-600", size: "w-6 h-6", orbit: 220, speed: 35, angle: 90, icon: "🍃", category: "Database", description: "Flexible NoSQL database for modern applications", rating: 3 },
    { name: "Git", color: "bg-orange-500", size: "w-6 h-6", orbit: 220, speed: 35, angle: 180, icon: "📚", category: "Tools", description: "Distributed version control for collaborative coding", rating: 4 },
    { name: "Figma", color: "bg-pink-500", size: "w-6 h-6", orbit: 220, speed: 35, angle: 270, icon: "🎯", category: "Design", description: "Collaborative interface design and prototyping tool", rating: 4 },
    
    // Far Orbit - Additional Skills (280px)
    { name: "AWS", color: "bg-orange-600", size: "w-5 h-5", orbit: 280, speed: 45, angle: 72, icon: "☁️", category: "Cloud", description: "Comprehensive cloud computing platform and services", rating: 3 },
    { name: "Python", color: "bg-yellow-500", size: "w-6 h-6", orbit: 280, speed: 45, angle: 144, icon: "🐍", category: "Language", description: "Versatile programming language for various applications", rating: 3 },
  ];

  const orbitGroups = [
    { value: 'all', label: 'All Technologies', color: 'text-white' },
    { value: 100, label: 'Core Tech', color: 'text-blue-400', count: 2 },
    { value: 160, label: 'Primary Stack', color: 'text-purple-400', count: 3 },
    { value: 220, label: 'Tools & DB', color: 'text-red-400', count: 4 },
    { value: 280, label: 'Extended', color: 'text-orange-400', count: 2 }
  ];

  const filteredTechs = selectedOrbit === 'all' 
    ? solarSystemTechs 
    : solarSystemTechs.filter(tech => tech.orbit === selectedOrbit);

  return (
    <section ref={sectionRef} id="skills" className="py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className={`absolute top-0 left-0 w-72 h-72 rounded-full blur-3xl animate-pulse ${
          isDarkMode ? 'bg-blue-500/10' : 'bg-blue-200/30'
        }`}></div>
        <div className={`absolute top-1/2 right-0 w-96 h-96 rounded-full blur-3xl animate-pulse delay-1000 ${
          isDarkMode ? 'bg-purple-500/10' : 'bg-purple-200/30'
        }`}></div>
        <div className={`absolute bottom-0 left-1/3 w-80 h-80 rounded-full blur-3xl animate-pulse delay-2000 ${
          isDarkMode ? 'bg-cyan-500/10' : 'bg-cyan-200/20'
        }`}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border mb-4 backdrop-blur-md ${
            isDarkMode 
              ? 'bg-gray-900/50 border-gray-800' 
              : 'bg-white/50 border-gray-200'
          }`}>
            <Zap className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 font-semibold text-sm">TECHNICAL EXPERTISE</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent mb-4">
            Skills & Technologies
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Mastering the tools that build exceptional digital experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-4 mb-8">
          {/* Category Navigation */}
          <div className="lg:col-span-1">
            <div className={`rounded-2xl p-4 border backdrop-blur-md sticky top-20 ${
              isDarkMode 
                ? 'bg-gray-900/50 border-gray-800' 
                : 'bg-white/50 border-gray-200'
            }`}>
              <h3 className={`text-base font-bold mb-4 flex items-center gap-2 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <Cpu className="w-4 h-4 text-blue-500" />
                Categories
              </h3>
              <div className="space-y-2">
                {Object.entries(skillCategories).map(([key, category]) => (
                  <button
                    key={key}
                    onClick={() => setActiveCategory(key)}
                    className={`w-full text-left p-3 rounded-xl transition-all duration-300 group ${
                      activeCategory === key
                        ? `${category.gradient} text-white shadow-lg scale-105`
                        : isDarkMode 
                          ? 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-800 border border-transparent hover:border-gray-700'
                          : 'bg-gray-100/50 text-gray-600 hover:text-gray-900 hover:bg-gray-200 border border-transparent hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <category.icon className={`w-4 h-4 ${
                        activeCategory === key ? 'text-white' : 'text-current'
                      }`} />
                      <span className="font-semibold text-sm">
                        {category.title.split(' ')[0]}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Display */}
          <div className="lg:col-span-3">
            <div className={`rounded-2xl p-6 border backdrop-blur-md transition-all duration-500 ${
              isDarkMode 
                ? 'bg-gray-900/50 border-gray-800 hover:border-gray-700' 
                : 'bg-white/50 border-gray-200 hover:border-gray-300'
            }`}>
              {/* Category Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl ${currentCategory.gradient} flex items-center justify-center shadow-lg`}>
                    <currentCategory.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>{currentCategory.title}</h3>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {currentCategory.description}
                    </p>
                  </div>
                </div>
                <div className="hidden sm:block">
                  <div className={`px-3 py-1.5 rounded-full border ${
                    isDarkMode 
                      ? 'bg-gray-800 border-gray-700' 
                      : 'bg-gray-100 border-gray-300'
                  }`}>
                    <span className="text-blue-500 font-semibold text-sm">
                      {currentCategory.skills.length} Skills
                    </span>
                  </div>
                </div>
              </div>

              {/* Skills Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {currentCategory.skills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className={`group rounded-xl p-4 border backdrop-blur-md transition-all duration-500 hover:scale-105 hover:shadow-lg ${
                      isDarkMode 
                        ? 'bg-gray-800/30 border-gray-700 hover:border-gray-600' 
                        : 'bg-gray-100/30 border-gray-300 hover:border-gray-400'
                    }`}
                    style={{
                      animationDelay: `${index * 100}ms`
                    }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="text-xl">{skill.icon}</div>
                        <div>
                          <span className={`font-semibold group-hover:text-blue-500 transition-colors text-sm ${
                            isDarkMode ? 'text-white' : 'text-gray-900'
                          }`}>
                            {skill.name}
                          </span>
                          
                        </div>
                      </div>
                      <div className={`text-xs px-2 py-1 rounded-full border font-semibold ${
                        isDarkMode 
                          ? 'text-gray-400 bg-gray-900/50 border-gray-700' 
                          : 'text-gray-600 bg-white/50 border-gray-300'
                      }`}>
                        {skill.level}%
                      </div>
                    </div>

                    {/* Animated Progress Bar */}
                    <div className={`w-full rounded-full h-2 overflow-hidden ${
                      isDarkMode ? 'bg-gray-700' : 'bg-gray-300'
                    }`}>
                      <div
                        className={`h-full ${currentCategory.gradient} rounded-full transition-all duration-1000 ease-out relative overflow-hidden`}
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${index * 150}ms`
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Solar System */}
        <div className={`rounded-2xl p-6 border backdrop-blur-md transition-all duration-500 ${
          isDarkMode 
            ? 'bg-gray-900/50 border-gray-800 hover:border-gray-700' 
            : 'bg-white/50 border-gray-200 hover:border-gray-300'
        }`}>
          {/* Header with Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <div>
              <h3 className={`text-2xl font-bold mb-2 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>Technology Universe</h3>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Interactive visualization of my tech ecosystem
              </p>
            </div>
            
            {/* Control Panel */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPaused(!isPaused)}
                className={`p-2 rounded-lg border transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-gray-800 border-gray-700 hover:border-gray-600 text-white' 
                    : 'bg-white border-gray-300 hover:border-gray-400 text-gray-900'
                }`}
                title={isPaused ? 'Resume Animation' : 'Pause Animation'}
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                onClick={() => {
                  setIsPaused(false);
                  setSelectedOrbit('all');
                }}
                className={`p-2 rounded-lg border transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-gray-800 border-gray-700 hover:border-gray-600 text-white' 
                    : 'bg-white border-gray-300 hover:border-gray-400 text-gray-900'
                }`}
                title="Reset View"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Orbit Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            {orbitGroups.map((group) => (
              <button
                key={group.value}
                onClick={() => setSelectedOrbit(group.value)}
                className={`px-3 py-1.5 rounded-lg border text-sm font-semibold transition-all duration-300 ${
                  selectedOrbit === group.value
                    ? isDarkMode
                      ? 'bg-blue-500 border-blue-500 text-white'
                      : 'bg-blue-500 border-blue-500 text-white'
                    : isDarkMode
                      ? 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                      : 'bg-gray-100 border-gray-300 text-gray-600 hover:border-gray-400'
                }`}
              >
                <span className={selectedOrbit === group.value ? 'text-white' : group.color}>
                  {group.label}
                </span>
                {group.count && (
                  <span className={`ml-1.5 text-xs ${
                    selectedOrbit === group.value ? 'text-white/70' : 'text-gray-500'
                  }`}>
                    ({group.count})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Solar System */}
          <div className="relative h-96 flex items-center justify-center mb-6">
            {/* Central Sun */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
              <div className="relative group/sun">
                <div className={`w-20 h-20 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-full flex items-center justify-center text-white shadow-2xl cursor-pointer transition-transform duration-300 ${
                  !isPaused ? 'animate-pulse-slow' : ''
                } group-hover/sun:scale-110`}>
                  <span className="text-sm font-bold">DEV</span>
                </div>
                {/* Enhanced Sun Glow */}
                <div className="absolute inset-0 bg-yellow-400 rounded-full animate-ping opacity-20"></div>
                <div className="absolute -inset-4 bg-yellow-500/30 rounded-full blur-xl"></div>
                <div className="absolute -inset-6 bg-orange-500/20 rounded-full blur-2xl"></div>
                
                {/* Sun Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 opacity-0 group-hover/sun:opacity-100 transition-all duration-300 pointer-events-none z-50">
                  <div className={`text-sm rounded-xl py-2 px-4 whitespace-nowrap border-2 shadow-2xl backdrop-blur-xl ${
                    isDarkMode 
                      ? 'bg-gray-800/95 text-white border-gray-700' 
                      : 'bg-white/95 text-gray-900 border-gray-200'
                  }`}>  
                    <div className="font-bold text-base mb-1">Core Development Hub</div>
                    <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Center of my technology ecosystem
                    </div>
                  </div>
                  <div className={`absolute top-full left-1/2 transform -translate-x-1/2 border-8 border-transparent ${
                    isDarkMode ? 'border-t-gray-800' : 'border-t-white'
                  }`}></div>
                </div>
              </div>
            </div>

            {/* Orbital Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {[1, 2, 3, 4].map((ring) => (
                <div
                  key={ring}
                  className={`absolute border-2 rounded-full transition-all duration-500 ${
                    selectedOrbit === 'all' || selectedOrbit === ring * 60 + 40
                      ? isDarkMode ? 'border-gray-700/50' : 'border-gray-300/50'
                      : isDarkMode ? 'border-gray-800/30' : 'border-gray-200/30'
                  }`}
                  style={{
                    width: `${ring * 50 + 120}px`,
                    height: `${ring * 50 + 120}px`,
                    animation: !isPaused ? `spin-slow ${40 - ring * 5}s linear infinite` : 'none',
                    animationDirection: ring % 2 === 0 ? 'reverse' : 'normal'
                  }}
                />
              ))}
            </div>

            {/* Planets Container */}
            <div className="absolute inset-0">
              {filteredTechs.map((tech, index) => (
                <TechPlanet key={tech.name} tech={tech} index={index} isDarkMode={isDarkMode} isPaused={isPaused} />
              ))}
            </div>

            {/* Shooting Stars */}
            {!isPaused && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`absolute w-1 h-1 rounded-full animate-shooting-star ${
                      isDarkMode ? 'bg-white' : 'bg-gray-600' 
                    }`}
                    style={{
                      top: `${15 + i * 15}%`,
                      left: `${5 + i * 20}%`,
                      animationDelay: `${i * 2}s`,
                      animationDuration: `${3 + i * 0.5}s`
                    }}
                  />
                ))}
              </div>
            )}

            {/* Background Stars */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(50)].map((_, i) => (
                <div
                  key={i}
                  className={`absolute w-0.5 h-0.5 rounded-full ${!isPaused ? 'animate-twinkle' : ''} ${
                    isDarkMode ? 'bg-white' : 'bg-gray-400'
                  }`}
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`,
                    opacity: Math.random() * 0.7 + 0.3
                  }}
                />
              ))}
            </div>
          </div>

          {/* Interactive Guide */}
          <div className={`p-4 rounded-xl border ${
            isDarkMode 
              ? 'bg-blue-500/10 border-blue-500/30' 
              : 'bg-blue-50 border-blue-200'
          }`}>
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className={`font-semibold text-sm mb-1 ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Interactive Controls
                </h4>
                <ul className={`text-xs space-y-1 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <li>• <span className="text-blue-500 font-semibold">Hover</span> over any planet to see detailed information</li>
                  <li>• <span className="text-blue-500 font-semibold">Filter</span> by orbit to focus on specific technology groups</li>
                  <li>• <span className="text-blue-500 font-semibold">Pause/Resume</span> animation for easier exploration</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Enhanced Orbit Legend */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { 
                color: "bg-blue-500", 
                label: "Core Technologies", 
                desc: "Daily use, expert proficiency",
                level: "★★★★★",
                techs: ["React", "TypeScript"]
              },
              { 
                color: "bg-purple-600", 
                label: "Primary Stack", 
                desc: "Production-ready skills",
                level: "★★★★",
                techs: ["C#/.NET", "Node.js", "Tailwind"]
              },
              { 
                color: "bg-red-500", 
                label: "Tools & Databases", 
                desc: "Essential development tools",
                level: "★★★★",
                techs: ["SQL", "MongoDB", "Git", "Figma"]
              },
              { 
                color: "bg-orange-500", 
                label: "Extended Skills", 
                desc: "Expanding expertise",
                level: "★★★",
                techs: ["AWS", "Python"]
              }
            ].map((item, index) => (
              <div 
                key={item.label} 
                className={`p-4 rounded-xl border transition-all duration-300 hover:scale-105 cursor-pointer ${
                  isDarkMode 
                    ? 'bg-gray-800/30 border-gray-700 hover:border-gray-600' 
                    : 'bg-gray-100/30 border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-3 h-3 ${item.color} rounded-full animate-pulse`}></div>
                  <h4 className={`text-sm font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {item.label}
                  </h4>
                </div>
                <p className={`text-xs mb-2 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {item.desc}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-yellow-500 text-xs">{item.level}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
                  }`}>
                    {item.techs.length} tech{item.techs.length > 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        

        {/* Call to Action */}
        <div className="text-center mt-8">
          <div className={`inline-flex items-center gap-3 px-6 py-4 rounded-2xl border backdrop-blur-md ${
            isDarkMode 
              ? 'bg-gradient-to-r from-blue-500/10 to-purple-600/10 border-gray-800' 
              : 'bg-gradient-to-r from-blue-100 to-purple-100 border-gray-300'
          }`}>
            <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" />
            <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Continuously evolving and mastering emerging technologies
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.8; }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes shooting-star {
          0% {
            transform: translateX(0) translateY(0) scale(1);
            opacity: 0;
          }
          5% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateX(300px) translateY(150px) scale(0);
            opacity: 0;
          }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 30s linear infinite;
        }

        .animate-shooting-star {
          animation: shooting-star 4s linear infinite;
        }

        .animate-twinkle {
          animation: twinkle 4s ease-in-out infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }

        .delay-1000 {
          animation-delay: 1s;
        }

        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>

      {/* Global orbit animations */}
      <style jsx global>{`
        @keyframes orbit-100 {
          from {
            transform: translate(-50%, -50%) rotate(0deg) translateX(100px) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg) translateX(100px) rotate(-360deg);
          }
        }

        @keyframes orbit-160 {
          from {
            transform: translate(-50%, -50%) rotate(0deg) translateX(160px) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg) translateX(160px) rotate(-360deg);
          }
        }

        @keyframes orbit-220 {
          from {
            transform: translate(-50%, -50%) rotate(0deg) translateX(220px) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg) translateX(220px) rotate(-360deg);
          }
        }

        @keyframes orbit-280 {
          from {
            transform: translate(-50%, -50%) rotate(0deg) translateX(280px) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg) translateX(280px) rotate(-360deg);
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;