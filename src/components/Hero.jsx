import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaArrowRight, FaDownload } from 'react-icons/fa';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';

export default function Hero() {
  const roles = [
    'Computer Science Engineering Student',
    'Full Stack Web Developer',
    'AI & Machine Learning Enthusiast',
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const activeRole = roles[currentRoleIndex];
    
    const handleTyping = () => {
      if (!isDeleting) {
        // Typing letters
        setCurrentText(activeRole.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === activeRole) {
          // Wait at the end of typing
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        // Deleting letters
        setCurrentText(activeRole.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(500);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden z-10"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-blue-600/15 rounded-full filter blur-[80px] sm:blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-purple-600/15 rounded-full filter blur-[80px] sm:blur-[120px] pointer-events-none animate-pulse-slow delay-1000" />
      
      {/* Visual background Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-blue-500/20 text-xs font-semibold text-blue-400 mb-6 mx-auto lg:mx-0 shadow-lg shadow-blue-500/5">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                Available for Roles & Internships
              </div>
              
              <h1 className="font-display font-extrabold tracking-tight leading-[1.1] text-gray-100 dark:text-gray-100 light:text-gray-900 text-4xl sm:text-5xl md:text-6xl mb-4">
                Hi, I'm <span className="text-gradient drop-shadow-md">Puja Sri Laxmi Priya</span>
              </h1>
              
              {/* Typing Role Animation */}
              <div className="h-10 sm:h-12 mb-6">
                <p className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent inline-block">
                  {currentText}
                  <span className="w-1.5 h-6 bg-purple-400 ml-1 inline-block animate-pulse align-middle" />
                </p>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold font-display text-gray-300 dark:text-gray-300 light:text-gray-700 leading-snug mb-4">
                Building intelligent web applications powered by AI and modern web technologies.
              </h2>

              <p className="text-sm sm:text-base text-gray-400 dark:text-gray-400 light:text-gray-600 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                Computer Science and Engineering undergraduate passionate about Full Stack Development, Artificial Intelligence, Machine Learning, and solving real-world problems through innovative software solutions. Experienced in developing AI-powered applications, participating in hackathons, and completing industry-recognized internships.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <button
                onClick={() => handleScrollTo('projects')}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-500/20 hover:shadow-purple-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2"
              >
                View Projects <FaArrowRight size={12} />
              </button>
              
              <a
                href="https://drive.google.com/file/d/1ho5AMYKAH7jFW2lNyl8GnbfxWFlCSGm-/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl glass-panel border border-white/10 dark:border-white/10 light:border-black/10 hover:border-blue-500/40 text-white dark:text-white light:text-gray-800 font-bold text-sm tracking-wide hover:scale-105 active:scale-95 hover:bg-white/5 transition-all duration-300 flex items-center gap-2"
              >
                Download Resume <FaDownload size={12} />
              </a>

              <button
                onClick={() => handleScrollTo('contact')}
                className="px-6 py-3.5 rounded-2xl glass-panel border border-white/5 dark:border-white/5 light:border-black/5 hover:border-purple-500/30 text-gray-300 dark:text-gray-300 light:text-gray-600 font-bold text-sm tracking-wide hover:text-white hover:scale-105 active:scale-95 transition-all duration-300"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center justify-center lg:justify-start gap-5 text-gray-400"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Profiles:</span>
              <div className="flex gap-4">
                <a
                  href="https://github.com/Puja622007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-300 hover:scale-110"
                  aria-label="GitHub Profile"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/puja-jakkapu-015b9132a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors duration-300 hover:scale-110"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href="https://leetcode.com/u/JakkapuPujaSri/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-500 transition-colors duration-300 hover:scale-110"
                  aria-label="LeetCode Profile"
                >
                  <SiLeetcode size={18} />
                </a>
                <a
                  href="https://www.hackerrank.com/profile/24A31A0515"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-500 transition-colors duration-300 hover:scale-110"
                  aria-label="HackerRank Profile"
                >
                  <SiHackerrank size={18} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Hero Graphic Right */}
          <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="relative w-64 sm:w-80 h-64 sm:h-80"
            >
              {/* Outer spinning gradients */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 blur-sm animate-rotate-bg opacity-75" />
              <div className="absolute -inset-2 rounded-full bg-gradient-to-bl from-purple-500 to-pink-500 blur-md opacity-30 animate-pulse-slow" />
              
              {/* Dark inner base */}
              <div className="absolute inset-2 rounded-full bg-[#080425] flex items-center justify-center overflow-hidden border-2 border-white/10">
                {/* Custom avatar styling */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-purple-900/20 to-transparent z-10" />
                <svg viewBox="0 0 100 100" className="w-full h-full p-4 relative z-0 opacity-85 text-blue-400/90">
                  {/* Outer technological rings */}
                  <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" stroke-dasharray="8 4" stroke-width="0.75" className="animate-spin" style={{ animationDuration: '40s' }} />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#8b5cf6" stroke-dasharray="2 6" stroke-width="0.75" className="animate-spin" style={{ animationDuration: '20s' }} />
                  
                  {/* Cybernetic code grid */}
                  <g opacity="0.3" stroke="currentColor" stroke-width="0.25">
                    <line x1="10" y1="50" x2="90" y2="50" />
                    <line x1="50" y1="10" x2="50" y2="90" />
                    <circle cx="50" cy="50" r="20" fill="none" />
                  </g>

                  {/* Core initials logo */}
                  <text x="50%" y="55%" textAnchor="middle" fill="url(#hero-text-grad)" fontFamily="'Outfit', sans-serif" fontSize="24" fontWeight="800">PJ</text>
                  <defs>
                    <linearGradient id="hero-text-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60a5fa" />
                      <stop offset="100%" stopColor="#c084fc" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Little Floating floating items */}
              <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-xl glass-panel border border-blue-500/20 shadow-lg text-[10px] font-bold text-blue-400 animate-float flex items-center gap-1.5">
                🤖 AI / ML
              </div>
              <div className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-xl glass-panel border border-purple-500/20 shadow-lg text-[10px] font-bold text-purple-400 animate-float [animation-delay:2s] flex items-center gap-1.5">
                💻 Web Dev
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
