import React from 'react';
import { Calendar, Award, GraduationCap, Briefcase, MapPin } from 'lucide-react';

const About = ({ isDarkMode }) => {
  const timeline = [
    {
      year: "2024 - Present",
      title: "Software Developer",
      company: "Centre for e-Governance",
      location: "Govt of Karnataka, Bangalore",
      icon: Briefcase,
      color: "from-green-500 to-cyan-500",
      achievements: [
        "Karnataka AI CELL Platform",
        "Nirantara Application Dynamic Dashboard",
        "Facial Screening Attandance Management"
      ]
    },
    {
      year: "2024 - 2025",
      title: ".Net Developer",
      company: "Directorate of Electronic Delivery of Citizen Services",
      location: "Govt of Karnataka, Bangalore",
      icon: Briefcase,
      color: "from-blue-500 to-cyan-500",
      achievements: [
        "Sindhutva Caste Validation Dashboard",
        "Asset Management Portal",
        "Multiple MIS Reports & DBT Modules"
      ]
    },
    {
      year: "2023 - 2024",
      title: "Software Developer",
      company: "EpicMinds IT Pvt. Ltd.",
      location: "Bangalore",
      icon: Briefcase,
      color: "from-purple-500 to-pink-500",
      achievements: [
        "Project Oversight Web Portal",
        "SDMS Delaware Portal",
        "UI/UX Design & Development"
      ]
    },
    {
      year: "2021 - 2022",
      title: "Software Engineer Trainee",
      company: "Motherson Technology Services LTD",
      location: "Bangalore",
      icon: Briefcase,
      color: "from-green-500 to-emerald-500",
      achievements: [
        "Factory Analytics Solutions",
        "IKnown Portal for Employee Management",
        "IoT Project Management"
      ]
    },
    {
      year: "2016 - 2020",
      title: "B.Tech Computer Science",
      company: "Ponnaiyah Ramajayam Institute of Science & Technology, Thanjavur",
      location: "CGPA: 7.17",
      icon: GraduationCap,
      color: "from-orange-500 to-red-500",
      achievements: [
        "Project: Facial Expression Recognition using CNN",
        "Computer Science & Engineering"
      ]
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl md:text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
            ABOUT ME
          </h2>
          <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
            Passionate developer with 3+ years of experience building enterprise-grade applications
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Personal Info */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className={`rounded-2xl p-6 border backdrop-blur-md hover:border-gray-700 transition-all duration-300 ${
              isDarkMode 
                ? 'bg-gray-900/50 border-gray-800' 
                : 'bg-white/50 border-gray-200'
            }`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg">
                  YK
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Yadhukrishna A
                  </h3>
                  <p className="text-blue-500 text-sm">Full-Stack Developer</p>
                  <div className={`flex items-center gap-1.5 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mt-0.5`}>
                    <MapPin size={12} />
                    Bangalore, India
                  </div>
                </div>
              </div>
              
              <p className={`text-sm leading-relaxed mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Dedicated software developer specializing in creating scalable web applications for government 
                and corporate sectors. Passionate about turning complex problems into elegant solutions.
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs">
                {[
                  { number: "3+", label: "Years Exp", color: "blue-500" },
                  { number: "15+", label: "Projects", color: "purple-500" },
                  { number: "5+", label: "Technologies", color: "green-400" },
                  { number: "3", label: "Companies", color: "cyan-500" }
                ].map((stat, index) => (
                  <div 
                    key={index}
                    className={`rounded-lg p-3 text-center transition-colors ${
                      isDarkMode 
                        ? 'bg-gray-800/50 hover:bg-gray-800' 
                        : 'bg-gray-100/50 hover:bg-gray-200'
                    }`}
                  >
                    <div className={`text-lg font-bold text-${stat.color} mb-0.5`}>
                      {stat.number}
                    </div>
                    <div className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certification */}
            <div className={`bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-6 border backdrop-blur-md hover:border-blue-500/40 transition-all duration-300 ${
              isDarkMode 
                ? 'border-blue-500/20' 
                : 'border-blue-300'
            }`}>
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
                  isDarkMode 
                    ? 'bg-blue-500/20 border-blue-500/30' 
                    : 'bg-blue-100 border-blue-200'
                }`}>
                  <Award className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Certification
                </h3>
              </div>
              
              <div className={`rounded-lg p-3 border ${isDarkMode 
                ? 'bg-gray-900/50 border-gray-800' 
                : 'bg-white/50 border-gray-200'
              }`}>
                <h4 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-1 text-sm`}>
                  Angular - The Complete Guide
                </h4>
                <p className="text-blue-500 text-xs mb-1">2023 Edition • Udemy</p>
                <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Certificate No: UC-1ab73fee-6234-4c2c-8f99-7a3639caab66
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Timeline */}
          <div className="space-y-6">
            <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              Career Journey
            </h3>
            
            <div className="space-y-6 relative">
              {/* Timeline line */}
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>
              
              {timeline.map((item, index) => (
                <div key={index} className="relative flex items-start gap-4 group">
                  {/* Timeline dot */}
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 relative z-10 group-hover:scale-110 transition-transform duration-300 shadow`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Content */}
                  <div className={`flex-1 rounded-xl p-4 border backdrop-blur-md group-hover:border-gray-700 transition-all duration-300 group-hover:scale-[1.02] ${
                    isDarkMode 
                      ? 'bg-gray-900/50 border-gray-800' 
                      : 'bg-white/50 border-gray-200'
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-2">
                      <div>
                        <h4 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.title}
                        </h4>
                        <p className="text-blue-500 font-medium text-sm">{item.company}</p>
                        <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {item.location}
                        </p>
                      </div>
                      <div className={`flex items-center gap-1.5 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} ${
                        isDarkMode ? 'bg-gray-800' : 'bg-gray-100'
                      } px-2 py-1 rounded-full`}>
                        <Calendar size={12} />
                        {item.year}
                      </div>
                    </div>
                    
                    <ul className="space-y-1.5">
                      {item.achievements.map((achievement, idx) => (
                        <li key={idx} className={`flex items-start gap-2 text-sm ${
                          isDarkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;