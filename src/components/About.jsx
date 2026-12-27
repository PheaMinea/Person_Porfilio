import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, MonitorSmartphone, FolderCheck, HeartHandshake } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const cardContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const About = () => {
  const { t, isKhmer } = usePortfolio();

  const statIcons = [Code2, MonitorSmartphone, FolderCheck, HeartHandshake];

  return (
    <section
      id="about"
      className="py-20 md:py-28 relative overflow-hidden border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="section-eyebrow">
              <span>01</span>
              <span className="text-indigo-300 dark:text-zinc-600">/</span>
              <span>{t.about.tag}</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white font-heading tracking-tight ${
                isKhmer ? 'leading-relaxed' : 'leading-[1.18]'
              }`}
            >
              {t.about.heading}
            </h2>

            <div className="space-y-4">
              <p
                className={`text-zinc-600 dark:text-zinc-400 text-sm sm:text-base font-body leading-relaxed ${
                  isKhmer ? 'leading-loose' : ''
                }`}
              >
                {t.about.p1}
              </p>

              <p
                className={`text-zinc-600 dark:text-zinc-400 text-sm sm:text-base font-body leading-relaxed ${
                  isKhmer ? 'leading-loose' : ''
                }`}
              >
                {t.about.p2}
              </p>
            </div>

            <div className="pt-2">
              <a
                href="#skills"
                className={`inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-300 group transition-colors font-heading ${
                  isKhmer ? 'leading-relaxed' : ''
                }`}
              >
                <span>{t.about.explore}</span>
                <ArrowRight className="w-4 h-4 text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Structured 2x2 Bento Stat Grid */}
          <motion.div
            variants={cardContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.about.stats.map((card, index) => {
                const IconComponent = statIcons[index] || Code2;
                return (
                  <motion.div
                    key={index}
                    variants={cardItemVariants}
                    className="p-6 rounded-2xl surface-card surface-card-hover flex flex-col justify-between min-h-[175px] group"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-white/[0.04] border border-indigo-100 dark:border-white/[0.08] text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:bg-indigo-100 dark:group-hover:bg-indigo-500/15 group-hover:border-indigo-200 dark:group-hover:border-indigo-400/30 transition-all duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
                        0{index + 1}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-white font-heading leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 font-body leading-relaxed">
                        {card.subtitle}
                      </p>
                    </div>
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
