import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Sparkles, GraduationCap, Briefcase, Terminal, ExternalLink, ChevronRight, Check } from 'lucide-react';
import { projectsData, personalInfo } from '../data/projectsData';
import ProjectCard from '../components/ProjectCard';

const Home = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#2563EB]/15 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-[#8B5CF6]/15 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16">
        <div className="text-center max-w-3xl mx-auto">
          {/* Greeting Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs sm:text-sm font-medium text-slate-300 mb-8 backdrop-blur-sm animate-fade-in">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Open for Technical Collaborations & Opportunities</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            Hi, I'm <span className="bg-gradient-to-r from-[#2563EB] via-blue-400 to-[#8B5CF6] bg-clip-text text-transparent">Minea</span>
          </h1>

          {/* Subtitle / Role */}
          <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
            A <strong className="text-white font-semibold">3rd-year Information Technology student</strong> and{' '}
            <strong className="text-white font-semibold">ICT & Computer Skills Instructor</strong> at SC Academy. Specializing in high-performance React frontends, robust full-stack APIs, and generative AI systems.
          </p>

          {/* Action Accents: Royal Blue and Electric Violet Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] hover:from-[#1D4ED8] hover:to-[#7C3AED] shadow-xl shadow-blue-600/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 text-base"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 transition-all duration-200 hover:text-white hover:-translate-y-0.5 active:scale-95 text-base"
            >
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>

        {/* 60-30-10 Key Metrics & Highlights: Pure White Card Container */}
        <div className="mt-20">
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/50 border border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
              
              <div className="pt-4 sm:pt-0 sm:px-4 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-slate-900">3rd Year</h4>
                  <p className="text-sm text-slate-600 font-medium mt-0.5">IT Undergraduate Student</p>
                </div>
              </div>

              <div className="pt-6 sm:pt-0 sm:px-4 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#8B5CF6] flex items-center justify-center shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-slate-900">ICT Instructor</h4>
                  <p className="text-sm text-slate-600 font-medium mt-0.5">Teaching at SC Academy</p>
                </div>
              </div>

              <div className="pt-6 sm:pt-0 sm:px-4 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-slate-900">11+ Tech Skills</h4>
                  <p className="text-sm text-slate-600 font-medium mt-0.5">React, Tailwind, Node, Laravel</p>
                </div>
              </div>

              <div className="pt-6 sm:pt-0 sm:px-4 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#8B5CF6] flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-slate-900">2 Core Apps</h4>
                  <p className="text-sm text-slate-600 font-medium mt-0.5">Web Portal & Generative AI</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#8B5CF6] mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Selected Works</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Featured Projects & Systems
            </h2>
            <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-xl">
              Real-world software built with clean architectural patterns, modern design systems, and practical usability.
            </p>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B82F6] hover:text-[#8B5CF6] transition-colors"
          >
            <span>View All Projects</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Tech Stack & Core Competencies Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-100">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-[#2563EB]">
              Core Tech Stack
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
              Technologies & Frameworks I Build With
            </h3>
            <p className="text-slate-600 text-sm mt-2">
              From responsive frontend component design to resilient relational databases and backend APIs.
            </p>
          </div>

          {/* Skill Tag Cloud */}
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              'React JS',
              'Tailwind CSS',
              'Bootstrap',
              'Node.js',
              'Express.js',
              'PHP',
              'Laravel',
              'Python',
              'FastAPI',
              'MySQL',
              'SQL Server',
              'Git',
              'GitHub',
              'Postman',
              'VS Code'
            ].map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-50 text-slate-800 border border-slate-200 hover:border-[#8B5CF6] hover:text-[#2563EB] hover:bg-blue-50/50 transition-all duration-200 cursor-default shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#8B5CF6] transition-colors"
            >
              <span>Learn more about my background & teaching journey</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
