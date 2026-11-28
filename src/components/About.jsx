import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCodeBranch, FaTrophy, FaLightbulb } from 'react-icons/fa';

export default function About() {
  const stats = [
    { icon: <FaGraduationCap className="text-blue-400" size={20} />, value: '98%', label: 'SSC Score', sub: 'Little Buds School' },
    { icon: <FaGraduationCap className="text-purple-400" size={20} />, value: '94%', label: 'Intermediate Score', sub: 'Narayana College' },
    { icon: <FaTrophy className="text-yellow-400" size={20} />, value: '1st', label: 'Hackathon Prize', sub: 'GDG TechSprint' },
    { icon: <FaCodeBranch className="text-pink-400" size={20} />, value: '7+', label: 'Certifications', sub: 'NPTEL, Deloitte, IBM' }
  ];

  return (
    <section id="about" className="relative py-20 z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-3 tracking-tight">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
            <p className="text-sm text-gray-400 mt-4 max-w-md mx-auto">
              Get to know my academic background, technical focus, and professional vision.
            </p>
          </motion.div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left: Image Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative w-72 sm:w-80 aspect-square group"
            >
              {/* Outer glowing border card */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500 to-purple-600 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
              
              {/* Frame Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden glass-panel border border-white/10 dark:border-white/10 light:border-black/10 p-2 shadow-2xl">
                <img 
                  src="/avatar.png" 
                  alt="Puja Sri Laxmi Priya Jakkapu" 
                  className="w-full h-full object-cover rounded-2xl grayscale-[20%] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/60 via-transparent to-transparent opacity-80" />
              </div>
            </motion.div>
          </div>

          {/* Right: Narrative text */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 text-[#8b5cf6] font-bold text-xs uppercase tracking-widest mb-3">
                <FaLightbulb /> Introduction
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white dark:text-white light:text-gray-900 mb-6">
                Undergraduate Student at Pragati Engineering College
              </h3>
              
              <div className="space-y-4 text-gray-400 dark:text-gray-400 light:text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a Computer Science and Engineering undergraduate at Pragati Engineering College with strong foundations in Java, Python, Web Development, Artificial Intelligence, and Data Structures.
                </p>
                <p>
                  I enjoy building AI-powered applications, solving challenging problems, and continuously learning new technologies. My focus lies at the intersection of robust backend servers, user-friendly frontend designs, and machine learning models.
                </p>
                <p>
                  My goal is to become a Software Development Engineer while contributing to impactful projects that combine AI and Full Stack Development. I active participate in local hackathons, open source repositories, and cloud-based workshops to test my boundaries.
                </p>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Stats Row Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-panel border border-white/5 rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center shadow-lg hover:shadow-blue-500/5 hover:border-blue-500/20 hover:scale-[1.03] transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-white dark:text-white light:text-gray-900 leading-tight mb-1">
                {stat.value}
              </span>
              <span className="text-xs font-bold text-gray-300 dark:text-gray-300 light:text-gray-700">
                {stat.label}
              </span>
              <span className="text-[10px] text-gray-500 mt-0.5">
                {stat.sub}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
