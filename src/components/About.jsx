import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG } from '../config';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    gsap.from(sectionRef.current.querySelectorAll('.about-content'), {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
    });

    gsap.from(cardsRef.current.children, {
      scrollTrigger: {
        trigger: cardsRef.current,
        start: 'top 90%',
      },
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
    });
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800" style={{ zIndex: 5 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-blue-600 mx-auto"></div>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <motion.div 
            className="about-content bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-xl p-8 shadow-xl border border-gray-200 dark:border-gray-700"
            whileHover={{ y: -5, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
            transition={{ duration: 0.3 }}
          >
            {/* About Introduction */}
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              {PORTFOLIO_CONFIG.about.introduction}
            </p>
            
            {/* About Description */}
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {PORTFOLIO_CONFIG.about.description}
            </p>

            {/* Key Highlights */}
            <div ref={cardsRef} className="mt-8">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Key Highlights</h3>
                <ul className="space-y-2">
                  {PORTFOLIO_CONFIG.about.highlights.map((highlight, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-start text-gray-700 dark:text-gray-300"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className="text-primary dark:text-blue-400 mr-3 text-xl">✓</span>
                      {highlight}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
