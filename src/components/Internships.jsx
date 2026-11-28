import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaAws, FaGoogle, FaExternalLinkAlt, FaCertificate } from 'react-icons/fa';

export default function Internships() {
  const internshipData = [
    {
      role: 'Google AI-ML Virtual Internship',
      cohort: 'Cohort 13',
      icon: <FaGoogle className="text-red-400" />,
      color: 'border-red-500/20 text-red-400',
      bulletIcon: 'bg-red-500',
      duration: 'Virtual Experience',
      certificate: '/certificates/Google_AI_ML_Virtual_Internship.pdf',
      desc: 'Gained practical experience in Artificial Intelligence and Machine Learning concepts through real-world projects. Learned about model pipelines, data exploration, computer vision algorithms, and neural network tuning.'
    },
    {
      role: 'AWS Data Engineering Virtual Internship',
      cohort: 'Cohort 14',
      icon: <FaAws className="text-orange-400" />,
      color: 'border-orange-500/20 text-orange-400',
      bulletIcon: 'bg-orange-500',
      duration: 'Virtual Experience',
      certificate: '/certificates/AWS_Data_Engineering_Internship.pdf',
      desc: 'Learned cloud-based data engineering concepts and AWS services. Acquired hands-on understanding of data pipelining, database management using RDS, DynamoDB, S3 data lakes, and ETL processing workflows.'
    }
  ];

  return (
    <div className="w-full relative">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-purple-400">
          <FaBriefcase size={16} />
        </div>
        <h3 className="font-display font-bold text-xl sm:text-2xl text-white dark:text-white light:text-gray-900">
          Internships & Experience
        </h3>
      </div>

      {/* Timeline stem container */}
      <div className="relative border-l border-white/10 ml-4 pl-8 space-y-10">
        
        {internshipData.map((intern, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="relative"
          >
            {/* Timeline node dot */}
            <span className={`absolute -left-[41px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#080425] border-2 border-purple-500 shadow-md`}>
              <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
            </span>

            {/* Timeline content Card */}
            <div className="glass-panel border border-white/5 rounded-2xl p-6 hover:border-purple-500/20 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h4 className="font-display font-bold text-base sm:text-lg text-white dark:text-white light:text-gray-900 flex items-center gap-2">
                    {intern.role}
                  </h4>
                  <span className="text-sm text-purple-400 font-bold">{intern.cohort}</span>
                </div>
                {/* Year Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-400 self-start sm:self-center">
                  <FaCalendarAlt size={10} /> {intern.duration}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-400 light:text-gray-600 leading-relaxed mb-4">
                {intern.desc}
              </p>

              {/* Company Logo and Certificate Link */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-lg">
                    {intern.icon}
                  </div>
                  <span className="text-xs text-gray-400 font-mono">Industry Recognized Experience</span>
                </div>
                {intern.certificate && (
                  <a
                    href={intern.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-purple-500/30 text-xs font-semibold text-purple-400 hover:text-white transition-all hover:bg-white/10"
                  >
                    <FaCertificate size={11} /> View Certificate <FaExternalLinkAlt size={9} />
                  </a>
                )}
              </div>

            </div>
          </motion.div>
        ))}

      </div>
    </div>
  );
}
