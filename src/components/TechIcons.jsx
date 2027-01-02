import React from 'react';

export const HtmlIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#E34F26]`}>
    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.234-2.625h11.109l.235-2.625H5.438l.703 7.875h9.328l-.328 3.656-3.164.844-3.164-.844-.211-2.344H6.07l.375 4.5 5.532 1.5 5.531-1.5.75-8.406H8.531z" />
  </svg>
);

export const CssIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#1572B6]`}>
    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.234-2.625h11.109l.235-2.625H5.438l.703 7.875h9.328l-.328 3.656-3.164.844-3.164-.844-.211-2.344H6.07l.375 4.5 5.532 1.5 5.531-1.5.75-8.406H8.531z" />
  </svg>
);

export const JsIcon = ({ className = 'w-5 h-5' }) => (
  <div className={`${className} bg-[#F7DF1E] rounded flex items-end justify-end p-0.5 shrink-0`}>
    <span className="font-bold text-black text-[9px] leading-none font-mono">JS</span>
  </div>
);

export const PhpIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#777BB4]`}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-5.2 13.6h-1.6l1.2-6.8h2.3c1.2 0 2 .3 2.4.8.4.5.4 1.2.1 2-.3 1.1-.9 1.8-1.7 2.2-.8.4-1.7.5-2.7.5zm7.4 0h-1.6l1.2-6.8h2.3c1.2 0 2 .3 2.4.8.4.5.4 1.2.1 2-.3 1.1-.9 1.8-1.7 2.2-.8.4-1.7.5-2.7.5zm-5-3.3c.5 0 .9-.1 1.2-.4.3-.3.5-.7.6-1.2.1-.5.1-.9 0-1.1-.1-.3-.4-.4-.8-.4h-.8l-.8 4.3h.6zm7.4 0c.5 0 .9-.1 1.2-.4.3-.3.5-.7.6-1.2.1-.5.1-.9 0-1.1-.1-.3-.4-.4-.8-.4h-.8l-.8 4.3h.6z" />
  </svg>
);

export const PythonIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path fill="#3776AB" d="M11.927 2C6.98 2 7.288 4.148 7.288 4.148l.006 2.227h4.721v.668H5.321s-3.321.378-3.321 4.966c0 4.588 2.898 4.793 2.898 4.793h1.729v-2.428s-.096-2.898 2.846-2.898h4.896s2.73.044 2.73-2.656V4.793S17.472 2 11.927 2zm-2.65 1.543a.925.925 0 1 1 0 1.85.925.925 0 0 1 0-1.85z" />
    <path fill="#FFD438" d="M12.073 22c4.947 0 4.639-2.148 4.639-2.148l-.006-2.227h-4.721v-.668h6.694s3.321-.378 3.321-4.966c0-4.588-2.898-4.793-2.898-4.793h-1.729v2.428s.096 2.898-2.846 2.898h-4.896s-2.73-.044-2.73 2.656v3.029S6.528 22 12.073 22zm2.65-1.543a.925.925 0 1 1 0-1.85.925.925 0 0 1 0 1.85z" />
  </svg>
);

export const ReactIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" className={`${className} fill-none stroke-[#61DAFB]`} strokeWidth="1.2">
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <ellipse rx="11" ry="4.2" />
    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
  </svg>
);

export const VueIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path fill="#4FC08D" d="M2 3h3.5L12 14 18.5 3H22L12 21 2 3z" />
    <path fill="#35495E" d="M6.5 3h3.5L12 7 14 3h3.5L12 13 6.5 3z" />
  </svg>
);

export const TailwindIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#38BDF8]`}>
    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
  </svg>
);

export const BootstrapIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#7952B3]`}>
    <path d="M18.8 4H5.2C4.54 4 4 4.54 4 5.2v13.6c0 .66.54 1.2 1.2 1.2h13.6c.66 0 1.2-.54 1.2-1.2V5.2c0-.66-.54-1.2-1.2-1.2zm-6.2 12.8H8.8V7.2h3.8c1.5 0 2.5.8 2.5 2 0 .9-.5 1.5-1.3 1.8 1 .2 1.7.9 1.7 2 0 1.3-1.1 2.2-2.9 2.2zm-.3-4.8H10.5V8.8h1.8c.8 0 1.3.4 1.3 1s-.5 1-1.3 1zm.3 3.2h-2.1v-2h2.1c.9 0 1.5.4 1.5 1s-.6 1-1.5 1z" />
  </svg>
);

