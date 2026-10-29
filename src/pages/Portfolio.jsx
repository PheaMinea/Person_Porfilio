import React, { useState } from 'react';
import { Sparkles, Layers, ExternalLink, Code2 } from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { projectsData } from '../data/projectsData';
import ProjectCard from '../components/ProjectCard';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Full-Stack Web' },
    { id: 'ai', label: 'AI & Desktop' },
  ];

  const filteredProjects = projectsData.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'web') return project.id === 'sc-academy';
    if (filter === 'ai') return project.id === 'movie-story-ai';
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-800 text-[#3B82F6] border border-slate-700">
          <Layers className="w-3.5 h-3.5" />
          Featured Work & Case Studies
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-4">
          Software & Web <span className="bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] bg-clip-text text-transparent">Portfolio</span>
        </h1>
        <p className="mt-4 text-slate-300 text-base sm:text-lg">
          Explore real-world software products, educational web platforms, and automated AI utilities built by Minea.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 active:scale-95 ${
              filter === cat.id
                ? 'bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white shadow-md shadow-blue-500/25'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid with ProjectCard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Additional GitHub Repository Callout (Pure White Container) */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-md">
            <GithubIcon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Looking for more code repositories and experiments?
            </h3>
            <p className="text-slate-600 text-sm mt-1">
              Check out my GitHub profile for open-source contributions, algorithms, and class demonstration scripts.
            </p>
          </div>
        </div>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-all active:scale-95 text-sm"
        >
          <span>Visit GitHub</span>
          <ExternalLink className="w-4 h-4 text-slate-500" />
        </a>
      </div>

    </div>
  );
};

export default Portfolio;
