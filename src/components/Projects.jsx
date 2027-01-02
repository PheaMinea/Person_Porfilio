import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { projectsData } from '../data/projectsData';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const { t, isKhmer } = usePortfolio();
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: isKhmer ? 'ទាំងអស់' : 'All Projects' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
  ];

  const filteredProjects = projectsData.filter((project) => {
    if (filter === 'all') return true;
    const catEn = (project.category?.en || '').toLowerCase();
    if (filter === 'frontend') return catEn.includes('frontend');
    if (filter === 'backend')
      return catEn.includes('backend') || catEn.includes('full stack') || catEn.includes('full-stack');
    return true;
  });

  return (
    <section
      id="projects"
      className="py-20 md:py-28 relative overflow-hidden border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl space-y-3">
            <div className="section-eyebrow">
              <span>03</span>
              <span className="text-indigo-300 dark:text-zinc-600">/</span>
              <span>{t.projects.tag}</span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white font-heading tracking-tight ${
                isKhmer ? 'leading-relaxed' : 'leading-tight'
              }`}
            >
              {t.projects.heading}
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base font-body leading-relaxed">
              {t.projects.subtext}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100/90 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07] self-start lg:self-end">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 font-heading cursor-pointer ${
                  filter === item.id
                    ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 font-semibold shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 3-Column Modern Project Showcase Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
