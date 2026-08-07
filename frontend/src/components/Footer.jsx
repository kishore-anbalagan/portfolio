import { motion } from 'framer-motion';
import { HiArrowUp } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { PORTFOLIO_CONFIG } from '../config';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-950 text-white py-12 relative overflow-hidden border-t border-gray-900">
      {/* Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-gray-900">
          
          {/* Brand Info (5 Cols) */}
          <div className="md:col-span-5 text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-sm">
                KA
              </div>
              <span className="text-xl font-bold text-white">
                {PORTFOLIO_CONFIG.personal.name}
              </span>
            </a>
            <p className="text-gray-400 text-sm max-w-sm">
              {PORTFOLIO_CONFIG.personal.title} crafting high-performance, modern web experiences.
            </p>
          </div>

          {/* Social Links (4 Cols) */}
          <div className="md:col-span-4 flex justify-center gap-4">
            <motion.a
              href={PORTFOLIO_CONFIG.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-900 hover:bg-blue-600 text-gray-400 hover:text-white rounded-xl transition-all"
              whileHover={{ scale: 1.15, y: -2 }}
              aria-label="GitHub"
            >
              <FaGithub className="text-lg" />
            </motion.a>

            <motion.a
              href={PORTFOLIO_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-900 hover:bg-blue-600 text-gray-400 hover:text-white rounded-xl transition-all"
              whileHover={{ scale: 1.15, y: -2 }}
              aria-label="LinkedIn"
            >
              <FaLinkedin className="text-lg" />
            </motion.a>

            <motion.a
              href={`mailto:${PORTFOLIO_CONFIG.personal.email}`}
              className="p-3 bg-gray-900 hover:bg-rose-600 text-gray-400 hover:text-white rounded-xl transition-all"
              whileHover={{ scale: 1.15, y: -2 }}
              aria-label="Email"
            >
              <FaEnvelope className="text-lg" />
            </motion.a>
          </div>

          {/* Back to Top (3 Cols) */}
          <div className="md:col-span-3 text-center md:text-right">
            <motion.button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-blue-600 text-gray-300 hover:text-white rounded-full font-semibold text-xs transition-all border border-gray-800"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <HiArrowUp className="text-sm" />
              <span>Back to Top</span>
            </motion.button>
          </div>

        </div>

        {/* Copyright Footer */}
        <div className="pt-8 text-center text-xs text-gray-500">
          <p>© {currentYear} {PORTFOLIO_CONFIG.personal.name}. All rights reserved.</p>
          <p className="mt-1">Built with React, Vite & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
