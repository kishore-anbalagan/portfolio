import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBrain, FaReact, FaNodeJs, FaDatabase, FaTools, FaCode, FaCheck } from 'react-icons/fa';
import { PORTFOLIO_CONFIG } from '../config';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categoryIcons = {
    ai: FaBrain,
    frontend: FaReact,
    backend: FaNodeJs,
    database: FaDatabase,
    tools: FaTools,
  };

  const filterTabs = [
    { label: 'All Tech', value: 'all' },
    { label: 'AI & Data Science', value: 'ai' },
    { label: 'Frontend', value: 'frontend' },
    { label: 'Backend', value: 'backend' },
    { label: 'Database & Cloud', value: 'database' },
    { label: 'Tools', value: 'tools' },
  ];

  const filteredSkills = activeCategory === 'all'
    ? PORTFOLIO_CONFIG.skills
    : PORTFOLIO_CONFIG.skills.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 bg-gradient-to-b from-gray-50 via-white to-blue-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/50 px-3 py-1 rounded-full">
            Technical Proficiency
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mt-3 mb-4">
            Skills & <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Technologies</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-6"></div>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit of AI models, machine learning frameworks, full-stack technologies, and engineering tools.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveCategory(tab.value)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === tab.value
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 scale-105'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {filteredSkills.map((category, index) => {
              const IconComponent = categoryIcons[category.category] || FaCode;
              return (
                <motion.div
                  key={index}
                  className="bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl rounded-3xl p-7 shadow-xl border border-gray-200/80 dark:border-gray-800 hover:shadow-2xl hover:border-blue-500/50 transition-all flex flex-col justify-between group"
                  whileHover={{ y: -8 }}
                >
                  <div>
                    {/* Header Badge */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center text-2xl shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
                        <IconComponent />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {category.title}
                        </h3>
                        <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                          {category.items.length} Technologies
                        </span>
                      </div>
                    </div>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-2.5">
                      {category.items.map((skill, skillIndex) => (
                        <motion.span
                          key={skillIndex}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gray-100/90 dark:bg-gray-800/90 hover:bg-blue-50 dark:hover:bg-blue-950/60 text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-300 rounded-xl text-xs sm:text-sm font-semibold border border-gray-200/60 dark:border-gray-700/60 transition-all"
                          whileHover={{ scale: 1.06 }}
                        >
                          <FaCheck className="text-blue-500 text-xs" />
                          <span>{skill}</span>
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Skills;
