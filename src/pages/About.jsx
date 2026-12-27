import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Briefcase, Code2, Database, Wrench, HeartHandshake, CheckCircle2, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/projectsData';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-800 text-[#8B5CF6] border border-slate-700">
          Get to Know Me
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-4">
          About <span className="bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] bg-clip-text text-transparent">Minea</span>
        </h1>
        <p className="mt-4 text-slate-300 text-base sm:text-lg">
          IT Student, Software Developer, and ICT & Computer Skills Instructor at SC Academy.
        </p>
      </div>

      {/* Main Narrative Card: Pure White Container for contrast */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl shadow-black/50 border border-slate-100 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-5">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-[#2563EB]">
              My Story & Purpose
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Bridging modern software engineering with hands-on technical instruction.
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              I am currently a <strong>3rd-year Information Technology student</strong> deeply passionate about building scalable, user-centric web applications and AI-integrated workflows. In addition to my academic studies, I serve as an <strong>ICT & Computer Skills Instructor at SC Academy</strong>.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Teaching at SC Academy allows me to refine my deep understanding of computer fundamentals, communicate complex architectural concepts with clarity, and empower emerging learners with practical digital fluency. When building software, I bring that same clarity, empathy, and discipline to code quality, interface design, and systems architecture.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] shadow-md shadow-blue-500/20 hover:shadow-lg transition-all"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <span>Full Resume & Skills</span>
              </Link>
            </div>
          </div>

          {/* Quick Snapshot Card */}
          <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Quick Facts
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-700">
                <GraduationCap className="w-5 h-5 text-[#2563EB] shrink-0" />
                <span>3rd-Year IT Undergraduate</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <Briefcase className="w-5 h-5 text-[#8B5CF6] shrink-0" />
                <span>ICT Instructor @ SC Academy</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <Code2 className="w-5 h-5 text-[#2563EB] shrink-0" />
                <span>React, Node.js & Laravel Specialist</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <HeartHandshake className="w-5 h-5 text-[#8B5CF6] shrink-0" />
                <span>Tech Education & Student Mentorship</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Dual Cards: Education & Teaching Experience */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Education Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-9 shadow-xl border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center mb-6">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Academic Background</span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
              B.S. in Information Technology
            </h3>
            <p className="text-sm font-medium text-slate-500 mt-1">3rd-Year Undergraduate Student</p>
            <p className="text-slate-600 text-sm mt-4 leading-relaxed">
              Rigorous foundational and applied coursework covering Object-Oriented Programming, Database Management Systems, Computer Networks, Software Engineering Lifecycles, and Data Structures.
            </p>
          </div>
          <div className="mt-6 pt-5 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-400">Current Standing: Active Enrollment (Year 3)</span>
          </div>
        </div>

        {/* Teaching Experience Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-9 shadow-xl border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#8B5CF6] flex items-center justify-center mb-6">
              <Briefcase className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#8B5CF6]">Professional Role</span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
              ICT & Computer Skills Instructor
            </h3>
            <p className="text-sm font-medium text-slate-500 mt-1">SC Academy</p>
            <p className="text-slate-600 text-sm mt-4 leading-relaxed">
              Delivering high-engagement curriculum in fundamental computer skills, modern web development, office productivity, and foundational programming. Guiding cohorts of students through hands-on practical labs and project evaluations.
            </p>
          </div>
          <div className="mt-6 pt-5 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-400">Active Instructor & Curriculum Contributor</span>
          </div>
        </div>
      </div>

      {/* Complete Skills Directory: 60-30-10 Pure White Grid Cards */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-100">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-50 text-[#8B5CF6]">
            Technical Competencies
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
            Categorized Skills & Tooling
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Proven technologies utilized across real-world student portals, full-stack systems, and instruction.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Frontend */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2.5 text-[#2563EB] mb-4">
              <Code2 className="w-5 h-5" />
              <h3 className="font-bold text-slate-900 text-base">Frontend</h3>
            </div>
            <ul className="space-y-2">
              {['React JS', 'Tailwind CSS', 'Bootstrap'].map((skill, i) => (
                <li key={i} className="flex items-center text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] mr-2 shrink-0" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Backend */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2.5 text-[#8B5CF6] mb-4">
              <Briefcase className="w-5 h-5" />
              <h3 className="font-bold text-slate-900 text-base">Backend</h3>
            </div>
            <ul className="space-y-2">
              {['Node.js', 'Express.js', 'PHP', 'Laravel', 'Python', 'FastAPI', 'Java', 'Spring Boot', 'C#', 'ASP.NET'].map((skill, i) => (
                <li key={i} className="flex items-center text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] mr-2 shrink-0" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Databases */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2.5 text-[#2563EB] mb-4">
              <Database className="w-5 h-5" />
              <h3 className="font-bold text-slate-900 text-base">Databases</h3>
            </div>
            <ul className="space-y-2">
              {['MySQL', 'SQL Server', 'Oracle', 'SQLite'].map((skill, i) => (
                <li key={i} className="flex items-center text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] mr-2 shrink-0" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer Tools */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2.5 text-[#8B5CF6] mb-4">
              <Wrench className="w-5 h-5" />
              <h3 className="font-bold text-slate-900 text-base">Tools & Workflow</h3>
            </div>
            <ul className="space-y-2">
              {['Git', 'GitHub', 'Postman', 'VS Code'].map((skill, i) => (
                <li key={i} className="flex items-center text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] mr-2 shrink-0" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Office & Productivity */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2.5 text-[#2563EB] mb-4">
              <Wrench className="w-5 h-5" />
              <h3 className="font-bold text-slate-900 text-base">Office & Productivity</h3>
            </div>
            <ul className="space-y-2">
              {['Microsoft Office', 'Word', 'Excel', 'PowerPoint', 'Gmail', 'Google Drive', 'Google Docs', 'Google Slides'].map((skill, i) => (
                <li key={i} className="flex items-center text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] mr-2 shrink-0" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
};

export default About;
