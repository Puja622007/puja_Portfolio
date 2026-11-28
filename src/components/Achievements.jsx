import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaCalendarAlt, FaStar, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 z-10 scroll-mt-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-yellow-500/5 rounded-full filter blur-[100px] pointer-events-none" />
      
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
              Achievements
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto rounded-full" />
            <p className="text-sm text-gray-400 mt-4 max-w-md mx-auto">
              Milestones achieved through collaborative hackathons, projects, and design solutions.
            </p>
          </motion.div>
        </div>

        {/* Large Award Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-3xl mx-auto rounded-3xl glass-panel border border-yellow-500/20 p-6 sm:p-10 shadow-2xl hover:shadow-yellow-500/5 transition-all duration-300 group overflow-hidden"
        >
          {/* Glowing particle effect underlay */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-yellow-500/10 rounded-full filter blur-3xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
          
          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            
            {/* Trophy Illustration Container (Left) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-28 h-28 rounded-full bg-gradient-to-tr from-yellow-500/10 to-amber-500/20 border border-yellow-500/30 flex items-center justify-center text-yellow-500 shadow-lg shrink-0 group-hover:scale-105 transition-transform"
            >
              <FaTrophy size={48} className="drop-shadow-[0_4px_8px_rgba(234,179,8,0.3)]" />
            </motion.div>

            {/* Achievement text content (Right) */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/15 border border-yellow-500/20 text-xs font-bold text-yellow-500">
                  <FaStar size={10} /> 1st Prize Winner
                </div>
                <div className="flex items-center justify-center md:justify-start gap-1.5 text-xs text-gray-400 dark:text-gray-400 light:text-gray-600 font-semibold">
                  <FaCalendarAlt size={10} /> Pragati Engineering College
                </div>
              </div>

              <h3 className="font-display font-extrabold text-2xl text-white dark:text-white light:text-gray-900 mb-2 leading-tight">
                TechSprint Hackathon
              </h3>
              
              <p className="text-sm font-bold text-gray-300 dark:text-gray-300 light:text-gray-700 mb-4">
                Organized by Google Developer Groups (GDG) Pragati Engineering College
              </p>

              <div className="bg-white/5 dark:bg-white/5 light:bg-black/5 rounded-2xl p-4 border border-white/5 dark:border-white/5 light:border-black/5">
                <span className="text-[10px] uppercase tracking-wider font-bold text-yellow-500">Winning Project:</span>
                <p className="text-sm font-bold text-white dark:text-white light:text-gray-950 mt-1">
                  AI Resume Analyzer & Job Matcher Platform
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-400 light:text-gray-600 mt-1 mb-3 leading-relaxed">
                  Engineered the parsing script and automated matched score models, competing against 30+ engineering candidate groups.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-2 border-t border-white/5">
                  <a
                    href="https://tubular-gelato-eea955.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 text-xs font-bold transition-all"
                  >
                    <FaExternalLinkAlt size={10} /> Open Winning Demo
                  </a>
                  <a
                    href="https://github.com/Puja622007/ai-resume"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 text-xs font-bold transition-all border border-white/10"
                  >
                    <FaGithub size={12} /> View Repository
                  </a>
                </div>
              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
