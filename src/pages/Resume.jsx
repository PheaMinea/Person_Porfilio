import React from 'react';
import { Briefcase, GraduationCap, Download, CheckCircle2, Award, Calendar, MapPin, Mail, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/projectsData';

const Resume = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-800 text-[#8B5CF6] border border-slate-700">
            Professional Qualifications
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-4">
            Curriculum <span className="bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] bg-clip-text text-transparent">Vitae</span>
          </h1>
          <p className="mt-3 text-slate-300 text-base sm:text-lg">
            Detailed overview of academic background, instructional experience, and technical skill set.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] hover:from-[#1D4ED8] hover:to-[#7C3AED] shadow-lg shadow-blue-500/25 transition-all duration-200 active:scale-95 text-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download / Print CV</span>
          </button>
        </div>
      </div>

      {/* Main Resume Document Card (Pure White Container) */}
      <div className="bg-white rounded-3xl p-8 sm:p-14 shadow-2xl shadow-black/50 border border-slate-100 text-slate-900 space-y-12">
        
        {/* Header Profile Info inside Card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Minea
            </h2>
            <p className="text-lg font-semibold text-[#2563EB] mt-1">
              3rd-Year Information Technology Student & ICT Instructor
            </p>
            <p className="text-slate-500 text-sm mt-1">
              SC Academy • Software Engineering & Web Technologies
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#8B5CF6]" />
              {personalInfo.contact.email}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#2563EB]" />
              {personalInfo.contact.location}
            </span>
            <span className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-[#8B5CF6]" />
              <a href={personalInfo.contact.website} target="_blank" rel="noopener noreferrer" className="hover:underline text-[#2563EB]">
                mineadev.online
              </a>
            </span>
          </div>
        </div>

        {/* Experience Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#8B5CF6] flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              Work Experience
            </h3>
          </div>

          <div className="space-y-8 pl-2 sm:pl-4 border-l-2 border-slate-200 ml-4 sm:ml-5">
            {/* SC Academy */}
            <div className="relative pl-6">
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#8B5CF6] ring-4 ring-purple-100" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-lg font-extrabold text-slate-900">
                  ICT & Computer Skills Instructor
                </h4>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-[#8B5CF6] border border-purple-200/60">
                  2023 - Present
                </span>
              </div>
              <p className="text-sm font-semibold text-[#2563EB] mt-0.5">
                SC Academy
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside">
                <li>Teach fundamental and advanced computer skills, web development foundations, and computer architecture principles to diverse student cohorts.</li>
                <li>Design interactive coding exercises, practical lab sessions, and evaluate hands-on technical assignments.</li>
                <li>Mentor students in software engineering best practices, modern tooling (VS Code, Git), and problem-solving techniques.</li>
              </ul>
            </div>

            {/* Platform Development */}
            <div className="relative pl-6">
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#2563EB] ring-4 ring-blue-100" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-lg font-extrabold text-slate-900">
                  Full-Stack Web Developer (SC Academy Educational Platform)
                </h4>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#2563EB] border border-blue-200/60">
                  Live Deployment
                </span>
              </div>
              <p className="text-sm font-semibold text-[#8B5CF6] mt-0.5">
                SC Academy & Production Project (https://mineadev.online)
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside">
                <li>Architected full-stack school portal utilizing React on the frontend and Node.js/Laravel on the backend with MySQL.</li>
                <li>Integrated administrative dashboard, student enrollments, course catalogs, and role-based access management.</li>
                <li>Achieved responsive UI/UX optimized for mobile, tablet, and desktop viewing.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              Education
            </h3>
          </div>

          <div className="space-y-6 pl-2 sm:pl-4 border-l-2 border-slate-200 ml-4 sm:ml-5">
            <div className="relative pl-6">
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#2563EB] ring-4 ring-blue-100" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-lg font-extrabold text-slate-900">
                  Bachelor of Science in Information Technology
                </h4>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#2563EB] border border-blue-200/60">
                  Year 3 Undergraduate
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-600 mt-0.5">
                University (2023 - Expected 2026)
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Core coursework in Web Application Development, Database Architecture & Query Optimization, Object-Oriented Software Design, Systems Analysis, and Algorithms.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Skills Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#8B5CF6] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              Technical Skills Inventory
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Frontend & Styling */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <h4 className="font-bold text-sm text-[#2563EB] uppercase tracking-wider mb-3">
                Frontend Development
              </h4>
              <div className="flex flex-wrap gap-2">
                {['React JS', 'Tailwind CSS', 'Bootstrap'].map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white text-slate-800 border border-slate-200 shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend Development */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <h4 className="font-bold text-sm text-[#8B5CF6] uppercase tracking-wider mb-3">
                Backend Engineering
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Express.js', 'PHP', 'Laravel', 'Python', 'FastAPI', 'Java', 'Spring Boot', 'C#', 'ASP.NET'].map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white text-slate-800 border border-slate-200 shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Databases */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <h4 className="font-bold text-sm text-[#2563EB] uppercase tracking-wider mb-3">
                Database Systems
              </h4>
              <div className="flex flex-wrap gap-2">
                {['MySQL', 'SQL Server', 'Oracle', 'SQLite'].map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white text-slate-800 border border-slate-200 shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools & Workflow */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <h4 className="font-bold text-sm text-[#8B5CF6] uppercase tracking-wider mb-3">
                Developer Tools & Workflow
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Git', 'GitHub', 'Postman', 'VS Code'].map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white text-slate-800 border border-slate-200 shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Office & Productivity */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <h4 className="font-bold text-sm text-[#2563EB] uppercase tracking-wider mb-3">
                Office & Productivity
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Microsoft Office', 'Word', 'Excel', 'PowerPoint', 'Gmail', 'Google Drive', 'Google Docs', 'Google Slides'].map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white text-slate-800 border border-slate-200 shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Resume;
