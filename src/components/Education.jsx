import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaStar } from 'react-icons/fa';

export default function Education() {
  const educationData = [
    {
      degree: 'Bachelor of Technology (Computer Science & Engineering)',
      institution: 'Pragati Engineering College',
      duration: '2024 – 2028',
      score: 'Pursuing',
      details: 'Focusing on core Computer Science disciplines, Data Structures and Algorithms, Object-Oriented Programming, and advanced artificial intelligence structures.'
    },
    {
      degree: 'Intermediate (MPC)',
      institution: 'Narayana Junior College',
      duration: '2022 – 2024',
      score: '94%',
      details: 'Completed higher secondary education majoring in Mathematics, Physics, and Chemistry (MPC).'
    },
    {
      degree: 'SSC (10th Grade)',
      institution: 'Little Buds EM School',
      duration: '2021 – 2022',
      score: '98%',
      details: 'Graduated secondary school with excellent marks, laying down strong academic foundations.'
    }
  ];

  return (
    <div className="w-full relative">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-blue-400">
          <FaGraduationCap size={18} />
        </div>
        <h3 className="font-display font-bold text-xl sm:text-2xl text-white dark:text-white light:text-gray-900">
          Education Timeline
        </h3>
      </div>

      {/* Timeline stem container */}
      <div className="relative border-l border-white/10 ml-4 pl-8 space-y-10">
        
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="relative"
          >
            {/* Timeline node dot */}
            <span className="absolute -left-[41px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#080425] border-2 border-blue-500 shadow-md">
              <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            </span>

            {/* Timeline content Card */}
            <div className="glass-panel border border-white/5 rounded-2xl p-6 hover:border-blue-500/20 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h4 className="font-display font-bold text-base sm:text-lg text-white dark:text-white light:text-gray-900">
                    {edu.degree}
                  </h4>
                  <span className="text-sm text-blue-400 font-bold">{edu.institution}</span>
                </div>
                {/* Year Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-400 self-start sm:self-center">
                  <FaCalendarAlt size={10} /> {edu.duration}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-400 light:text-gray-600 leading-relaxed mb-4">
                {edu.details}
              </p>

              {/* Status / Score Tag */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-blue-500/20 text-xs font-extrabold text-blue-400">
                <FaStar size={11} className="text-yellow-500" />
                <span>Score / Status: <strong className="text-white ml-0.5">{edu.score}</strong></span>
              </div>

            </div>
          </motion.div>
        ))}

      </div>
    </div>
  );
}