export const NodeIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#339933]`}>
    <path d="M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2zm0 2.3L4.8 8.5v7l7.2 4.3 7.2-4.3v-7L12 4.3z" />
  </svg>
);

export const ExpressIcon = ({ className = 'w-5 h-5' }) => (
  <div className={`${className} rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center font-bold text-[10px] font-mono leading-none shrink-0`}>
    ex
  </div>
);

export const LaravelIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#FF2D20]`}>
    <path d="M10.82 2.15L3.89 6.16l6.93 4 6.94-4-6.94-4.01zm-7.6 5.37v8.03l6.93 4v-8.03l-6.93-4zm15.2 0l-6.93 4v8.03l6.93-4V7.52z" />
  </svg>
);

export const FastApiIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#059669]`}>
    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-1.077 18.001l-.813-4.545-2.766 1.705 4.545-8.239.813 4.544 2.766-1.704-4.545 8.239z" />
  </svg>
);

export const JavaIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path fill="#EA2D2E" d="M9.6 15.8s-.9.5.6.7c1.9.2 2.9.2 5-.2 0 0 .6.3 1.3.6-4.7 2-10.6-.1-6.9-1.1zm-.6-2.7s-1 .7.5.9c2 .2 3.6.2 6.4-.3 0 0 .4.4 1 .6-5.6 1.6-11.8.1-7.9-1.2z" />
    <path fill="#007396" d="M13.3 9.7c1.1 1.3-.3 2.5-.3 2.5s2.9-1.5 1.6-3.4c-1.2-1.7-2.2-2.6 2.9-5.5 0 0-7.9 2-4.2 6.4z" />
    <path fill="#EA2D2E" d="M18.9 17.8s.7.6-.8 1c-2.8.8-11.7 1.1-14.2 0-.9-.4.8-.9 1.3-1 .5-.1.8-.1.8-.1-.9-.7-6 1.3-2.6 1.8 9.4 1.5 17.1-.7 15.5-1.7z" />
    <path fill="#007396" d="M10.1 10.4s-4.2 1-1.5 1.4c1.1.1 3.4.1 5.6-.1 1.7-.1 3.5-.4 3.5-.4s-.6.3-1.1.6c-4.3 1.1-12.5.6-10.1-.6 2-.9 3.6-.9 3.6-.9zm7.6 4.4c4.4-2.3 2.3-4.5.9-4.2-.3.1-.5.1-.5.1s.1-.2.4-.3c2.8-1 4.9 2.9-.9 4.5 0 0 .1-.1.1-.1z" />
    <path fill="#EA2D2E" d="M14.3 1.5s2.4 2.4-2.3 6.1c-3.8 3-.9 4.7 0 6.6-2.2-2-3.8-3.7-2.7-5.3 1.6-2.4 6-3.5 5-7.4z" />
    <path fill="#007396" d="M10.7 21.8c4.2.3 10.6-.2 10.8-2.1 0 0-.3.7-3.5 1.3-3.6.7-8 .6-10.7.2 0 0 .5.4 3.4.6z" />
  </svg>
);

export const SpringBootIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#6DB33F]`}>
    <path d="M21.8 6.4l-9-5.2a1.6 1.6 0 0 0-1.6 0l-9 5.2A1.6 1.6 0 0 0 1.4 7.8v10.4a1.6 1.6 0 0 0 .8 1.4l9 5.2a1.6 1.6 0 0 0 1.6 0l9-5.2a1.6 1.6 0 0 0 .8-1.4V7.8a1.6 1.6 0 0 0-.8-1.4zM12 18.2a5.2 5.2 0 0 1-5.2-5.2c0-2.1 1.2-3.9 3-4.7l.7 1.4a3.6 3.6 0 1 0 3 0l.7-1.4c1.8.8 3 2.6 3 4.7a5.2 5.2 0 0 1-5.2 5.2zm-.8-11h1.6v5.2h-1.6V7.2z" />
  </svg>
);

