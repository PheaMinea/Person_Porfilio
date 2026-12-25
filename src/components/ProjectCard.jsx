import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';

export const projectItemVariants = {
  hidden: { opacity: 0, y: 42, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
};

const ProjectCard = ({ project }) => {
  const { language, isKhmer } = usePortfolio();
  const [imgSrc, setImgSrc] = useState(project.image);
  const cardRef = useRef(null);

  // Keep the displayed image in sync if this card receives another project.
  useEffect(() => {
    setImgSrc(project.image);
  }, [project.image]);

  // 3D Tilt Hover Physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Extract bilingual text with fallbacks
  const title = project.title?.[language] || project.title?.en || project.title;
  const description = project.description?.[language] || project.description?.en || project.description;
  const category = project.category?.[language] || project.category?.en || 'Project';

  const hasLiveLink = Boolean(project.liveLink && project.liveLink.trim() !== '');
  const hasGithubLink = Boolean(project.githubLink && project.githubLink !== '#' && project.githubLink.trim() !== '');

  return (
    <motion.div
      variants={projectItemVariants}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ y: -10, scale: 1.025 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      className="group rounded-2xl bg-[#f5f2ff]/90 dark:bg-slate-900/80 backdrop-blur-md border border-violet-200/70 dark:border-slate-800/80 overflow-hidden flex flex-col justify-between hover:border-violet-500/80 shadow-sm hover:shadow-[0_20px_45px_-10px_rgba(139,92,246,0.25)] transition-colors duration-300 relative"
    >
      {/* Thumbnail Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
        <img
          key={imgSrc}
          src={imgSrc}
          alt={title}
          onError={() => {
            if (project.fallbackImage && imgSrc !== project.fallbackImage) {
              setImgSrc(project.fallbackImage);
            }
          }}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Floating Number Badge Top-Left */}
        {project.num && (
          <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-lg bg-white/90 dark:bg-slate-950/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-[11px] font-mono font-bold text-violet-600 dark:text-violet-400 shadow-sm">
            {project.num}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-violet-100/35 dark:from-slate-900 via-transparent to-transparent opacity-60" />
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Category Pill / Label */}
          <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400 block mb-1 font-heading">
            {category}
          </span>

          {/* Card Title */}
          <h3
            className={`text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors font-heading ${
              isKhmer ? 'leading-snug' : ''
            }`}
          >
            {title}
          </h3>

          {/* Project Narrative */}
          <p
            className={`mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-body line-clamp-3 leading-relaxed ${
              isKhmer ? 'leading-relaxed' : ''
            }`}
          >
            {description}
          </p>
        </div>

        {/* Tech Stack Pills & Action CTAs */}
        <div className="mt-5 pt-4 border-t border-violet-100 dark:border-slate-800/80">
          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack?.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-md bg-violet-50/80 dark:bg-slate-800/80 border border-violet-100 dark:border-slate-700/60 text-[10px] sm:text-[11px] font-medium text-slate-700 dark:text-slate-300 font-body"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex items-center gap-3">
            {hasLiveLink ? (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-sm transition-colors font-heading group/btn"
              >
                <span>{isKhmer ? 'មើលគេហទំព័រ' : 'Live Platform'}</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
              </a>
            ) : null}

            {hasGithubLink ? (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-50 dark:bg-slate-800 hover:bg-violet-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold border border-violet-100 dark:border-slate-700 transition-colors font-heading"
                title="View GitHub Repository"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>{isKhmer ? 'កូដប្រភព' : 'Source'}</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
