import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HiMail, HiLocationMarker } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { useContactForm } from '../hooks';
import { APP_CONSTANTS, PORTFOLIO_CONFIG } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const {
    formData,
    handleChange,
    handleSubmit,
    loading,
    status,
    errors,
    message,
  } = useContactForm();

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.from(sectionRef.current.querySelectorAll('.contact-item'), {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      },
      x: -100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
    });
  }, []);

  const socialLinks = [
    { name: 'GitHub', url: PORTFOLIO_CONFIG.social.github, icon: FaGithub, color: 'hover:text-gray-900 dark:hover:text-white' },
    { name: 'LinkedIn', url: PORTFOLIO_CONFIG.social.linkedin, icon: FaLinkedin, color: 'hover:text-blue-600' },
    { name: 'Twitter', url: PORTFOLIO_CONFIG.social.twitter, icon: FaTwitter, color: 'hover:text-blue-400' },
    { name: 'Email', url: `mailto:${PORTFOLIO_CONFIG.social.email}`, icon: FaEnvelope, color: 'hover:text-red-500' }
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900" style={{ zIndex: 5 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {PORTFOLIO_CONFIG.contact.description}
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div 
            className="contact-item bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl shadow-xl p-8 border border-gray-200 dark:border-gray-700"
            whileHover={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border rounded-lg focus:ring-2 focus:ring-primary dark:focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 dark:text-white ${
                    errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="Your Name"
              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border rounded-lg focus:ring-2 focus:ring-primary dark:focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 dark:text-white ${
                    errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="your.email@example.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary dark:focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 dark:text-white"
              {/* Message Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.02 }}
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border rounded-lg focus:ring-2 focus:ring-primary dark:focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none text-gray-900 dark:text-white ${
                    errors.message ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="Your message here..."
              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                className={`w-full px-6 py-4 bg-gradient-to-r from-primary to-blue-600 text-white rounded-lg font-medium relative overflow-hidden ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
              >
                <span className="relative z-10">
                  {loading ? APP_CONSTANTS.FORM.MESSAGES.LOADING : 'Send Message'}
                </span>
                {!loading && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.button>
              
              {/* Status Message */}
              {message && (
                <motion.p 
                  className={`text-center mt-4 ${
                    status === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {message>
              
              {formStatus && (
                <motion.p 
                  className="text-green-600 dark:text-green-400 text-center mt-4"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
            {/* Contact Information */}
            <motion.div 
              className="contact-item bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl shadow-xl p-8 border border-gray-200 dark:border-gray-700"
              whileHover={{ y: -5 }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Let's Connect</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities 
                to be part of your vision. {PORTFOLIO_CONFIG.contact.responseTime}
              </p>
              
              <div className="space-y-4">
                {/* Email */}
                <motion.a 
                  href={`mailto:${PORTFOLIO_CONFIG.personal.email}`}
                  className="flex items-center text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 transition-colors"
                  whileHover={{ x: 10 }}
                >
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-4">
                    <HiMail className="w-5 h-5 text-primary dark:text-blue-400" />
                  </div>
                  <span>{PORTFOLIO_CONFIG.personal.email}</span>
                </motion.a>
                
                {/* Location */}
                <motion.div 
                  className="flex items-center text-gray-700 dark:text-gray-300"
                  whileHover={{ x: 10 }}
                >
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-4">
                    <HiLocationMarker className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <span>{PORTFOLIO_CONFIG.personal.location}
                <motion.div 
                  className="flex items-center text-gray-700 dark:text-gray-300"
                  whileHover={{ x: 10 }}
                >
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-4">
                    <HiLocationMarker className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <span>City, Country</span>
                </motion.div>
              </div>
            </motion.div>
            
            {/* Social Links */}
            <motion.div 
              className="contact-item bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl shadow-xl p-8 border border-gray-200 dark:border-gray-700"
              whileHover={{ y: -5 }}
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Follow Me</h3>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300 ${social.color} transition-all duration-200`}
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={social.name}
                    >
                      <IconComponent className="w-6 h-6" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
