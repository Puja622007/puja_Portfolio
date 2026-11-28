import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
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
    <footer className="relative z-10 glass-panel border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          {/* Brand & Intro */}
          <div>
            <h3 className="font-display font-bold text-lg text-white mb-2">
              Puja Sri Laxmi Priya <span className="text-gradient">Jakkapu</span>
            </h3>
            <p className="text-sm text-gray-400 max-w-xs mx-auto md:mx-0">
              Building intelligent, performant, and responsive applications with AI integrations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-3">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 max-w-sm">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => handleLinkClick(e, `#${link.toLowerCase()}`)}
                  className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-end">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-3">Connect With Me</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/Puja622007"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500 hover:scale-110 active:scale-95 transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/puja-jakkapu-015b9132a"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-500 hover:scale-110 active:scale-95 transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="https://leetcode.com/u/JakkapuPujaSri/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-yellow-500 hover:border-yellow-500 hover:scale-110 active:scale-95 transition-all duration-300"
                aria-label="LeetCode Profile"
              >
                <SiLeetcode size={16} />
              </a>
              <a
                href="https://www.hackerrank.com/profile/24A31A0515"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-green-500 hover:border-green-500 hover:scale-110 active:scale-95 transition-all duration-300"
                aria-label="HackerRank Profile"
              >
                <SiHackerrank size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/5 my-8" />

        {/* Copyright Area */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-center gap-4 text-xs text-gray-500">
          <p>© {currentYear} Puja Sri Laxmi Priya Jakkapu. All rights reserved.</p>
          <p>Designed & Developed with React + Tailwind + Framer Motion</p>
        </div>
      </div>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 hover:scale-110 active:scale-95 transition-all duration-300 border border-white/10 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Scroll to top"
      >
        <FaArrowUp size={16} />
      </button>
    </footer>
  );
}
