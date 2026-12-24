import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { projectsData } from '../data/projectsData';
import ProjectCard from './ProjectCard';

const projectContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const Projects = () => {
  const { t, isKhmer } = usePortfolio();

  return (
    <section
      id="projects"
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
            <span className="font-heading">{t.projects.tag}</span>
          </div>

          <h2
            className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white font-heading tracking-tight ${
              isKhmer ? 'leading-relaxed' : 'leading-tight'
            }`}
          >
            {t.projects.heading}
          </h2>

          <p
            className={`mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base font-body max-w-xl mx-auto ${
              isKhmer ? 'leading-relaxed' : 'leading-relaxed'
            }`}
          >
            {t.projects.subtext}
          </p>
        </motion.div>

        {/* 3-Column Grid of Project Cards (Separated Data & Component) */}
        <motion.div
          variants={projectContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
