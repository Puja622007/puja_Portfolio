import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCheckCircle, FaAward, FaTrophy, FaMicrochip } from 'react-icons/fa';

export default function FeaturedProject() {
  const [atsScore, setAtsScore] = useState(0);
  const [activeTab, setActiveTab] = useState('skills');

  useEffect(() => {
    // Animate the ATS score circle count-up on mount / screen scroll
    const timer = setTimeout(() => {
      setAtsScore(87);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    { title: 'Resume Upload', desc: 'Accepts PDF & DOCX resumes, parsing raw text instantly.' },
    { title: 'ATS Score Calculation', desc: 'Grades resumes against specific job descriptions using modern ATS keyword checks.' },
    { title: 'Skill Extraction', desc: 'Identifies core programming languages, frameworks, and developer tools automatically.' },
    { title: 'AI Job Matching', desc: 'Recommends target career roles and identifies critical skill gaps.' },
  ];

  const technologies = ['Python', 'Natural Language Processing', 'AI / LLM', 'HTML5', 'CSS3', 'JavaScript'];

  return (
    <section id="featured-project" className="relative py-20 z-10 scroll-mt-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-3 tracking-tight">
              Featured Flagship Project
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
            <p className="text-sm text-gray-400 mt-4 max-w-lg mx-auto">
              Recruiters' choice: A award-winning application combining machine learning parsing models and intuitive full-stack web structure.
            </p>
          </motion.div>
        </div>

        {/* Large Flagship Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, type: 'spring' }}
          className="glass-panel border-gradient rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl shadow-purple-500/5 hover:shadow-purple-500/10 transition-all duration-500"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Project Details (Left) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              {/* Badges Row */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 dark:bg-blue-500/10 light:bg-blue-500/20 text-xs font-bold text-blue-400 border border-blue-500/20 shadow-md">
                  <FaTrophy className="text-yellow-500 animate-bounce" />
                  🏆 Featured Project
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 dark:bg-purple-500/10 light:bg-purple-500/20 text-xs font-bold text-purple-400 border border-purple-500/20 shadow-md">
                  <FaAward className="text-pink-500" />
                  GDG Hackathon Winner
                </span>
              </div>

              {/* Title & Desc */}
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white dark:text-white light:text-gray-900 mb-4 tracking-tight">
                AI Resume Analyzer & Job Matcher
              </h3>
              
              <p className="text-sm sm:text-base text-gray-300 dark:text-gray-300 light:text-gray-700 leading-relaxed mb-6">
                Developed an AI-powered web platform designed to analyze resumes, score them against industry guidelines, extract complex skills, and recommend targeted job matches. This project secured **First Prize** at the TechSprint Hackathon organized by GDG Pragati Engineering College.
              </p>

              {/* Key Features Bullet Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {features.map((feat, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start">
                    <FaCheckCircle className="text-blue-500 mt-1 shrink-0" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white dark:text-white light:text-gray-800">{feat.title}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-2.5 mb-8">
                {technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 dark:border-white/10 light:border-black/10 text-gray-300 dark:text-gray-300 light:text-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://github.com/Puja622007/ai-resume"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/40 text-white font-bold text-sm tracking-wide transition-all hover:bg-white/10 hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  <FaGithub size={16} /> GitHub Repository
                </a>
                <a
                  href="https://tubular-gelato-eea955.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2"
                >
                  <FaExternalLinkAlt size={12} /> Live Demo
                </a>
              </div>

            </div>

            {/* Dashboard Mockup (Right) */}
            <div className="lg:col-span-5 relative w-full h-[320px] sm:h-[380px] bg-slate-950/70 rounded-2xl border border-white/10 p-5 shadow-inner overflow-hidden flex flex-col">
              
              {/* Top window bar */}
              <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <a 
                  href="https://tubular-gelato-eea955.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-blue-400 hover:underline font-mono bg-white/5 px-3 py-0.5 rounded-md flex items-center gap-1.5"
                >
                  tubular-gelato-eea955.netlify.app
                  <FaExternalLinkAlt size={8} />
                </a>
                <FaMicrochip className="text-purple-500/60 animate-pulse" />
              </div>

              {/* Main App Content Dashboard Layout */}
              <div className="flex-1 grid grid-cols-12 gap-3 text-left">
                
                {/* Score Section */}
                <div className="col-span-5 flex flex-col items-center justify-center bg-white/5 rounded-xl border border-white/5 p-3 relative group">
                  <span className="text-[10px] text-gray-400 font-semibold mb-2">ATS Score</span>
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="40" cy="40" r="32" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        stroke="#3b82f6"
                        strokeWidth="6"
                        fill="transparent"
                        strokeDasharray={200}
                        strokeDashoffset={200 - (200 * atsScore) / 100}
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <span className="absolute text-sm font-extrabold text-white">{atsScore}%</span>
                  </div>
                  <span className="text-[9px] text-green-400 font-bold mt-2">Strong Match</span>
                </div>

                {/* Tabs & Details Section */}
                <div className="col-span-7 flex flex-col bg-white/5 rounded-xl border border-white/5 p-3">
                  <div className="flex gap-2 border-b border-white/5 pb-2 mb-2">
                    <button
                      onClick={() => setActiveTab('skills')}
                      className={`text-[10px] font-bold pb-0.5 transition-colors ${activeTab === 'skills' ? 'text-blue-400 border-b border-blue-400' : 'text-gray-500'}`}
                    >
                      Skills
                    </button>
                    <button
                      onClick={() => setActiveTab('jobs')}
                      className={`text-[10px] font-bold pb-0.5 transition-colors ${activeTab === 'jobs' ? 'text-blue-400 border-b border-blue-400' : 'text-gray-500'}`}
                    >
                      Matched Jobs
                    </button>
                  </div>

                  {activeTab === 'skills' ? (
                    <div className="flex flex-wrap gap-1.5 overflow-y-auto max-h-[140px] no-scrollbar">
                      {['Python', 'React.js', 'Java', 'Machine Learning', 'Data Structures', 'SQL', 'Git', 'Adaptability'].map((skill, i) => (
                        <span key={i} className="text-[8px] font-semibold bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
                          ✓ {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2 overflow-y-auto max-h-[140px] no-scrollbar font-sans">
                      {[
                        { title: 'Junior Data Scientist', score: '92%' },
                        { title: 'Python Web Developer', score: '88%' },
                        { title: 'Software Dev Intern', score: '85%' },
                      ].map((job, i) => (
                        <div key={i} className="flex justify-between items-center bg-white/5 p-1.5 rounded border border-white/5">
                          <span className="text-[9px] font-bold text-gray-300">{job.title}</span>
                          <span className="text-[8px] font-extrabold text-blue-400">{job.score}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom console output */}
                <div className="col-span-12 bg-black/40 rounded-lg border border-white/5 p-2.5 font-mono text-[9px]">
                  <div className="text-gray-500">// AI Recommendation</div>
                  <div className="text-purple-400 mt-1">
                    "Consider adding AWS/Cloud architecture tags to increase matched job roles by 14%."
                  </div>
                </div>

              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
