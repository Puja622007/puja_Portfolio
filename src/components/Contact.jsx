import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactInfo = [
    { icon: <FaEnvelope size={16} />, label: 'Email', value: 'pujajakkapu@gmail.com', href: 'mailto:pujajakkapu@gmail.com' },
    { icon: <FaPhone size={16} />, label: 'Phone', value: '+91 7386373875', href: 'tel:+917386373875' },
    { icon: <FaMapMarkerAlt size={16} />, label: 'Location', value: 'Kakinada, Andhra Pradesh, India', href: 'https://maps.google.com/?q=Kakinada,Andhra+Pradesh,India' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate sending network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Reset success state after a few seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-20 z-10 scroll-mt-20">
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-purple-600/5 rounded-full filter blur-[100px] pointer-events-none animate-pulse-slow" />
      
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
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
            <p className="text-sm text-gray-400 mt-4 max-w-md mx-auto">
              Have a project query, placement opportunity, or collaboration idea? Drop a line below!
            </p>
          </motion.div>
        </div>

        {/* Contact Info and Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info Sidepanel (Left 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel border border-white/5 rounded-2xl p-6 sm:p-8 space-y-8"
            >
              <h3 className="font-display font-bold text-xl text-white dark:text-white light:text-gray-900 mb-6">
                Contact Information
              </h3>

              {/* Info Items */}
              <div className="space-y-6">
                {contactInfo.map((info, idx) => (
                  <a
                    key={idx}
                    href={info.href}
                    target={idx === 2 ? '_blank' : undefined}
                    rel={idx === 2 ? 'noopener noreferrer' : undefined}
                    className="flex gap-4 items-center group transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-blue-400 flex items-center justify-center group-hover:bg-blue-500/10 group-hover:border-blue-500/20 group-hover:scale-110 transition-all duration-300">
                      {info.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">{info.label}</span>
                      <span className="text-sm font-semibold text-gray-200 dark:text-gray-200 light:text-gray-800 group-hover:text-blue-400 transition-colors">
                        {info.value}
                      </span>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Channels grid */}
              <div className="border-t border-white/5 pt-8 mt-6 text-left">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Or Find Me On</h4>
                <div className="flex gap-3">
                  {[
                    { icon: <FaGithub />, link: 'https://github.com/Puja622007', color: 'hover:text-white' },
                    { icon: <FaLinkedin />, link: 'https://www.linkedin.com/in/puja-jakkapu-015b9132a', color: 'hover:text-blue-400' },
                    { icon: <SiLeetcode />, link: 'https://leetcode.com/u/JakkapuPujaSri/', color: 'hover:text-yellow-500' },
                    { icon: <SiHackerrank />, link: 'https://www.hackerrank.com/profile/24A31A0515', color: 'hover:text-green-500' }
                  ].map((soc, idx) => (
                    <a
                      key={idx}
                      href={soc.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-xl glass-panel border border-white/5 flex items-center justify-center text-gray-400 hover:border-blue-500/30 hover:scale-105 active:scale-95 transition-all duration-300 ${soc.color}`}
                    >
                      {soc.icon}
                    </a>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>

          {/* Form Panel (Right 7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel border border-white/5 rounded-2xl p-6 sm:p-8 relative"
            >
              
              {/* Submission Loader / Success overlay */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0b0625]/90 rounded-2xl flex flex-col items-center justify-center z-10 px-6 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.5, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', damping: 12 }}
                      className="text-green-400 mb-4"
                    >
                      <FaCheckCircle size={60} className="drop-shadow-[0_4px_8px_rgba(34,197,94,0.3)]" />
                    </motion.div>
                    <h3 className="font-display font-bold text-xl text-white">Message Transmitted!</h3>
                    <p className="text-xs text-gray-400 mt-2 max-w-xs leading-relaxed">
                      Thank you! Your message was delivered successfully. Puja will reach back to you shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Contact Form Element */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="flex flex-col text-left">
                    <label className="text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter name"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-xs sm:text-sm text-white focus:outline-none focus:bg-white/10 transition-all duration-300 ${errors.name ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500/50'}`}
                    />
                    {errors.name && <span className="text-[10px] text-red-500 mt-1 font-semibold">{errors.name}</span>}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col text-left">
                    <label className="text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="email@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-xs sm:text-sm text-white focus:outline-none focus:bg-white/10 transition-all duration-300 ${errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500/50'}`}
                    />
                    {errors.email && <span className="text-[10px] text-red-500 mt-1 font-semibold">{errors.email}</span>}
                  </div>
                </div>

                {/* Subject field */}
                <div className="flex flex-col text-left">
                  <label className="text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Interview, Hackathon Team, Freelance Query..."
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-xs sm:text-sm text-white focus:outline-none focus:bg-white/10 transition-all duration-300 ${errors.subject ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500/50'}`}
                  />
                  {errors.subject && <span className="text-[10px] text-red-500 mt-1 font-semibold">{errors.subject}</span>}
                </div>

                {/* Message field */}
                <div className="flex flex-col text-left">
                  <label className="text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Message</label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Enter detailed message..."
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-xs sm:text-sm text-white focus:outline-none focus:bg-white/10 transition-all duration-300 resize-none ${errors.message ? 'border-red-500/50' : 'border-white/10 focus:border-blue-500/50'}`}
                  />
                  {errors.message && <span className="text-[10px] text-red-500 mt-1 font-semibold">{errors.message}</span>}
                </div>

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-500/10 hover:scale-102 active:scale-98 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane size={11} /> Send Message
                    </>
                  )}
                </button>
              </form>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
