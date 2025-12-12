import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Github, Linkedin, Mail, ExternalLink, Code, Database, Server, Cpu, Menu, X } from 'lucide-react';

const DeveloperPortfolio = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [cursorVariant, setCursorVariant] = useState('default');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const containerRef = useRef(null);
  const heroRef = useRef(null);

  // Loading simulation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Mouse tracking for custom cursor
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll effects - FIXED VERSION
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);

      const sections = ['hero', 'about', 'work', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Text rotation effect
  useEffect(() => {
    const texts = ['Full-Stack Solutions', 'Scalable Systems', 'Clean Code', 'Modern Architecture'];
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const projects = [
    {
      title: 'E-Commerce Platform',
      subtitle: 'Full-Stack Application',
      description: 'A scalable e-commerce solution with real-time inventory, payment processing, and admin dashboard.',
      year: '2024',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      color: 'from-blue-500 to-cyan-600',
      accentColor: 'bg-blue-500',
      details: {
        challenge: 'Building a performant e-commerce platform that handles high traffic while maintaining real-time inventory sync.',
        solution: 'Microservices architecture with Redis caching, WebSocket for real-time updates, and optimized database queries.',
        results: 'Handled 10K+ concurrent users, 99.9% uptime, 2s average page load time.',
        images: ['Product catalog with search', 'Payment processing flow', 'Admin dashboard']
      }
    },
    {
      title: 'SaaS Dashboard',
      subtitle: 'Enterprise Application',
      description: 'Comprehensive analytics dashboard with real-time data visualization and reporting features.',
      year: '2024',
      tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'D3.js'],
      color: 'from-green-500 to-emerald-600',
      accentColor: 'bg-green-500',
      details: {
        challenge: 'Processing and visualizing large datasets in real-time with interactive charts and filters.',
        solution: 'Built with Next.js for SSR, PostgreSQL for complex queries, and D3.js for custom visualizations.',
        results: '50% faster data processing, real-time updates, 95% user satisfaction.',
        images: ['Analytics dashboard', 'Data visualization charts', 'User management system']
      }
    },
    {
      title: 'Mobile Fitness App',
      subtitle: 'Cross-Platform Application',
      description: 'React Native app with social features, workout tracking, and health integrations.',
      year: '2023',
      tags: ['React Native', 'Firebase', 'GraphQL', 'Apple Health'],
      color: 'from-purple-500 to-pink-600',
      accentColor: 'bg-purple-500',
      details: {
        challenge: 'Creating a smooth cross-platform experience with complex animations and real-time social features.',
        solution: 'React Native with Reanimated, GraphQL for efficient data fetching, Firebase for real-time features.',
        results: '4.8★ rating, 100K+ downloads, 70% daily active users.',
        images: ['Workout tracking', 'Social feed', 'Progress analytics']
      }
    },
    {
      title: 'API Gateway',
      subtitle: 'Backend System',
      description: 'High-performance API gateway with rate limiting, authentication, and microservices orchestration.',
      year: '2023',
      tags: ['Node.js', 'Redis', 'Docker', 'Kubernetes'],
      color: 'from-orange-500 to-red-600',
      accentColor: 'bg-orange-500',
      details: {
        challenge: 'Building a scalable API gateway that can handle millions of requests with proper security and monitoring.',
        solution: 'Built with Node.js, Redis for rate limiting, JWT authentication, and comprehensive logging.',
        results: '99.95% uptime, <100ms response time, successfully handled 1M+ RPM.',
        images: ['API documentation', 'Monitoring dashboard', 'Architecture diagram']
      }
    }
  ];

  // Calculate hero section visibility for the Explore button
  const getHeroVisibility = () => {
    if (!heroRef.current) return 1;

    const rect = heroRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Calculate how much of the hero section is still visible
    const visibleHeight = Math.max(0, Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0));
    const visibility = visibleHeight / windowHeight;

    return Math.max(0, Math.min(1, visibility));
  };

  const heroVisibility = getHeroVisibility();

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-neutral-50 flex items-center justify-center z-50">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <div className="text-lg text-neutral-600">Initializing Developer Environment...</div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="bg-neutral-50 text-neutral-900 font-light overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-neutral-50 to-cyan-50" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-delayed" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-slow" />
      </div>

      {/* Custom Cursor */}
      <div
        className="fixed w-4 h-4 bg-blue-500 rounded-full pointer-events-none z-50 transition-transform duration-100 ease-out mix-blend-difference"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          transform: `scale(${cursorVariant === 'hover' ? 2 : 1})`,
        }}
      />

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm" />

          <div
            className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-8 right-8 z-10 w-12 h-12 flex items-center justify-center hover:bg-neutral-100 transition-all duration-300 rounded-full group"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>

            <div className="p-8 md:p-16 border-b border-neutral-200">
              <div className="text-sm tracking-widest text-neutral-400 mb-4">{selectedProject.year}</div>
              <h2 className="text-4xl md:text-6xl font-extralight tracking-tight mb-4">
                {selectedProject.title}
              </h2>
              <div className="text-xl md:text-2xl text-neutral-500">{selectedProject.subtitle}</div>
              <div className="flex flex-wrap gap-3 mt-8">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="px-4 py-2 border border-neutral-300 text-sm tracking-wide rounded-full hover:scale-105 transition-transform">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className={`aspect-video bg-gradient-to-br ${selectedProject.color} relative overflow-hidden group`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-2xl tracking-wider font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  PROJECT PREVIEW
                </div>
              </div>
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
            </div>

            <div className="p-8 md:p-16 space-y-16">
              <div>
                <h3 className="text-sm tracking-widest text-neutral-400 mb-4">OVERVIEW</h3>
                <p className="text-xl text-neutral-600 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-sm tracking-widest text-neutral-400 mb-4">THE CHALLENGE</h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {selectedProject.details.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm tracking-widest text-neutral-400 mb-4">THE SOLUTION</h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {selectedProject.details.solution}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-sm tracking-widest text-neutral-400 mb-8">TECHNICAL FEATURES</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {selectedProject.details.images.map((img, idx) => (
                    <div key={idx} className="space-y-4 group">
                      <div className={`aspect-[4/3] bg-gradient-to-br ${selectedProject.color} flex items-center justify-center text-sm text-white hover:scale-105 transition-all duration-500 rounded-xl shadow-lg`}>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          Feature {idx + 1}
                        </div>
                      </div>
                      <p className="text-sm text-neutral-600 group-hover:text-neutral-900 transition-colors">{img}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-neutral-200 pt-12">
                <h3 className="text-sm tracking-widest text-neutral-400 mb-6">RESULTS & METRICS</h3>
                <p className="text-lg text-neutral-600 leading-relaxed">
                  {selectedProject.details.results}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className={`flex-1 py-4 ${selectedProject.accentColor} text-white text-sm tracking-widest hover:scale-105 transition-all duration-300 rounded-lg shadow-lg`}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  VIEW LIVE DEMO
                </button>
                <button
                  className="flex-1 py-4 border border-neutral-300 text-sm tracking-widest hover:bg-neutral-50 hover:scale-105 transition-all duration-300 rounded-lg"
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  VIEW CODE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white md:hidden animate-fadeIn">
          <div className="flex flex-col items-center justify-center h-full space-y-12">
            {['ABOUT', 'SKILLS', 'WORK', 'CONTACT'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-4xl font-light hover:text-blue-600 transition-colors duration-300"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-8 py-6 flex justify-between items-center bg-white bg-opacity-80 backdrop-blur-md border-b border-neutral-200">
        <div
          className="text-lg tracking-wider font-light cursor-pointer hover:text-blue-600 transition-colors"
          onClick={() => scrollToSection('hero')}
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          YADHUKRISHNA A
        </div>

        <div className="hidden md:flex gap-12 text-sm tracking-wide">
          {['ABOUT', 'SKILLS', 'WORK', 'CONTACT'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className={`hover:text-blue-600 transition-all duration-300 ${activeSection === item.toLowerCase() ? 'text-blue-600 scale-110' : ''
                }`}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Hero Section */}
      <section id="hero" ref={heroRef} className="min-h-screen flex items-center justify-center px-8 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-cyan-600 opacity-20 blur-3xl animate-float" />
        <div className="absolute bottom-32 right-20 w-40 h-40 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 opacity-20 blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 opacity-20 blur-3xl animate-float-slow" />

        <div className="text-center relative z-10 mb-2">
          {/* Developer Illustration */}
          <div className="mb-12 flex justify-center animate-slideInFromTop">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white text-5xl shadow-2xl hover:scale-110 transition-transform duration-500">
                💻
              </div>
              <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center animate-bounce-slow">
                <Code size={20} className="text-white" />
              </div>
              <div className="absolute -bottom-2 -left-2 w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center animate-bounce-delayed">
                <Server size={20} className="text-white" />
              </div>
            </div>
          </div>

          <div className="mb-5 overflow-hidden">
            <h1 className="text-6xl md:text-8xl font-extralight tracking-tighter animate-slideUp">
              Designer
            </h1>
          </div>
          <div className="overflow-hidden mb-4">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-neutral-600 animate-slideUp" style={{ animationDelay: '0.2s' }}>
              & Developer
            </h2>
          </div>
          
          <div
            className="text-4xl md:text-5xl font-light tracking-tight text-blue-600 animate-textRotate"
            key={textIndex}
          >
            {['Full-Stack Solutions', 'Scalable Systems', 'Clean Code', 'Modern Architecture'][textIndex]}
          </div>
          <p className="mt-12 text-xl md:text-2xl text-neutral-500 tracking-wide animate-fadeIn" style={{ animationDelay: '0.6s' }}>
            Building scalable applications with modern technologies & best practices
          </p>

          {/* Developer Stats */}
          <div
            className="mt-16 animate-fadeIn flex justify-center gap-8"
            style={{ animationDelay: '0.8s' }}
          >
            {[
              { number: '4+', label: 'YEARS', color: 'text-blue-600' },
              { number: '50+', label: 'PROJECTS', color: 'text-green-500' },
              { number: '15+', label: 'CLIENTS', color: 'text-purple-500' }
            ].map((stat, index) => (
              <div key={stat.label} className="text-center group cursor-pointer">
                <div className={`text-3xl font-light ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                  {stat.number}
                </div>
                <div className="text-sm text-neutral-500 tracking-wider group-hover:text-neutral-700 transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button - FIXED SCROLL BEHAVIOR */}
          <div
            className="mt-12 transition-all duration-500"
            style={{
              opacity: heroVisibility,
              transform: `translateY(${(1 - heroVisibility) * 20}px)`
            }}
          >
            <button
              onClick={() => scrollToSection('work')}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-full text-sm tracking-widest hover:scale-105 hover:shadow-2xl transition-all duration-300 shadow-lg group"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <span className="flex items-center gap-1">
                VIEW MY WORK
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce"
          style={{ opacity: heroVisibility }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-blue-400 to-transparent" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center px-8 py-32 relative">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="grid md:grid-cols-2 gap-24">
            <div className="space-y-8">
              <div className="overflow-hidden">
                <h2 className="text-5xl md:text-7xl font-extralight tracking-tight animate-slideInOnScroll">
                  About Me
                </h2>
              </div>

              {/* Developer Avatar */}
              <div className="animate-fadeInOnScroll" style={{ animationDelay: '0.1s' }}>
                <div className="inline-block relative group">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-500 flex items-center justify-center text-white text-3xl shadow-xl transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    👨‍💻
                  </div>
                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg animate-pulse">
                    <Cpu size={16} className="text-white" />
                  </div>
                </div>
              </div>

              <div className="space-y-6 text-neutral-600 text-lg leading-relaxed animate-fadeInOnScroll" style={{ animationDelay: '0.2s' }}>
                <p>
                  I'm a <span className="text-blue-600 font-normal">full-stack developer</span> with expertise in building scalable web applications using modern technologies like <span className="text-green-600 font-normal">React, Node.js, and cloud platforms</span>.
                </p>
                <p>
                  With 4+ years of experience, I specialize in creating efficient, maintainable code and architecting systems that scale. I enjoy solving complex problems and turning ideas into production-ready applications.
                </p>
                <p>
                  When I'm not coding, I contribute to open-source projects and write technical articles about software architecture and best practices.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex gap-6 pt-8 animate-fadeInOnScroll" style={{ animationDelay: '0.4s' }}>
                {[
                  { icon: Github, href: '#' },
                  { icon: Linkedin, href: '#' },
                  { icon: Mail, href: 'mailto:hello@yadhukrishna.dev' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-blue-500 hover:border-blue-500 hover:text-white transition-all duration-300 hover:scale-110"
                    onMouseEnter={() => setCursorVariant('hover')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-12 animate-fadeInOnScroll" style={{ animationDelay: '0.3s' }}>
              {/* Tech Stack */}
              <div>
                <div className="text-sm tracking-widest text-neutral-400 mb-4">TECH STACK</div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { category: 'Frontend', tech: ['React', 'Next.js', 'TypeScript', 'Tailwind'] },
                    { category: 'Backend', tech: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB'] },
                    { category: 'DevOps', tech: ['Docker', 'AWS', 'CI/CD', 'Kubernetes'] },
                    { category: 'Tools', tech: ['Git', 'Figma', 'Jest', 'Webpack'] }
                  ].map((stack, index) => (
                    <div key={stack.category} className="space-y-3">
                      <div className="text-sm font-medium text-blue-600">{stack.category}</div>
                      <div className="space-y-2">
                        {stack.tech.map((tech) => (
                          <div
                            key={tech}
                            className="text-sm text-neutral-600 hover:text-blue-600 transition-colors cursor-pointer hover:translate-x-2 transition-transform"
                          >
                            {tech}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications & Achievements */}
              <div>
                <div className="text-sm tracking-widest text-neutral-400 mb-4">ACHIEVEMENTS</div>
                <div className="space-y-3">
                  {[
                    'AWS Certified Developer',
                    'Google Cloud Professional',
                    'Open Source Contributor',
                    'Tech Conference Speaker'
                  ].map((achievement, index) => (
                    <div
                      key={achievement}
                      className="flex items-center gap-3 text-sm text-neutral-600 hover:text-blue-600 transition-colors cursor-pointer group"
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-150 transition-transform" />
                      {achievement}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-8 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-extralight tracking-tight mb-6">
              Technical Skills
            </h2>
            <p className="text-xl text-neutral-500">
              Technologies I work with to build amazing applications
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: Code,
                title: 'Frontend Development',
                description: 'Building responsive, accessible, and performant user interfaces',
                skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GraphQL'],
                color: 'from-blue-500 to-cyan-600'
              },
              {
                icon: Server,
                title: 'Backend Development',
                description: 'Creating robust APIs and server-side applications',
                skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis'],
                color: 'from-green-500 to-emerald-600'
              },
              {
                icon: Database,
                title: 'DevOps & Cloud',
                description: 'Deploying and maintaining scalable infrastructure',
                skills: ['Docker', 'AWS', 'CI/CD', 'Kubernetes', 'Terraform'],
                color: 'from-purple-500 to-pink-600'
              }
            ].map((skill, index) => (
              <div
                key={skill.title}
                className="group p-8 rounded-2xl border border-neutral-200 hover:border-transparent hover:shadow-2xl transition-all duration-500 hover:scale-105"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <skill.icon size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-light mb-4">{skill.title}</h3>
                <p className="text-neutral-600 mb-6">{skill.description}</p>
                <div className="space-y-2">
                  {skill.skills.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm text-neutral-600 hover:text-blue-600 transition-colors cursor-pointer group"
                    >
                      <div className="w-1.5 h-1.5 bg-current rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-32 px-8 bg-neutral-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-24 overflow-hidden text-center">
            <h2 className="text-5xl md:text-7xl font-extralight tracking-tight animate-slideInOnScroll mb-6">
              Projects
            </h2>
            <p className="text-xl text-neutral-500 animate-fadeInOnScroll" style={{ animationDelay: '0.2s' }}>
              A showcase of my full-stack development work
            </p>
          </div>

          <div className="space-y-32">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group grid md:grid-cols-2 gap-12 items-start animate-fadeInOnScroll"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`order-2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                  <div className="text-sm tracking-widest text-neutral-400 mb-4">{project.year}</div>
                  <h3 className="text-4xl md:text-5xl font-light tracking-tight mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-600 transition-all duration-300">
                    {project.title}
                  </h3>
                  <div className="text-xl text-neutral-500 mb-6">{project.subtitle}</div>
                  <p className="text-neutral-600 leading-relaxed mb-8">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 border ${project.accentColor.replace('bg-', 'border-')} text-xs tracking-wider rounded-full hover:scale-105 transition-transform`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="group/btn inline-flex items-center gap-3 text-sm tracking-widest hover:gap-5 transition-all duration-300"
                    onMouseEnter={() => setCursorVariant('hover')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    VIEW PROJECT DETAILS
                    <ExternalLink size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
                <div className={`order-1 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                  <div
                    className={`aspect-[4/3] bg-gradient-to-br ${project.color} group-hover:scale-105 transition-all duration-500 relative overflow-hidden rounded-2xl shadow-xl cursor-pointer group`}
                    onClick={() => setSelectedProject(project)}
                    onMouseEnter={() => setCursorVariant('hover')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white text-2xl font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                        View Details
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center px-8 py-32 relative overflow-hidden">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="grid md:grid-cols-2 gap-24">
            <div className="overflow-hidden">
              <h2 className="text-6xl md:text-8xl font-extralight tracking-tight animate-slideInOnScroll mb-8">
                Let's Build<br />Together
              </h2>
              <p className="text-xl text-neutral-500 leading-relaxed animate-fadeInOnScroll" style={{ animationDelay: '0.2s' }}>
                Have a project in mind? Let's discuss how we can turn your ideas into reality with cutting-edge technology.
              </p>

              <div className="mt-12 space-y-6 text-sm tracking-wide animate-fadeInOnScroll" style={{ animationDelay: '0.4s' }}>
                <div>
                  <div className="text-neutral-400 mb-2">EMAIL</div>
                  <div className="text-lg text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">hello@yadhukrishna.dev</div>
                </div>
                <div>
                  <div className="text-neutral-400 mb-2">LOCATION</div>
                  <div className="text-lg">Mumbai, India 🇮🇳</div>
                </div>
                <div>
                  <div className="text-neutral-400 mb-2">AVAILABILITY</div>
                  <div className="text-lg">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></span>
                    Available for new projects
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-8 animate-fadeInOnScroll" style={{ animationDelay: '0.2s' }}>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-0 py-4 bg-transparent border-b-2 border-neutral-300 focus:border-blue-500 outline-none transition-colors text-lg hover:border-blue-300"
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-0 py-4 bg-transparent border-b-2 border-neutral-300 focus:border-blue-500 outline-none transition-colors text-lg hover:border-blue-300"
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                />
                <textarea
                  placeholder="Tell me about your project requirements"
                  rows="4"
                  className="w-full px-0 py-4 bg-transparent border-b-2 border-neutral-300 focus:border-blue-500 outline-none transition-colors resize-none text-lg hover:border-blue-300"
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                />
                <button
                  className="group mt-8 w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-full text-sm tracking-widest hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3"
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  SEND MESSAGE
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-12 border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-neutral-500">
          <div>© 2024 Yadhukrishna A. Built with React & Tailwind CSS</div>
          <div className="flex gap-8">
            {['Github', 'LinkedIn', 'Twitter', 'Blog'].map((platform) => (
              <a
                key={platform}
                href="#"
                className="hover:text-blue-600 transition-colors hover:scale-110 transition-transform"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                {platform}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slideInOnScroll {
          from {
            transform: translateY(60px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fadeInOnScroll {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInFromTop {
          from {
            transform: translateY(-30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes bounce-delayed {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes textRotate {
          0% {
            transform: translateY(100%);
            opacity: 0;
          }
          10% {
            transform: translateY(0);
            opacity: 1;
          }
          90% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(-100%);
            opacity: 0;
          }
        }

        .animate-slideUp {
          animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out both;
        }

        .animate-scaleIn {
          animation: scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .animate-slideInOnScroll {
          animation: slideInOnScroll 1s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .animate-fadeInOnScroll {
          animation: fadeInOnScroll 1s ease-out both;
        }

        .animate-slideInFromTop {
          animation: slideInFromTop 1s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
          animation-delay: 1s;
        }

        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
          animation-delay: 2s;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animate-bounce-delayed {
          animation: bounce-delayed 2s ease-in-out infinite;
          animation-delay: 0.3s;
        }

        .animate-textRotate {
          animation: textRotate 3s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default DeveloperPortfolio;