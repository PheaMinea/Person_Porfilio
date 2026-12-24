import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, MonitorSmartphone, FolderCheck, HeartHandshake } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const cardContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 42, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
};

const About = () => {
  const { t, isKhmer } = usePortfolio();

  const statIcons = [Code2, MonitorSmartphone, FolderCheck, HeartHandshake];

  return (
    <section
      id="about"
      className="py-16 md:py-24 relative bg-transparent transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Narrative with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-4 sm:space-y-5"
          >
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-600 dark:text-violet-400 text-xs font-semibold tracking-wider uppercase">
              <span className="font-heading">{t.about.tag}</span>
            </div>

            {/* Section Heading: Refined size */}
            <h2
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white font-heading tracking-tight ${
                isKhmer ? 'leading-relaxed' : 'leading-snug'
              }`}
            >
              {t.about.heading}
            </h2>

            {/* Paragraph 1 */}
            <p
              className={`text-slate-600 dark:text-slate-400 text-sm sm:text-base font-body leading-relaxed ${
                isKhmer ? 'leading-relaxed' : ''
              }`}
            >
              {t.about.p1}
            </p>

            {/* Paragraph 2 */}
            <p
              className={`text-slate-600 dark:text-slate-400 text-sm sm:text-base font-body leading-relaxed ${
                isKhmer ? 'leading-relaxed' : ''
              }`}
            >
              {t.about.p2}
            </p>

            {/* Explore Link */}
            <div className="pt-1">
              <motion.a
                href="#skills"
                whileHover={{ x: 4 }}
                className={`inline-flex items-center gap-2 text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 font-semibold text-sm group transition-colors font-heading ${
                  isKhmer ? 'leading-relaxed' : ''
                }`}
              >
                <span>{t.about.explore}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: 4 Stat Cards */}
          <motion.div
            variants={cardContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.about.stats.map((card, index) => {
                const IconComponent = statIcons[index] || Code2;
                return (
                  <motion.div
                    key={index}
                    variants={cardItemVariants}
                    whileHover={{ scale: 1.045, y: -8 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="p-5 sm:p-6 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 hover:border-violet-500/70 shadow-sm hover:shadow-lg hover:shadow-violet-500/10 cursor-default group transition-all duration-300"
                  >
                    {/* Violet Icon Container */}
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 dark:bg-violet-500/15 border border-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-3.5 group-hover:scale-110 group-hover:bg-violet-500/25 transition-all">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    {/* Card Title: Clean & Balanced */}
                    <h3
                      className={`text-base sm:text-lg font-semibold text-slate-900 dark:text-white font-heading ${
                        isKhmer ? 'leading-snug' : 'leading-snug'
                      }`}
                    >
                      {card.title}
                    </h3>

                    {/* Card Subtitle */}
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-body leading-relaxed">
                      {card.subtitle}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
