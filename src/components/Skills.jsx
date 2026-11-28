import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCode, FaLaptopCode, FaServer, FaDatabase, 
  FaBrain, FaGitAlt, FaBook, FaUsers, FaCheckCircle 
} from 'react-icons/fa';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming',
      icon: <FaCode className="text-blue-400" />,
      skills: [
        { name: 'Java', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'C', level: 75 }
      ]
    },
    {
      title: 'Frontend',
      icon: <FaLaptopCode className="text-purple-400" />,
      skills: [
        { name: 'HTML & CSS', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'React', level: 80 },
        { name: 'Tailwind CSS', level: 85 }
      ]
    },
    {
      title: 'Backend & Database',
      icon: <FaServer className="text-pink-400" />,
      skills: [
        { name: 'Node.js & Express.js', level: 70 },
        { name: 'MySQL', level: 80 },
        { name: 'MongoDB (Learning)', level: 45 }
      ]
    },
    {
      title: 'AI & Machine Learning',
      icon: <FaBrain className="text-blue-500" />,
      skills: [
        { name: 'Artificial Intelligence', level: 75 },
        { name: 'Machine Learning', level: 70 }
      ]
    },
    {
      title: 'Tools & DevOps',
      icon: <FaGitAlt className="text-red-400" />,
      skills: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'VS Code', level: 90 }
      ]
    }
  ];

  const coreSubjects = [
    'Data Structures',
    'Object-Oriented Programming',
    'Database Management Systems'
  ];

  const softSkills = [
    'Communication',
    'Teamwork',
    'Problem Solving',
    'Adaptability',
    'Leadership'
  ];

  return (
    <section id="skills" className="relative py-20 z-10 scroll-mt-20">
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-purple-500/5 rounded-full filter blur-[100px] pointer-events-none" />
      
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
              Skills & Expertise
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
            <p className="text-sm text-gray-400 mt-4 max-w-md mx-auto">
              A comprehensive view of my technical knowledge, core subjects, developer toolsets, and soft skills.
            </p>
          </motion.div>
        </div>

        {/* Technical Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="glass-panel border border-white/5 rounded-2xl p-6 hover:border-blue-500/20 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-lg">
                  {category.icon}
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg text-white dark:text-white light:text-gray-900">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx}>
                    <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                      <span className="text-gray-300 dark:text-gray-300 light:text-gray-700">{skill.name}</span>
                      <span className="text-blue-400">{skill.level}%</span>
                    </div>
                    {/* Bar track */}
                    <div className="w-full h-1.5 bg-white/10 dark:bg-white/10 light:bg-black/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Side-by-Side: Core Subjects & Soft Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Core Subjects Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel border border-white/5 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-purple-400">
                <FaBook size={18} />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-white dark:text-white light:text-gray-900">
                Core Subjects
              </h3>
            </div>
            <div className="flex flex-col gap-3">
              {coreSubjects.map((sub, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white/5 dark:bg-white/5 light:bg-black/5 p-3 rounded-xl hover:scale-[1.02] hover:bg-white/10 transition-all duration-300">
                  <FaCheckCircle className="text-purple-500 shrink-0" />
                  <span className="text-sm font-semibold text-gray-200 dark:text-gray-200 light:text-gray-800">{sub}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel border border-white/5 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-blue-400">
                <FaUsers size={18} />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-white dark:text-white light:text-gray-900">
                Soft Skills & Strengths
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {softSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-600/10 dark:from-blue-500/10 dark:to-purple-600/10 light:from-blue-500/20 light:to-purple-600/20 text-blue-400 border border-blue-500/15 hover:border-purple-500/30 hover:scale-105 transition-all duration-300 font-semibold text-sm"
                >
                  ✨ {skill}
                </span>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
