import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github, FileText, Zap, Sparkles, MessageSquare, Calendar, CheckCircle, Globe, User, Building, Clock, Rocket } from 'lucide-react';

const Contact = ({ isDarkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [activeTab, setActiveTab] = useState('connect');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (formErrors[e.target.name]) {
      setFormErrors({
        ...formErrors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) errors.subject = 'Subject is required';
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();

    if (Object.keys(errors).length === 0) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        console.log('Form submitted:', formData);
        setFormSubmitted(true);
        setIsLoading(false);
        setFormData({ name: '', email: '', subject: '', message: '' });

        // Reset success message after 5 seconds
        setTimeout(() => setFormSubmitted(false), 5000);
      }, 1500);
    } else {
      setFormErrors(errors);
    }
  };

  // Stats animation
  const [stats, setStats] = useState({
    responseTime: 0,
    projectsCompleted: 0,
    satisfactionRate: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        responseTime: Math.min(prev.responseTime + 1, 24),
        projectsCompleted: Math.min(prev.projectsCompleted + 1, 50),
        satisfactionRate: Math.min(prev.satisfactionRate + 1, 98)
      }));
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const contactMethods = [
    {
      id: 'email',
      icon: Mail,
      title: 'Email',
      value: 'yadhukkurup@gmail.com',
      description: 'Quickest response time',
      color: 'from-blue-500 to-cyan-500',
      action: 'mailto:yadhukkurup@gmail.com'
    },
    {
      id: 'phone',
      icon: Phone,
      title: 'Phone',
      value: '+91 8943145045',
      description: 'Available 9AM - 6PM IST',
      color: 'from-green-500 to-emerald-500',
      action: 'tel:+918943145045'
    },
    {
      id: 'location',
      icon: MapPin,
      title: 'Location',
      value: 'Bangalore, India',
      description: 'Open to remote & hybrid',
      color: 'from-purple-500 to-pink-500',
      action: null
    }
  ];

  const projectTypes = [
    { type: 'Web Applications', icon: <Globe className="w-4 h-4" /> },
    { type: 'Enterprise Solutions', icon: <Building className="w-4 h-4" /> },
    { type: 'Government Portals', icon: <CheckCircle className="w-4 h-4" /> },
    { type: 'UI/UX Design', icon: <Sparkles className="w-4 h-4" /> }
  ];

  const availability = [
    { day: 'Mon-Fri', time: '9:00 AM - 6:00 PM', status: 'Available' },
    { day: 'Saturday', time: '10:00 AM - 2:00 PM', status: 'Limited' },
    { day: 'Sunday', time: 'Emergency Only', status: 'Resting' }
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-200/30'
          } animate-pulse`}></div>
        <div className={`absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl ${isDarkMode ? 'bg-purple-500/10' : 'bg-purple-200/30'
          } animate-pulse delay-1000`}></div>

        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 rounded-full ${isDarkMode ? 'bg-blue-500/30' : 'bg-blue-400/30'
                } animate-float`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md mb-4 animate-fadeIn">
            <MessageSquare className="w-4 h-4 text-blue-500" />
            <span className="text-blue-500 font-semibold text-sm">LET'S CREATE TOGETHER</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-4xl font-black bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent mb-4 animate-slideUp">
            GET IN TOUCH
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
            } animate-fadeIn`}>
            Ready to transform your ideas into exceptional digital experiences
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="flex justify-center mb-8">
          <div className={`inline-flex rounded-xl p-1 border backdrop-blur-md ${isDarkMode
            ? 'bg-gray-900/50 border-gray-800'
            : 'bg-white/50 border-gray-300'
            }`}>
            {[
              { id: 'connect', label: 'Connect', icon: MessageSquare },
              { id: 'collaborate', label: 'Collaborate', icon: Rocket },
              { id: 'schedule', label: 'Schedule', icon: Calendar }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 ${activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : isDarkMode
                    ? 'text-gray-400 hover:text-white hover:bg-gray-800'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="font-semibold text-sm">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Panel - Contact Methods & Stats */}
          <div className="lg:col-span-1 space-y-8">
            {/* Contact Methods */}
            <div className={`rounded-2xl p-6 border backdrop-blur-md ${isDarkMode
              ? 'bg-gray-900/50 border-gray-800'
              : 'bg-white/50 border-gray-200'
              }`}>
              <h3 className={`text-xl font-bold mb-6 flex items-center gap-3 ${isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                <Zap className="w-5 h-5 text-yellow-500" />
                Quick Connect
              </h3>

              <div className="space-y-4">
                {contactMethods.map((method) => (
                  <div
                    key={method.id}
                    className={`group relative overflow-hidden rounded-xl p-4 border transition-all duration-300 hover:scale-105 ${isDarkMode
                      ? 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                      : 'bg-gray-100/50 border-gray-300 hover:border-gray-400'
                      }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${method.color} flex items-center justify-center text-white flex-shrink-0`}>
                        <method.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold text-sm mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'
                          }`}>
                          {method.title}
                        </h4>
                        {method.action ? (
                          <a
                            href={method.action}
                            className={`block text-sm hover:text-blue-500 transition-colors ${isDarkMode ? 'text-blue-400' : 'text-blue-600'
                              }`}
                          >
                            {method.value}
                          </a>
                        ) : (
                          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                            {method.value}
                          </p>
                        )}
                        <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'
                          }`}>
                          {method.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <h4 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                  Connect on Social
                </h4>
                <div className="flex gap-3">
                  {[
                    { icon: Linkedin, href: 'https://linkedin.com/in/yadhu-krishna-aba3642208', color: 'blue' },
                    { icon: Github, href: '#', color: 'gray' },
                    { icon: FileText, href: '/resume.pdf', color: 'orange', label: 'Resume' }
                  ].map((social) => (
                    <a
                      key={social.color}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-lg flex items-center justify-center border transition-all duration-300 hover:scale-110 group ${isDarkMode
                        ? `bg-gray-800 border-gray-700 hover:border-${social.color}-500 hover:bg-${social.color}-500/20`
                        : `bg-gray-100 border-gray-300 hover:border-${social.color}-500 hover:bg-${social.color}-100`
                        }`}
                    >
                      <social.icon className={`w-4 h-4 transition-colors ${isDarkMode
                        ? `text-gray-400 group-hover:text-${social.color}-400`
                        : `text-gray-600 group-hover:text-${social.color}-500`
                        }`} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Performance Stats */}
            <div className={`rounded-2xl p-6 border backdrop-blur-md ${isDarkMode
              ? 'bg-gradient-to-br from-blue-500/10 to-purple-600/10 border-blue-500/20'
              : 'bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200'
              }`}>
              <h3 className={`text-lg font-bold mb-6 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                <Sparkles className="w-5 h-5 text-yellow-500" />
                My Performance
              </h3>

              <div className="space-y-4">
                {[
                  { label: 'Avg. Response Time', value: `${stats.responseTime} hours`, icon: Clock },
                  { label: 'Projects Completed', value: `${stats.projectsCompleted}+`, icon: CheckCircle },
                  { label: 'Client Satisfaction', value: `${stats.satisfactionRate}%`, icon: User }
                ].map((stat, index) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-gray-800/50' : 'bg-white/50'
                        }`}>
                        <stat.icon className={`w-4 h-4 ${index === 0 ? 'text-blue-500' :
                          index === 1 ? 'text-green-500' : 'text-purple-500'
                          }`} />
                      </div>
                      <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                        {stat.label}
                      </span>
                    </div>
                    <span className={`text-lg font-bold ${index === 0 ? 'text-blue-500' :
                      index === 1 ? 'text-green-500' : 'text-purple-500'
                      }`}>
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Interactive Form & Info */}
          <div className="lg:col-span-2">
            {/* Success Message */}
            {formSubmitted && (
              <div className={`mb-6 rounded-xl p-6 border backdrop-blur-md animate-fadeIn ${isDarkMode
                ? 'bg-green-500/10 border-green-500/20'
                : 'bg-green-50 border-green-200'
                }`}>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <div>
                    <h4 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                      Message Sent Successfully!
                    </h4>
                    <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                      Thank you for reaching out. I'll get back to you within 24 hours.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Contact Form */}
            <div className={`rounded-2xl overflow-hidden border backdrop-blur-md transition-all duration-300 ${isDarkMode
              ? 'bg-gray-900/50 border-gray-800'
              : 'bg-white/50 border-gray-200'
              }`}>
              <div className="p-6 border-b border-gray-700">
                <h3 className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                  Start a Conversation
                </h3>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                  Fill in the details and let's discuss your project requirements
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className={`block text-sm font-medium mb-2 flex items-center gap-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                      <User className="w-4 h-4" />
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-gray-500 text-sm ${isDarkMode
                        ? 'bg-gray-800 border-gray-700 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                        } ${formErrors.name ? 'border-red-500' : ''}`}
                      placeholder="John Doe"
                      required
                    />
                    {formErrors.name && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className={`block text-sm font-medium mb-2 flex items-center gap-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                      <Mail className="w-4 h-4" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-gray-500 text-sm ${isDarkMode
                        ? 'bg-gray-800 border-gray-700 text-white'
                        : 'bg-white border-gray-300 text-gray-900'
                        } ${formErrors.email ? 'border-red-500' : ''}`}
                      placeholder="john@example.com"
                      required
                    />
                    {formErrors.email && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="subject" className={`block text-sm font-medium mb-2 flex items-center gap-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                    <Building className="w-4 h-4" />
                    Project Type
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-gray-500 text-sm ${isDarkMode
                      ? 'bg-gray-800 border-gray-700 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                      } ${formErrors.subject ? 'border-red-500' : ''}`}
                    placeholder="e.g., Web Application, Enterprise Solution"
                    required
                  />
                  {formErrors.subject && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.subject}</p>
                  )}

                  {/* Project Type Suggestions */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {projectTypes.map((project) => (
                      <button
                        key={project.type}
                        type="button"
                        onClick={() => setFormData({ ...formData, subject: project.type })}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition-all duration-300 ${formData.subject === project.type
                          ? 'bg-blue-500 text-white border-blue-500'
                          : isDarkMode
                            ? 'bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600'
                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:border-gray-400'
                          }`}
                      >
                        {project.icon}
                        {project.type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="message" className={`block text-sm font-medium mb-2 flex items-center gap-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                    <MessageSquare className="w-4 h-4" />
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-300 placeholder-gray-500 text-sm ${isDarkMode
                      ? 'bg-gray-800 border-gray-700 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                      } ${formErrors.message ? 'border-red-500' : ''}`}
                    placeholder="Tell me about your project requirements, timeline, and budget..."
                    required
                  />
                  {formErrors.message && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full mt-8 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 group ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message & Start Project
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Availability Info */}

            {/* Call to Action */}
            <div className="mt-12 text-center">
              <div className={`inline-flex flex-col sm:flex-row items-center gap-6 p-8 rounded-2xl border backdrop-blur-md ${isDarkMode
                ? 'bg-gradient-to-r from-blue-500/10 to-purple-600/10 border-gray-800'
                : 'bg-gradient-to-r from-blue-100 to-purple-100 border-gray-300'
                }`}>
                <div className="text-left">
                  <h3 className={`text-xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Let's Build Something Extraordinary
                  </h3>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Whether it's a complex enterprise solution or a creative web application
                  </p>
                </div>
                <div className="flex gap-4">
                  <a
                    href="mailto:yadhukkurup@gmail.com"
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm"
                  >
                    Email Directly
                  </a>
                  <a
                    href="tel:+918943145045"
                    className={`px-6 py-3 border rounded-xl font-semibold hover:scale-105 transition-all duration-300 text-sm ${isDarkMode
                      ? 'border-gray-700 text-gray-300 hover:border-gray-600 hover:text-white'
                      : 'border-gray-300 text-gray-600 hover:border-gray-400 hover:text-gray-900'
                      }`}
                  >
                    Call Now
                  </a>
                </div>
              </div>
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

        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }

        .animate-slideUp {
          animation: slideUp 0.6s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Contact;