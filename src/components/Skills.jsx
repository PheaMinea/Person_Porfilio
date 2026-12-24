import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layers, Server, Database, Wrench } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { skillIconMap } from './TechIcons';

const categoryIcons = {
  languages: Code2,
  frontend: Layers,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const gridItemVariants = {
  hidden: { opacity: 0, y: 42, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
};

const Skills = () => {
  const { t, isKhmer } = usePortfolio();

  return (
    <section
      id="skills"
      className="py-16 md:py-24 relative bg-transparent transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-600 dark:text-violet-400 text-xs font-semibold tracking-wider uppercase mb-2.5">
            <span className="font-heading">{t.skills.tag}</span>
          </div>

          <h2
            className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white font-heading tracking-tight ${
              isKhmer ? 'leading-relaxed' : ''
            }`}
          >
            {t.skills.heading}
          </h2>

          <p
            className={`mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base font-body max-w-xl mx-auto ${
              isKhmer ? 'leading-relaxed' : 'leading-relaxed'
            }`}
          >
            {t.skills.subtext}
          </p>
        </motion.div>

        {/* Categorized Skills Grid */}
        <motion.div
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
        >
          {t.skills.categories.map((category, index) => {
            const IconComponent = categoryIcons[category.id] || Code2;
            const colSpanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <motion.div
                key={category.id}
                variants={gridItemVariants}
                whileHover={{ y: -8, scale: 1.025 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className={`${colSpanClass} p-5 sm:p-6 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 flex flex-col justify-between group`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl bg-violet-500/10 dark:bg-violet-500/15 border border-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-violet-500/20 transition-all duration-200">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <h3
                        className={`text-base font-semibold text-slate-900 dark:text-white font-heading ${
                          isKhmer ? 'leading-snug' : ''
                        }`}
                      >
                        {category.title}
                      </h3>
                      <span className="text-xs text-slate-600 dark:text-slate-400 font-body">
                        {category.skills.length} {isKhmer ? 'បច្ចេកវិទ្យា' : 'technologies'}
                      </span>
                    </div>
                  </div>

                  {/* Skills Badges inside Category */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skillName) => {
                      const SkillIcon = skillIconMap[skillName];
                      return (
                        <motion.div
                          key={skillName}
                          whileHover={{ scale: 1.03, y: -1.5 }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-violet-500/80 hover:text-violet-600 dark:hover:text-violet-400 hover:shadow-sm hover:shadow-violet-500/15 shadow-sm font-heading cursor-default group/badge"
                        >
                          {SkillIcon ? (
                            <SkillIcon className="w-3.5 h-3.5 shrink-0 transition-transform group-hover/badge:scale-110" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                          )}
                          <span>{skillName}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
