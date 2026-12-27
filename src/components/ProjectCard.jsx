import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { GithubIcon } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';

const ProjectCard = ({ project }) => {
  const { language, isKhmer } = usePortfolio();
  const [imgSrc, setImgSrc] = useState(project.image);

  useEffect(() => {
    setImgSrc(project.image);
  }, [project.image]);

  const title = project.title?.[language] || project.title?.en || project.title;
  const description = project.description?.[language] || project.description?.en || project.description;
  const category = project.category?.[language] || project.category?.en || 'Project';

  const hasLiveLink = Boolean(
    project.liveLink && project.liveLink.trim() !== '' && project.liveLink.trim() !== '#'
  );
  const hasGithubLink = Boolean(
    project.githubLink && project.githubLink.trim() !== '' && project.githubLink.trim() !== '#'
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-2xl surface-card surface-card-hover overflow-hidden flex flex-col justify-between"
    >
      {/* Framed Preview Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200/70 dark:border-white/[0.06]">
        <img
          key={imgSrc}
          src={imgSrc}
          alt={title}
          onError={() => {
            if (project.fallbackImage && imgSrc !== project.fallbackImage) {
              setImgSrc(project.fallbackImage);
            }
          }}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Subtle Top/Bottom Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/35 dark:from-zinc-950/75 via-transparent to-zinc-950/10 dark:to-zinc-950/20 pointer-events-none" />

        {/* Top-Left Mono Index Badge */}
        {project.num && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-zinc-950/80 backdrop-blur-md border border-zinc-200/80 dark:border-white/[0.1] text-[11px] font-mono font-semibold text-zinc-800 dark:text-zinc-200 shadow-sm">
            {project.num}
          </div>
        )}

        {/* Top-Right Category Badge */}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-zinc-950/80 backdrop-blur-md border border-zinc-200/80 dark:border-white/[0.1] text-[10px] font-mono uppercase tracking-wider text-indigo-700 dark:text-indigo-300 shadow-sm">
          {category}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors font-heading leading-snug">
            {title}
          </h3>

          <p
            className={`mt-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-body line-clamp-3 leading-relaxed ${
              isKhmer ? 'leading-loose' : ''
            }`}
          >
            {description}
          </p>
        </div>

        {/* Footer: Tech Stack + Actions */}
        <div className="mt-6 pt-4 border-t border-zinc-200/70 dark:border-white/[0.06] space-y-4">
          {/* Tech Pills */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack?.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07] text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5">
            {hasLiveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors font-heading group/btn"
              >
                <span>{isKhmer ? 'មើលគេហទំព័រ' : 'Live Demo'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            )}

            {hasGithubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-white/[0.04] hover:bg-zinc-200/80 dark:hover:bg-white/[0.09] text-zinc-800 dark:text-zinc-200 text-xs font-semibold border border-zinc-200 dark:border-white/[0.1] hover:border-zinc-300 dark:hover:border-white/[0.2] transition-colors font-heading"
                title="View GitHub Repository"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>{isKhmer ? 'កូដប្រភព' : 'Source'}</span>
              </a>
            )}

            {!hasLiveLink && !hasGithubLink && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.06] text-[11px] font-mono text-zinc-500">
                <Lock className="w-3 h-3" />
                <span>{isKhmer ? 'ប្រព័ន្ធផ្ទៃក្នុង' : 'Internal Deployment'}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
