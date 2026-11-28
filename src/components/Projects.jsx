import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode, FaRobot, FaRocket, FaClock } from 'react-icons/fa';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const projectsData = [
    {
      id: 1,
      title: 'AI Resume Analyzer & Job Matcher',
      category: 'ml',
      desc: 'An AI-powered web application that analyzes resumes, extracts candidate skills, calculates ATS scores, and matches users with suitable job roles.',
      features: ['Resume Upload', 'ATS Score', 'Skill Extraction', 'Job Matching', 'Responsive UI'],
      tech: ['Python', 'Natural Language Processing', 'AI / LLM', 'HTML5', 'CSS3', 'JS'],
      github: 'https://github.com/Puja622007/ai-resume',
      demo: 'https://tubular-gelato-eea955.netlify.app/',
      badge: '🏆 Flagship Project',
      icon: <FaRobot className="text-blue-400" />
    },
    {
      id: 2,
      title: 'AI Medicine Safety Assistant',
      category: 'ml',
      desc: 'An AI-based healthcare assistant that provides medicine dosage guidance, drug interaction detection, and medication safety recommendations.',
      features: ['Drug Interaction Detection', 'Dosage Guidance', 'Medicine Information', 'User-Friendly Interface'],
      tech: ['Python', 'Machine Learning', 'HTML5', 'CSS3', 'JavaScript'],
      github: 'https://github.com/Puja622007/AI-Medicine-Safety-Assistant',
      demo: 'https://hilarious-monstera-454236.netlify.app',
      badge: 'Healthcare AI',
      icon: <FaCode className="text-purple-400" />
    },
    {
      id: 3,
      title: 'Future Interns Platform',
      category: 'web',
      desc: 'Upcoming software suite under construction, focusing on enterprise integrations, automated test pipelines, and real-time cloud data streams.',
      features: ['Automated Pipelines', 'Cloud Syncing', 'Interactive Dashboard', 'API Gateway'],
      tech: ['Next.js', 'Tailwind CSS', 'AWS services', 'Node.js', 'Express'],
      github: '#',
      demo: '#',
      badge: '⚡ Upcoming Project',
      isPlaceholder: true,
      icon: <FaRocket className="text-pink-400 animate-pulse" />
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="relative py-20 z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-3 tracking-tight">
              All Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
            <p className="text-sm text-gray-400 mt-4 max-w-md mx-auto">
              Explore my portfolio project repository. Use filters to narrow down the focus areas.
            </p>
          </motion.div>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center items-center gap-3 mb-12 flex-wrap">
          {[
            { name: 'All Work', value: 'all' },
            { name: 'Machine Learning & AI', value: 'ml' },
            { name: 'Full-Stack Web Dev', value: 'web' }
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${filter === tab.value ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md shadow-blue-500/10' : 'glass-panel border border-white/5 text-gray-400 hover:text-white'}`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Projects Grid Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className={`glass-panel border rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300 relative overflow-hidden ${project.isPlaceholder ? 'border-dashed border-purple-500/30 bg-purple-950/5' : 'border-white/5'}`}
              >
                {/* Background design blobs for placeholder */}
                {project.isPlaceholder && (
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-purple-500/10 rounded-full filter blur-xl animate-pulse" />
                )}

                <div>
                  {/* Badge & Icon Row */}
                  <div className="flex justify-between items-center mb-4">
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${project.isPlaceholder ? 'bg-purple-500/15 border-purple-500/20 text-purple-400' : 'bg-blue-500/10 border-blue-500/20 text-blue-400'}`}>
                      {project.badge}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                      {project.icon}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-bold text-lg text-white dark:text-white light:text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-400 light:text-gray-600 mb-6 leading-relaxed">
                    {project.desc}
                  </p>

                  {/* Features List */}
                  <div className="mb-6">
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">Key Features</h4>
                    <ul className="space-y-1.5">
                      {project.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-gray-300 dark:text-gray-300 light:text-gray-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500/60" />
                          {feat}
                        </li>
                      ))}
                      {project.features.length > 3 && (
                        <li className="text-[10px] text-gray-500 italic pl-3">
                          + {project.features.length - 3} more features
                        </li>
                      )}
                    </ul>
                  </div>
                </div>

                <div>
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.slice(0, 4).map((t, idx) => (
                      <span key={idx} className="text-[9px] font-semibold bg-white/5 border border-white/15 text-gray-400 px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-4">
                    {project.isPlaceholder ? (
                      <div className="flex items-center gap-1.5 text-xs text-purple-400 font-bold">
                        <FaClock size={12} className="animate-spin" style={{ animationDuration: '4s' }} /> In Development
                      </div>
                    ) : (
                      <>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors font-semibold"
                        >
                          <FaGithub size={14} /> GitHub Code
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 hover:underline transition-colors font-bold"
                        >
                          <FaExternalLinkAlt size={10} /> Live Demo
                        </a>
                      </>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
