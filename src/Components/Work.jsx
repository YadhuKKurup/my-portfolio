import React, { useState, useRef, useEffect } from 'react';
import { ExternalLink, Github, Zap, Calendar, Users, TrendingUp, Code, Palette, Server, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const Work = ({ isDarkMode }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [autoScroll, setAutoScroll] = useState(true);
  const autoScrollRef = useRef(autoScroll);
  const isAnimatingRef = useRef(isAnimating);

  const projects = [
    {
      id: 1,
      title: "Sindhutva Caste Validation Dashboard",
      company: "Govt of Karnataka",
      description: "Interactive dashboard for monitoring caste validation applications with real-time insights and filtering capabilities.",
      technologies: ["ASP.NET WebForm", "JavaScript", "SQL Server", "Bootstrap 5", "JS-Chart"],
      achievements: [
        "Real-time application status tracking",
        "District-wise data visualization",
        "Enhanced government service efficiency"
      ],
      icon: <TrendingUp size={20} />,
      color: "from-blue-500 to-cyan-500",
      impact: "Processed 50K+ applications",
      year: "2024",
      quarter: "Q1",
      role: "Full-Stack Developer", // Added dynamic role
      projectType: "Government",
      status: "Active"
    },
    {
      id: 2,
      title: "Asset Management Portal",
      company: "Govt of Karnataka",
      description: "Comprehensive asset management system built with React.js and C# APIs for efficient resource tracking.",
      technologies: ["React.js", "C#", "ASP.NET", "SQL Server", "Context API"],
      achievements: [
        "Robust API development",
        "Scalable user-friendly interface",
        "Optimized system performance"
      ],
      icon: <Server size={20} />,
      color: "from-purple-500 to-pink-500",
      impact: "Managed 10K+ assets",
      year: "2024",
      quarter: "Q2",
      role: "Frontend & API Developer", // Added dynamic role
      projectType: "Government",
      status: "Active"
    },
    {
      id: 3,
      title: "Project Oversight Web Portal",
      company: "EpicMinds IT Pvt. Ltd.",
      description: "User-friendly platform for project updates, task assignments, and employee information management.",
      technologies: ["React.js", "Bootstrap", "Material UI", "C#", "ASP.NET"],
      achievements: [
        "Increased cross-functional collaboration",
        "Responsive design implementation",
        "Effective communication facilitation"
      ],
      icon: <Users size={20} />,
      color: "from-green-500 to-emerald-500",
      impact: "Improved team productivity by 40%",
      year: "2023",
      quarter: "Q3",
      role: "Full-Stack Developer", // Added dynamic role
      projectType: "Enterprise",
      status: "Completed"
    },
    {
      id: 4,
      title: "SDMS Delaware Portal",
      company: "EpicMinds IT Pvt. Ltd.",
      description: "Supplier Diversity Management System for State departments and businesses.",
      technologies: ["Figma", "ASP.NET MVC", "SQL Server", "UI/UX Design"],
      achievements: [
        "Complete UI/UX design and prototyping",
        "Data modeling and database optimization",
        "Collaborative design process"
      ],
      icon: <Palette size={20} />,
      color: "from-orange-500 to-red-500",
      impact: "Designed for 500+ suppliers",
      year: "2023",
      quarter: "Q2",
      role: "UI/UX Designer & Backend Developer", // Added dynamic role
      projectType: "Enterprise",
      status: "Completed"
    },
    {
      id: 5,
      title: "Factory Analytics Solutions",
      company: "Motherson Technology Services",
      description: "Confidential factory insights and analytics platform with AngularJS frontend.",
      technologies: ["AngularJS", "HTML", "CSS", "Bootstrap"],
      achievements: [
        "Responsive dynamic user interfaces",
        "System performance optimization",
        "Client specification implementation"
      ],
      icon: <Code size={20} />,
      color: "from-indigo-500 to-blue-500",
      impact: "Optimized factory operations",
      year: "2022",
      quarter: "Q4",
      role: "Angular Developer", // Added dynamic role
      projectType: "Enterprise",
      status: "Completed"
    },
    {
      id: 6,
      title: "Employee Management Portal",
      company: "Motherson Technology Services",
      description: "Comprehensive portal for 1.5 lakh employees with centralized data management.",
      technologies: ["React.js", "HTML", "Bootstrap CSS", "Functional Components"],
      achievements: [
        "Streamlined HR processes",
        "Data accuracy and security",
        "Optimized employee data management"
      ],
      icon: <Users size={20} />,
      color: "from-cyan-500 to-teal-500",
      impact: "Served 150K+ employees",
      year: "2022",
      quarter: "Q1",
      role: "React Developer", // Added dynamic role
      projectType: "Enterprise",
      status: "Completed"
    }
  ];

  const currentProject = projects[activeIndex];

  // Keep refs updated
  useEffect(() => {
    autoScrollRef.current = autoScroll;
  }, [autoScroll]);

  useEffect(() => {
    isAnimatingRef.current = isAnimating;
  }, [isAnimating]);

  // Auto-scroll logic
  useEffect(() => {
    let intervalId;

    const startAutoScroll = () => {
      intervalId = setInterval(() => {
        // Check if auto-scroll is enabled and not animating
        if (autoScrollRef.current && !isAnimatingRef.current) {
          setIsAnimating(true);
          setActiveIndex((prev) => {
            const nextIndex = (prev + 1) % projects.length;
            // Clear animation after transition
            setTimeout(() => {
              setIsAnimating(false);
            }, 500);
            return nextIndex;
          });
        }
      }, 4000); // Increased to 4 seconds for better UX
    };

    if (autoScroll) {
      startAutoScroll();
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [autoScroll, projects.length]); // Removed activeIndex from dependencies

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    const nextIndex = (activeIndex + 1) % projects.length;
    setActiveIndex(nextIndex);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    const prevIndex = (activeIndex - 1 + projects.length) % projects.length;
    setActiveIndex(prevIndex);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const scrollToProject = (index) => {
    if (isAnimating || index === activeIndex) return;
    setIsAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Handle auto-scroll toggle
  const handleAutoScrollToggle = () => {
    setAutoScroll(!autoScroll);
  };

  return (
    <section id="work" className="py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-20 -left-20 w-64 h-64 rounded-full blur-3xl ${
          isDarkMode ? 'bg-blue-500/10' : 'bg-blue-200/30'
        } animate-pulse`}></div>
        <div className={`absolute -bottom-20 -right-20 w-64 h-64 rounded-full blur-3xl ${
          isDarkMode ? 'bg-purple-500/10' : 'bg-purple-200/30'
        } animate-pulse delay-1000`}></div>
        
        {/* Grid pattern */}
        <div className={`absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_70%)] ${
          isDarkMode 
            ? 'bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]' 
            : 'bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)]'
        } bg-[size:32px_32px]`}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl md:text-5xl font-black bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent mb-4 animate-slideUp">
            PROJECT JOURNEY
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          } animate-fadeIn`}>
            Exploring my development journey through interactive project showcases
          </p>
        </div>

        {/* Main Interactive Timeline */}
        <div className="mb-12">
          {/* Timeline Navigation */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <button
              onClick={handlePrev}
              disabled={isAnimating}
              className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 hover:scale-110 ${
                isDarkMode 
                  ? 'bg-gray-900/50 border-gray-800 hover:border-gray-700' 
                  : 'bg-white/50 border-gray-300 hover:border-gray-400'
              } ${isAnimating ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <ChevronLeft size={20} className={isDarkMode ? 'text-gray-400' : 'text-gray-600'} />
            </button>

            {/* Timeline Dots */}
            <div className="flex items-center gap-4">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  onClick={() => scrollToProject(index)}
                  className={`relative group transition-all duration-500 ${
                    isAnimating ? 'pointer-events-none' : ''
                  }`}
                >
                  <div className={`flex flex-col items-center transition-all duration-300 ${
                    activeIndex === index ? 'scale-125' : 'scale-100'
                  }`}>
                    {/* Timeline dot */}
                    <div className={`w-4 mx-3 h-4 rounded-full mb-1 transition-all duration-300 ${
                      activeIndex === index 
                        ? `bg-gradient-to-br ${project.color} scale-150` 
                        : isDarkMode 
                          ? 'bg-gray-700 group-hover:bg-gray-600' 
                          : 'bg-gray-300 group-hover:bg-gray-400'
                    }`}></div>
                    
                    {/* Year label */}
                    <span className={`text-xs font-medium transition-colors ${
                      activeIndex === index 
                        ? 'text-blue-500' 
                        : isDarkMode 
                          ? 'text-gray-500 group-hover:text-gray-400' 
                          : 'text-gray-600 group-hover:text-gray-800'
                    }`}>
                      {project.year}
                    </span>
                  </div>
                  
                  {/* Connection line */}
                  {index < projects.length - 1 && (
                    <div className={`absolute top-2 left-full w-6 h-0.5 ${
                      isDarkMode ? 'bg-gray-700' : 'bg-gray-300'
                    }`}></div>
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={isAnimating}
              className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 hover:scale-110 ${
                isDarkMode 
                  ? 'bg-gray-900/50 border-gray-800 hover:border-gray-700' 
                  : 'bg-white/50 border-gray-300 hover:border-gray-400'
              } ${isAnimating ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <ChevronRight size={20} className={isDarkMode ? 'text-gray-400' : 'text-gray-600'} />
            </button>
          </div>

          {/* Auto-scroll toggle */}
          <div className="flex justify-center mb-8">
            <button
              onClick={handleAutoScrollToggle}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gray-900/50 border-gray-800 hover:border-gray-700' 
                  : 'bg-white/50 border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className={`w-3 h-3 rounded-full ${
                autoScroll ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
              }`}></div>
              <span className="text-sm">Auto-scroll {autoScroll ? 'On' : 'Off'}</span>
            </button>
          </div>

          {/* Main Project Display */}
          <div className={`rounded-2xl overflow-hidden border backdrop-blur-md transition-all duration-500 ${
            isDarkMode 
              ? 'bg-gray-900/50 border-gray-800' 
              : 'bg-white/50 border-gray-200'
          }`}>
            <div className="grid lg:grid-cols-3 gap-0">
              {/* Left Panel - Project Info */}
              <div className="lg:col-span-2 p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                        currentProject.color
                      } flex items-center justify-center text-white shadow-lg`}>
                        {currentProject.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${
                            currentProject.color
                          } text-white`}>
                            {currentProject.year} • {currentProject.quarter}
                          </span>
                          <span className={`text-sm ${
                            isDarkMode ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            <Calendar size={14} className="inline mr-1" />
                            {currentProject.company}
                          </span>
                        </div>
                        <h3 className={`text-2xl font-bold ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {currentProject.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>

                <p className={`text-base mb-6 leading-relaxed ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {currentProject.description}
                </p>

                {/* Impact Highlight */}
                <div className={`mb-6 p-4 rounded-xl border ${
                  isDarkMode 
                    ? 'bg-blue-500/10 border-blue-500/20' 
                    : 'bg-blue-50 border-blue-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-blue-500" />
                    <span className={`font-semibold ${
                      isDarkMode ? 'text-blue-400' : 'text-blue-600'
                    }`}>
                      Project Impact: {currentProject.impact}
                    </span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className={`text-lg font-bold mb-3 flex items-center gap-2 ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {currentProject.achievements.map((achievement, index) => (
                        <li 
                          key={index} 
                          className={`flex items-start gap-3 text-sm ${
                            isDarkMode ? 'text-gray-300' : 'text-gray-700'
                          } animate-fadeIn`}
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className={`text-lg font-bold mb-3 flex items-center gap-2 ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      <Code size={16} className="text-blue-500" />
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {currentProject.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className={`px-3 py-1.5 rounded-lg text-xs border transition-all duration-300 hover:scale-105 ${
                            isDarkMode 
                              ? 'bg-gray-800 text-gray-300 border-gray-700 hover:border-blue-500/50' 
                              : 'bg-gray-100 text-gray-700 border-gray-300 hover:border-blue-500/50'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Panel - Project Insights */}
              <div className={`p-6 border-t lg:border-t-0 lg:border-l ${
                isDarkMode ? 'border-gray-800' : 'border-gray-300'
              }`}>
                <h4 className={`text-lg font-bold mb-4 ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Project Insights
                </h4>

                <div className="space-y-4">
                  {/* Project Type & Role */}
                  <div className={`p-4 rounded-xl border ${
                    isDarkMode 
                      ? 'bg-blue-500/10 border-blue-500/20' 
                      : 'bg-blue-50 border-blue-200'
                  }`}>
                    <h5 className={`text-sm font-semibold mb-2 flex items-center gap-2 ${
                      isDarkMode ? 'text-blue-300' : 'text-blue-700'
                    }`}>
                      <Users size={16} />
                      Project Details
                    </h5>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className={`text-xs ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>Role</span>
                        <span className={`text-xs font-medium ${
                          isDarkMode ? 'text-gray-300' : 'text-gray-800'
                        }`}>
                          {currentProject.role}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className={`text-xs ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>Type</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          currentProject.projectType === 'Government'
                            ? isDarkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
                            : isDarkMode ? 'bg-purple-900/50 text-purple-300' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {currentProject.projectType}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                   
                        <span className={`text-xs font-medium ${
                          isDarkMode ? 'text-gray-300' : 'text-gray-800'
                        }`}>
                          {currentProject.teamSize}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className={`text-xs ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>Status</span>
                        <span className={`text-xs font-medium ${
                          currentProject.status === 'Active' 
                            ? isDarkMode ? 'text-green-400' : 'text-green-600'
                            : isDarkMode ? 'text-blue-400' : 'text-blue-600'
                        }`}>
                          {currentProject.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className={`p-4 rounded-xl border ${
                    isDarkMode 
                      ? 'bg-purple-500/10 border-purple-500/20' 
                      : 'bg-purple-50 border-purple-200'
                  }`}>
                    <h5 className={`text-sm font-semibold mb-3 ${
                      isDarkMode ? 'text-purple-300' : 'text-purple-700'
                    }`}>
                      Impact Metrics
                    </h5>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center">
                        <div className={`text-xl font-bold ${
                          isDarkMode ? 'text-blue-400' : 'text-blue-600'
                        } mb-1`}>
                          {currentProject.impact.split(' ')[0]}
                        </div>
                        <div className={`text-xs ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {currentProject.impact.includes('applications') ? 'Applications' :
                           currentProject.impact.includes('assets') ? 'Assets' :
                           currentProject.impact.includes('employees') ? 'Employees' : 'Suppliers'}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className={`text-xl font-bold ${
                          isDarkMode ? 'text-green-400' : 'text-green-600'
                        } mb-1`}>
                          {currentProject.id === 1 ? '60%' : 
                           currentProject.id === 2 ? '45%' : 
                           currentProject.id === 3 ? '40%' : 
                           currentProject.id === 4 ? '70%' : '50%'}
                        </div>
                        <div className={`text-xs ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          Efficiency Gain
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Technical Excellence */}
                  <div className={`p-4 rounded-xl border ${
                    isDarkMode 
                      ? 'bg-gradient-to-br from-gray-800/30 to-gray-900/30 border-gray-700' 
                      : 'bg-gradient-to-br from-gray-100 to-gray-200 border-gray-300'
                  }`}>
                    <h5 className={`text-sm font-semibold mb-2 ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Technical Excellence
                    </h5>
                    <ul className="space-y-1.5 text-xs">
                      <li className={`flex items-start gap-2 ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1"></div>
                        {currentProject.technologies.includes('React.js') ? 'React-based architecture' :
                         currentProject.technologies.includes('AngularJS') ? 'AngularJS implementation' :
                         'Modern web development'}
                      </li>
                      <li className={`flex items-start gap-2 ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1"></div>
                        {currentProject.technologies.includes('SQL Server') ? 'Database optimization' :
                         'Performance tuning'}
                      </li>
                      <li className={`flex items-start gap-2 ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1"></div>
                        {currentProject.projectType === 'Government' ? 'Government compliance standards' :
                         'Enterprise security protocols'}
                      </li>
                    </ul>
                  </div>

                  {/* Skills Applied */}
                  <div className={`p-3 rounded-lg border ${
                    isDarkMode 
                      ? 'bg-gray-800/30 border-gray-700' 
                      : 'bg-gray-100/50 border-gray-300'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        Primary Skills Applied
                      </span>
                      <span className={`text-xs font-semibold ${
                        isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
                      }`}>
                        {currentProject.technologies.slice(0, 2).join(', ')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Gallery */}
        <div className={`rounded-2xl p-6 border backdrop-blur-md mb-8 ${
          isDarkMode 
            ? 'bg-gray-900/50 border-gray-800' 
            : 'bg-white/50 border-gray-200'
        }`}>
          <h3 className={`text-xl font-bold mb-6 text-center ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Project Gallery
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {projects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => scrollToProject(index)}
                className={`group relative overflow-hidden rounded-xl p-4 transition-all duration-500 ${
                  activeIndex === index 
                    ? 'scale-110 ring-2 ring-blue-500' 
                    : 'scale-100'
                } ${isAnimating ? 'pointer-events-none' : ''}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${
                  project.color
                } opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
                <div className="relative z-10">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${
                    project.color
                  } flex items-center justify-center text-white mb-3 mx-auto`}>
                    {project.icon}
                  </div>
                  <h4 className={`text-xs font-semibold text-center line-clamp-2 ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {project.title.split(' ').slice(0, 3).join(' ')}...
                  </h4>
                  <div className={`text-xs text-center mt-1 ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {project.year} • {project.role.split(' ')[0]}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Progress Indicator */}
        <div className={`rounded-xl p-4 border backdrop-blur-md mb-6 ${
          isDarkMode 
            ? 'bg-gray-900/50 border-gray-800' 
            : 'bg-white/50 border-gray-200'
        }`}>
          <div className="flex items-center justify-between text-sm">
            <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
              Project {activeIndex + 1} of {projects.length}
            </span>
            <div className="w-32 h-2 rounded-full overflow-hidden bg-gray-700">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500"
                style={{ width: `${((activeIndex + 1) / projects.length) * 100}%` }}
              ></div>
            </div>
            <span className={isDarkMode ? 'text-blue-400' : 'text-blue-600'}>
              {autoScroll ? 'Auto-scrolling...' : 'Manual mode'}
            </span>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className={`rounded-2xl p-8 border backdrop-blur-md ${
            isDarkMode 
              ? 'bg-gradient-to-r from-blue-500/10 to-purple-600/10 border-gray-800' 
              : 'bg-gradient-to-r from-blue-100 to-purple-100 border-gray-300'
          }`}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h3 className={`text-xl font-bold mb-2 ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Ready to Collaborate?
                </h3>
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Let's build something amazing together
                </p>
              </div>
              <a
                href="#contact"
                className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Start a Project
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }

        .animate-slideUp {
          animation: slideUp 0.6s ease-out forwards;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default Work;