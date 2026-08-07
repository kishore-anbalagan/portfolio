import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaPaperPlane, FaCode, FaLaptopCode, FaMapMarkerAlt } from 'react-icons/fa';
import WebGLBackground from './WebGLBackground';
import { PORTFOLIO_CONFIG } from '../config';

const Hero = () => {
  const textRef = useRef(null);

  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-50 via-blue-50/40 to-indigo-50/60 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950/40 pt-28 pb-16">
      {/* WebGL Shining Stars & Dots Canvas Background */}
      <div className="absolute inset-0 z-0">
        <WebGLBackground />
      </div>

      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-400/20 dark:bg-blue-600/15 rounded-full filter blur-[120px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/20 dark:bg-indigo-600/15 rounded-full filter blur-[120px] pointer-events-none -z-10"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Text (Column 1 to 7) */}
          <motion.div
            ref={textRef}
            className="lg:col-span-7 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Pill */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-100/80 dark:bg-blue-900/50 border border-blue-200 dark:border-blue-700/60 text-blue-700 dark:text-blue-200 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for Full Stack Opportunities</span>
            </motion.div>

            {/* Greeting & Main Headline */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
              Hello, I'm <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">
                {PORTFOLIO_CONFIG.personal.name}
              </span>
            </motion.h1>

            {/* Subtitle / Role */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">
              <span className="flex items-center gap-2 text-indigo-600 dark:text-indigo-300">
                <FaLaptopCode className="text-blue-500 dark:text-blue-400" />
                {PORTFOLIO_CONFIG.personal.title}
              </span>
              <span className="text-gray-400 font-normal hidden sm:inline">•</span>
              <span className="text-gray-600 dark:text-gray-300 text-base sm:text-xl font-normal flex items-center gap-1">
                <FaMapMarkerAlt className="text-rose-500 text-sm" />
                {PORTFOLIO_CONFIG.personal.location}
              </span>
            </motion.div>

            {/* Bio Paragraph */}
            <motion.p variants={itemVariants} className="text-base sm:text-lg text-gray-700 dark:text-gray-200 leading-relaxed mb-8 max-w-2xl font-normal">
              {PORTFOLIO_CONFIG.personal.bio}
            </motion.p>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center mb-10">
              <motion.button
                onClick={() => scrollToSection('#projects')}
                className="px-7 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 flex items-center gap-2 text-base transition-all"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <FaCode className="text-lg" />
                <span>View Projects</span>
              </motion.button>

              <motion.a
                href={PORTFOLIO_CONFIG.personal.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl border border-gray-300 dark:border-gray-700 shadow-md flex items-center gap-2 text-base transition-all"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <FaDownload className="text-blue-500 dark:text-blue-400 text-sm" />
                <span>Get Resume</span>
              </motion.a>

              <motion.button
                onClick={() => scrollToSection('#contact')}
                className="px-6 py-3.5 bg-transparent hover:bg-blue-50 dark:hover:bg-gray-800/80 text-blue-600 dark:text-blue-300 font-semibold rounded-xl transition-colors flex items-center gap-2 text-base"
                whileHover={{ x: 3 }}
              >
                <FaPaperPlane className="text-sm" />
                <span>Contact Me</span>
              </motion.button>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200/80 dark:border-gray-800 max-w-xl">
              <div className="text-left">
                <p className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400">
                  {PORTFOLIO_CONFIG.personal.experienceYears}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-semibold">Years Experience</p>
              </div>
              <div className="text-left">
                <p className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  {PORTFOLIO_CONFIG.personal.completedProjects}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-semibold">Projects Built</p>
              </div>
              <div className="text-left">
                <p className="text-2xl sm:text-3xl font-extrabold text-cyan-600 dark:text-cyan-400">
                  100%
                </p>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-semibold">Commitment</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Profile Image ONLY (Column 8 to 12) */}
          <motion.div
            className="lg:col-span-5 flex justify-center relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative w-full max-w-sm">
              {/* Animated Glow Border */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 animate-tilt"></div>
              
              <div className="relative bg-white/90 dark:bg-gray-900/95 backdrop-blur-xl rounded-3xl p-3 shadow-2xl border border-gray-200/80 dark:border-gray-800">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-800 p-1">
                  <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-square flex items-center justify-center">
                    <img
                      src={PORTFOLIO_CONFIG.personal.profileImage}
                      alt={PORTFOLIO_CONFIG.personal.name}
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    {/* SVG Fallback Avatar */}
                    <div className="hidden absolute inset-0 bg-gradient-to-tr from-blue-900 via-indigo-900 to-slate-900 flex-col items-center justify-center text-center p-6">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white text-4xl font-extrabold shadow-lg mb-3">
                        KA
                      </div>
                      <h3 className="text-xl font-bold text-white">{PORTFOLIO_CONFIG.personal.name}</h3>
                      <p className="text-xs text-blue-300 mt-1">{PORTFOLIO_CONFIG.personal.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
