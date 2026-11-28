import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt, FaTimes, FaGlobe, FaAward } from 'react-icons/fa';

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);

  const certData = [
    {
      title: 'Programming in Java',
      issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
      code: 'NPTEL23CS49S493',
      date: '2023',
      details: 'Comprehensive certification covering Object-Oriented programming, multi-threading, applet programming, exception handling, and JDBC integrations.',
      link: 'https://drive.google.com/file/d/1LYst6c-J0Hf7lrjQ3EDNwWnJbhW3z0PI/view?usp=drivesdk'
    },
    {
      title: 'The Joy of Computing using Python',
      issuer: 'NPTEL',
      code: 'NPTEL23CS10S923',
      date: '2023',
      details: 'Algorithm design, data analysis packages, gaming libraries, standard cryptography techniques, and recursion models using Python.',
      link: 'https://drive.google.com/file/d/1HEDMP7lxqps_qNV3D0fKVwDLVgP_Yb4j/view?usp=drivesdk'
    },
    {
      title: 'Database Management Systems',
      issuer: 'NPTEL',
      code: 'NPTEL23CS82S814',
      date: '2023',
      details: 'Learned relational databases, SQL queries, normalization theories, transaction concurrency controls, indexing, and storage structures.',
      link: 'https://drive.google.com/file/d/19FPXTTYUKVvoNsQT965vRX19XjGzmXZt/view?usp=drivesdk'
    },
    {
      title: 'Introduction to Quantum Computing',
      issuer: 'Quantum Learning Initiative',
      code: 'QCI-74892-PJ',
      date: '2024',
      details: 'Introductory course on qubits, quantum gates, superposition, entanglement, and simple circuits simulated on quantum computer arrays.',
      link: 'https://drive.google.com/file/d/1ZLoVlLJUymtOUmavdsvDI272btQArzcV/view?usp=drivesdk'
    },
    {
      title: 'Deloitte Data Analytics Job Simulation',
      issuer: 'Deloitte (Forage)',
      code: 'DEL-DA-FORAGE-90',
      date: '2024',
      details: 'Simulated real-world client requests: data cleaning, analytical modeling, business dashboard creation, and strategic client presentation.',
      link: 'https://drive.google.com/file/d/1--4ZUm2LWv_CqFmuLgR_TRgdVgpllpmR/view?usp=drivesdk'
    },
    {
      title: 'IBM Enterprise Design Thinking Practitioner',
      issuer: 'IBM',
      code: 'IBM-EDT-PRAC-2024',
      date: '2024',
      details: 'Learned design thinking framework: user empathy mapping, ideation models, agile MVP creation, and client review loop structures.',
      link: 'https://drive.google.com/file/d/1evtcYasl52iZ9O5oDPkb6PfxlgEv_SW2/view?usp=drivesdk'
    },
    {
      title: 'HP AI for Beginners',
      issuer: 'Hewlett Packard Enterprise',
      code: 'HP-AI-BEG-748',
      date: '2024',
      details: 'Introduction to Artificial Intelligence paradigms, Machine Learning workflows, Neural Networks, and ethical guidelines in AI implementations.',
      link: 'https://drive.google.com/file/d/13Pr0kx6L2q0dsueYgxPkfmJxcRNg5e1t/view?usp=drivesdk'
    }
  ];

  return (
    <section id="certifications" className="relative py-20 z-10 scroll-mt-20">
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
              Certifications
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
            <p className="text-sm text-gray-400 mt-4 max-w-md mx-auto">
              Professional credentials, virtual simulation completions, and university-recognized certifications.
            </p>
          </motion.div>
        </div>

        {/* Certifications Grid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => setActiveCert(cert)}
              className="glass-panel border border-white/5 rounded-2xl p-6 cursor-pointer hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header Icon */}
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <FaCertificate size={18} />
                </div>
                
                {/* Title & Issuer */}
                <h3 className="font-display font-bold text-base text-white dark:text-white light:text-gray-900 group-hover:text-purple-400 transition-colors mb-2">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-400 dark:text-gray-400 light:text-gray-600 mb-4">
                  Issued by: <strong className="text-gray-300 dark:text-gray-300 light:text-gray-800">{cert.issuer}</strong>
                </p>
              </div>

              {/* Footer View Link */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-2">
                <span className="text-[9px] font-bold font-mono text-gray-500">ID: {cert.code.substring(0, 12)}...</span>
                <span className="text-xs text-blue-400 group-hover:underline flex items-center gap-1 font-semibold">
                  View Certificate <FaExternalLinkAlt size={9} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Credential Details Modal */}
        <AnimatePresence>
          {activeCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={() => setActiveCert(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="glass-panel border border-white/10 dark:border-white/10 light:border-black/10 max-w-md w-full rounded-3xl p-6 sm:p-8 relative shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveCert(null)}
                  className="absolute top-4 right-4 p-2 rounded-full glass-panel hover:bg-white/10 hover:text-white text-gray-400 transition-all"
                  aria-label="Close modal"
                >
                  <FaTimes size={14} />
                </button>

                {/* Modal Icon Badge */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-6 mx-auto">
                  <FaAward size={28} className="drop-shadow-[0_2px_4px_rgba(59,130,246,0.3)]" />
                </div>

                {/* Modal Title & Issuer */}
                <div className="text-center mb-6">
                  <h3 className="font-display font-extrabold text-xl text-white dark:text-white light:text-gray-900 leading-snug mb-2">
                    {activeCert.title}
                  </h3>
                  <p className="text-sm text-gray-400">
                    Credential from <strong className="text-blue-400">{activeCert.issuer}</strong>
                  </p>
                </div>

                {/* Details list */}
                <div className="space-y-4 text-left border-y border-white/5 py-4 mb-6">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-wider font-bold text-gray-500">Credential Details</h4>
                    <p className="text-xs text-gray-300 dark:text-gray-300 light:text-gray-700 mt-1 leading-relaxed">
                      {activeCert.details}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-wider font-bold text-gray-500">Issue Date</h4>
                      <p className="text-xs font-semibold text-white dark:text-white light:text-gray-950 mt-0.5">{activeCert.date}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-wider font-bold text-gray-500">Verification ID</h4>
                      <p className="text-xs font-mono font-semibold text-white dark:text-white light:text-gray-950 mt-0.5">{activeCert.code}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={() => setActiveCert(null)}
                    className="flex-1 py-3 rounded-xl border border-white/10 dark:border-white/10 light:border-black/10 text-xs font-bold text-gray-300 hover:bg-white/5 active:scale-95 transition-all"
                  >
                    Close Preview
                  </button>
                  <a
                    href={activeCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-xs font-bold text-center shadow-md shadow-blue-500/10 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    <FaExternalLinkAlt size={12} /> View Certificate
                  </a>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
