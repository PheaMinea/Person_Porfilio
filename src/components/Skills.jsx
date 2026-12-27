import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

const Skills = () => {
  const { t, isKhmer } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? t.skills.categories
      : t.skills.categories.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      className="py-20 md:py-28 relative overflow-hidden border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div className="max-w-2xl space-y-3">
            <div className="section-eyebrow">
              <span>02</span>
              <span className="text-indigo-300 dark:text-zinc-600">/</span>
              <span>{t.skills.tag}</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white font-heading tracking-tight ${
                isKhmer ? 'leading-relaxed' : 'leading-tight'
              }`}
            >
              {t.skills.heading}
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base font-body leading-relaxed">
              {t.skills.subtext}
            </p>
          </div>

          {/* Interactive Domain Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-zinc-100/90 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07] self-start lg:self-end">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 font-heading cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 font-semibold shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {isKhmer ? 'ទាំងអស់' : 'All'}
            </button>
            {t.skills.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 font-heading cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 font-semibold shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {cat.id === 'languages'
                  ? isKhmer ? 'ភាសាកូដ' : 'Languages'
                  : cat.id === 'frontend'
                  ? 'Frontend'
                  : cat.id === 'backend'
                  ? 'Backend'
                  : cat.id === 'databases'
                  ? isKhmer ? 'ទិន្នន័យ' : 'Databases'
                  : isKhmer ? 'ឧបករណ៍' : 'Tools'}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Clean Borderless Editorial Rows (No Boxes) */}
        <div className="border-t border-zinc-200/80 dark:border-white/[0.08] divide-y divide-zinc-200/80 dark:divide-white/[0.08]">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, index) => {
              const IconComponent = categoryIcons[category.id] || Code2;
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start group"
                >
                  {/* Left: Category Label */}
                  <div className="md:col-span-4 flex items-center gap-3.5">
                    <span className="text-xs font-mono text-zinc-400 dark:text-zinc-600">
                      0{index + 1}
                    </span>
                    <IconComponent className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-white font-heading leading-snug">
                      {category.title}
                    </h3>
                  </div>

                  {/* Right: Clean Open Tech List */}
                  <div className="md:col-span-8 flex flex-wrap items-center gap-x-6 gap-y-3.5">
                    {category.skills.map((skillName) => {
                      const SkillIcon = skillIconMap[skillName];
                      return (
                        <div
                          key={skillName}
                          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-white transition-colors duration-200 font-heading cursor-default group/item"
                        >
                          {SkillIcon ? (
                            <SkillIcon className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/item:scale-110" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                          )}
                          <span>{skillName}</span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Skills;
