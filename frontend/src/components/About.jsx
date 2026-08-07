import { motion } from 'framer-motion';
import { FaCheckCircle, FaGraduationCap, FaDownload, FaAward, FaUniversity } from 'react-icons/fa';
import { PORTFOLIO_CONFIG } from '../config';

const About = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="relative py-24 bg-gradient-to-b from-indigo-50/60 via-white to-gray-50 dark:from-indigo-950/40 dark:via-gray-900 dark:to-gray-950">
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
            Discover My Background
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mt-3 mb-4">
            About <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Main Bio Card (7 Cols) */}
          <motion.div
            className="lg:col-span-7 bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-200/80 dark:border-gray-800 flex flex-col justify-between"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl font-bold">
                  <FaGraduationCap />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {PORTFOLIO_CONFIG.personal.name}
                  </h3>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {PORTFOLIO_CONFIG.personal.title}
                  </p>
                </div>
              </div>

              {/* Introduction */}
              <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
                {PORTFOLIO_CONFIG.about.introduction}
              </p>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed mb-8">
                {PORTFOLIO_CONFIG.about.description}
              </p>

              {/* Key Highlights List */}
              <div className="mb-8">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Key Strengths & Expertise
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PORTFOLIO_CONFIG.about.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700/60"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <FaCheckCircle className="text-emerald-500 text-lg flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                        {highlight}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Resume Download Action */}
            <div className="pt-6 border-t border-gray-100 dark:border-gray-800 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Want a copy of my resume?
              </span>
              <motion.a
                href={PORTFOLIO_CONFIG.personal.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 flex items-center gap-2 text-sm transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaDownload className="text-xs" />
                <span>View Full Resume</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Education & Certifications Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Education Card */}
            <motion.div
              className="bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl rounded-3xl p-6 sm:p-7 shadow-lg border border-gray-200/80 dark:border-gray-800"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center text-lg font-bold">
                  <FaUniversity />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                  Education
                </h4>
              </div>

              <div className="space-y-4">
                {PORTFOLIO_CONFIG.education.map((edu, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700/60">
                    <div className="flex justify-between items-start">
                      <h5 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">
                        {edu.institution}
                      </h5>
                      <span className="text-xs font-semibold px-2.5 py-1 bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-300 rounded-full">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 mt-1">
                      {edu.degree}
                    </p>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">
                      {edu.details}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Certifications Card */}
            <motion.div
              className="bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl rounded-3xl p-6 sm:p-7 shadow-lg border border-gray-200/80 dark:border-gray-800"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center text-lg font-bold">
                  <FaAward />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                  Certifications
                </h4>
              </div>

              <div className="space-y-3">
                {PORTFOLIO_CONFIG.certifications.map((cert, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 flex items-center gap-3">
                    <FaCheckCircle className="text-amber-500 text-base flex-shrink-0" />
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm">
                        {cert.title}
                      </p>
                      <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                        {cert.issuer} Verified
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
