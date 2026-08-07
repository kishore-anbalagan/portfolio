import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiLocationMarker, HiPhone, HiClipboardCopy, HiCheck } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import { useContactForm } from '../hooks';
import { PORTFOLIO_CONFIG } from '../config';

const Contact = () => {
  const sectionRef = useRef(null);
  const [copiedField, setCopiedField] = useState(null);

  const {
    formData,
    handleChange,
    handleSubmit,
    loading,
    status,
    message,
  } = useContactForm();

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const socialLinks = [
    { name: 'GitHub', url: PORTFOLIO_CONFIG.social.github, icon: FaGithub, color: 'hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700' },
    { name: 'LinkedIn', url: PORTFOLIO_CONFIG.social.linkedin, icon: FaLinkedin, color: 'hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950' },
    { name: 'Email', url: `mailto:${PORTFOLIO_CONFIG.personal.email}`, icon: FaEnvelope, color: 'hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950' }
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 bg-gradient-to-b from-gray-50 via-white to-blue-50/40 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/50 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mt-3 mb-4">
            Contact <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-6"></div>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Have a project in mind, a question, or an opportunity? Feel free to reach out directly through the form below or via social media.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Contact Details & Socials (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <motion.div
              className="bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-gray-200/80 dark:border-gray-800"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Let's Connect
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-8">
                {PORTFOLIO_CONFIG.contact.description}
              </p>

              <div className="space-y-4">
                {/* Email Item */}
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/70 border border-gray-100 dark:border-gray-700/60 flex items-center justify-between group">
                  <div className="flex items-center gap-3.5 overflow-hidden">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center text-lg flex-shrink-0">
                      <HiMail />
                    </div>
                    <div className="truncate">
                      <p className="text-xs text-gray-400 font-semibold uppercase">Email</p>
                      <a href={`mailto:${PORTFOLIO_CONFIG.personal.email}`} className="text-xs sm:text-sm font-bold text-gray-800 dark:text-gray-200 hover:text-blue-600 truncate block">
                        {PORTFOLIO_CONFIG.personal.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(PORTFOLIO_CONFIG.personal.email, 'email')}
                    className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? <HiCheck className="text-emerald-500 text-lg" /> : <HiClipboardCopy className="text-lg" />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/70 border border-gray-100 dark:border-gray-700/60 flex items-center justify-between group">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-lg flex-shrink-0">
                      <HiPhone />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase">Phone</p>
                      <a href={`tel:${PORTFOLIO_CONFIG.personal.phone}`} className="text-xs sm:text-sm font-bold text-gray-800 dark:text-gray-200 hover:text-indigo-600 block">
                        {PORTFOLIO_CONFIG.personal.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(PORTFOLIO_CONFIG.personal.phone, 'phone')}
                    className="p-2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    title="Copy Phone"
                  >
                    {copiedField === 'phone' ? <HiCheck className="text-emerald-500 text-lg" /> : <HiClipboardCopy className="text-lg" />}
                  </button>
                </div>

                {/* Location Item */}
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/70 border border-gray-100 dark:border-gray-700/60 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-lg flex-shrink-0">
                    <HiLocationMarker />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase">Location</p>
                    <p className="text-xs sm:text-sm font-bold text-gray-800 dark:text-gray-200">
                      {PORTFOLIO_CONFIG.personal.location}
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>

            {/* Social Links Card */}
            <motion.div
              className="bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-gray-200/80 dark:border-gray-800"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <h4 className="text-base font-bold text-gray-900 dark:text-white mb-4">
                Follow & Connect
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social, idx) => {
                  const IconComp = social.icon;
                  return (
                    <motion.a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold text-sm transition-all border border-gray-200/60 dark:border-gray-700/60 ${social.color}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <IconComp className="text-lg" />
                      <span>{social.name}</span>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

          </div>

          {/* Right Column: Contact Form (7 Cols) */}
          <motion.div
            className="lg:col-span-7 bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-200/80 dark:border-gray-800"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Kishore"
                    className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Hi Kishore, I'd like to discuss a web project..."
                  className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                className={`w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 text-base transition-all ${
                  loading ? 'opacity-70 cursor-not-allowed' : ''
                }`}
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
              >
                <FaPaperPlane className="text-sm" />
                <span>{loading ? 'Sending Message...' : 'Send Message'}</span>
              </motion.button>

              {/* Status Banner */}
              {message && (
                <div
                  className={`p-4 rounded-xl text-center text-sm font-semibold ${
                    status === 'success'
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                  }`}
                >
                  {message}
                </div>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