export const CSharpIcon = ({ className = 'w-5 h-5' }) => (
  <div className={`${className} bg-[#68217A] rounded flex items-center justify-center shrink-0`}>
    <span className="font-bold text-white text-[9px] leading-none font-mono">C#</span>
  </div>
);

export const AspNetIcon = ({ className = 'w-5 h-5' }) => (
  <div className={`${className} bg-[#512BD4] rounded flex items-center justify-center shrink-0`}>
    <span className="font-bold text-white text-[7.5px] leading-none font-mono">.NET</span>
  </div>
);

export const MySqlIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#4479A1]`}>
    <path d="M12 2C6.48 2 2 4.02 2 6.5s4.48 4.5 10 4.5 10-2.02 10-4.5S17.52 2 12 2zm0 7c-4.41 0-8-1.57-8-3.5S7.59 2 12 2s8 1.57 8 3.5S16.41 9 12 9zm8 3.5c0 1.93-3.59 3.5-8 3.5s-8-1.57-8-3.5V9.82C5.59 11.16 8.57 12 12 12s6.41-.84 8-2.18v2.68zm0 5c0 1.93-3.59 3.5-8 3.5s-8-1.57-8-3.5v-2.68c1.59 1.34 4.57 2.18 8 2.18s6.41-.84 8-2.18v2.68z" />
  </svg>
);

export const SqlServerIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#CC292B]`}>
    <path d="M4 4h16v3H4zm0 6.5h16v3H4zm0 6.5h16v3H4z" />
  </svg>
);

export const OracleIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#F80000]`}>
    <path d="M8.5 7A5 5 0 0 0 8.5 17h7a5 5 0 0 0 0-10h-7zm0 2.6h7a2.4 2.4 0 0 1 0 4.8h-7a2.4 2.4 0 0 1 0-4.8z" />
  </svg>
);

export const SqliteIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#003B57] dark:fill-[#4DA6D9]`}>
    <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm11.8 3.2c-2.6.8-5.3 3.7-6.9 7.3-.9 2-1.4 4-1.5 5.4l1.4-.3c.2-1.3.7-2.9 1.4-4.4 1.3-2.9 3.4-5.2 5.4-6.2l.2-1.8z" />
  </svg>
);

export const GitIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#F05032]`}>
    <path d="M2.6 10.6L10.6 2.6c.8-.8 2.1-.8 2.8 0l1.9 1.9-2.4 2.4c-.6-.2-1.3-.1-1.7.4-.5.5-.6 1.2-.4 1.8L8.7 11.2c-.6-.2-1.3-.1-1.8.4-.7.7-.7 1.9 0 2.6.7.7 1.9.7 2.6 0 .5-.5.6-1.2.4-1.8l2.1-2.1c.6.2 1.2.1 1.7-.4.5-.5.6-1.2.4-1.8l2.4-2.4 4.9 4.9c.8.8.8 2.1 0 2.8l-8 8c-.8.8-2.1.8-2.8 0L2.6 13.4c-.8-.7-.8-2 0-2.8z" />
  </svg>
);

export const GithubSkillIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current text-slate-800 dark:text-white`}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export const VercelIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current text-slate-800 dark:text-white`}>
    <path d="M12 1L24 22H0L12 1z" />
  </svg>
);

// Map of skill names to their corresponding icons
export const skillIconMap = {
  'HTML': HtmlIcon,
  'CSS': CssIcon,
  'JavaScript': JsIcon,
  'PHP': PhpIcon,
  'Python': PythonIcon,
  'React.js': ReactIcon,
  'Vue.js': VueIcon,
  'Tailwind CSS': TailwindIcon,
  'Bootstrap': BootstrapIcon,
  'Node.js': NodeIcon,
  'Express.js': ExpressIcon,
  'Laravel': LaravelIcon,
  'FastAPI': FastApiIcon,
  'Java': JavaIcon,
  'Spring Boot': SpringBootIcon,
  'C#': CSharpIcon,
  'ASP.NET': AspNetIcon,
  'MySQL': MySqlIcon,
  'SQL Server': SqlServerIcon,
  'Oracle': OracleIcon,
  'SQLite': SqliteIcon,
  'Git': GitIcon,
  'GitHub': GithubSkillIcon,
  'Vercel': VercelIcon,
};
