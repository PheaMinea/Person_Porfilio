import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail, MapPin, Terminal, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { GithubIcon, LinkedinIcon, TelegramIcon } from './Icons';
import cvPdf from '../CV/Phea Minea (Backend developer (internship)).pdf';

const getGraphemeSegments = (text) => {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
};

const ReactIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" className={`${className} fill-none stroke-[#0EA5E9] dark:stroke-[#61DAFB]`} strokeWidth="1.2">
    <circle cx="0" cy="0" r="2.05" className="fill-[#0EA5E9] dark:fill-[#61DAFB]" />
    <ellipse rx="11" ry="4.2" />
    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
  </svg>
);

const VueIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path fill="#4FC08D" d="M2 3h3.5L12 14 18.5 3H22L12 21 2 3z" />
    <path fill="#35495E" d="M6.5 3h3.5L12 7 14 3h3.5L12 13 6.5 3z" />
  </svg>
);

const NodeIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#339933]`}>
    <path d="M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2zm0 2.3L4.8 8.5v7l7.2 4.3 7.2-4.3v-7L12 4.3z" />
  </svg>
);

const PythonIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path fill="#3776AB" d="M11.927 2C6.98 2 7.288 4.148 7.288 4.148l.006 2.227h4.721v.668H5.321s-3.321.378-3.321 4.966c0 4.588 2.898 4.793 2.898 4.793h1.729v-2.428s-.096-2.898 2.846-2.898h4.896s2.73.044 2.73-2.656V4.793S17.472 2 11.927 2zm-2.65 1.543a.925.925 0 1 1 0 1.85.925.925 0 0 1 0-1.85z" />
    <path fill="#FFD438" d="M12.073 22c4.947 0 4.639-2.148 4.639-2.148l-.006-2.227h-4.721v-.668h6.694s3.321-.378 3.321-4.966c0-4.588-2.898-4.793-2.898-4.793h-1.729v2.428s.096 2.898-2.846 2.898h-4.896s-2.73-.044-2.73 2.656v3.029S6.528 22 12.073 22zm2.65-1.543a.925.925 0 1 1 0-1.85.925.925 0 0 1 0 1.85z" />
  </svg>
);

const LaravelIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#FF2D20]`}>
    <path d="M10.82 2.15L3.89 6.16l6.93 4 6.94-4-6.94-4.01zm-7.6 5.37v8.03l6.93 4v-8.03l-6.93-4zm15.2 0l-6.93 4v8.03l6.93-4V7.52z" />
  </svg>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
  const { t, isKhmer } = usePortfolio();

  const wordsEn = [
    'Full-Stack Software Engineer',
    'Frontend & UI/UX Architect',
    'Backend & API Developer',
    'ICT & Software Instructor',
  ];

  const wordsKh = [
    'វិស្វករផ្នែកទន់ Full-Stack',
    'ស្ថាបត្យករ Frontend & UI/UX',
    'អ្នកជំនាញប្រព័ន្ធ Backend & API',
    'គ្រូបង្រៀនជំនាញព័ត៌មានវិទ្យា (ICT)',
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setCurrentText('');
    setIsDeleting(false);
    setCurrentWordIndex(0);
  }, [isKhmer]);

  useEffect(() => {
    const words = isKhmer ? wordsKh : wordsEn;
    const fullWord = words[currentWordIndex % words.length];
    const segments = getGraphemeSegments(fullWord);
    const currentSegments = getGraphemeSegments(currentText);

    let timer;
    if (!isDeleting && currentText === fullWord) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && currentText === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }, 300);
    } else {
      const speed = isDeleting ? 35 : 70;
      timer = setTimeout(() => {
        const targetLength = isDeleting
          ? currentSegments.length - 1
          : currentSegments.length + 1;
        setCurrentText(segments.slice(0, targetLength).join(''));
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, isKhmer]);

  const techStack = [
    { name: 'React', icon: ReactIcon },
    { name: 'Vue.js', icon: VueIcon },
    { name: 'Node.js', icon: NodeIcon },
    { name: 'Python', icon: PythonIcon },
    { name: 'Laravel', icon: LaravelIcon },
  ];

  return (
    <section
      id="home"
      className="relative pt-10 sm:pt-16 md:pt-20 pb-20 sm:pb-24 md:pb-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN: Editorial Introduction */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-7 text-center lg:text-left"
          >
            {/* Status & Location Pill */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/[0.08] border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-medium tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-emerald-400" />
                </span>
                <span className="font-heading">
                  {t.hero.status}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.07] text-zinc-600 dark:text-zinc-400 text-xs font-mono">
                <MapPin className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
                <span>Phnom Penh, KH</span>
              </div>
            </motion.div>

            {/* Primary Display Heading */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-zinc-900 dark:text-white font-heading leading-[1.1]">
                {isKhmer ? (
                  <>
                    សួស្តី ខ្ញុំគឺ{' '}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-sky-600 to-indigo-600 dark:from-indigo-400 dark:via-sky-300 dark:to-indigo-400">
                      មីនា
                    </span>
                  </>
                ) : (
                  <>
                    Hi, I&apos;m{' '}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-sky-600 to-indigo-500 dark:from-white dark:via-indigo-200 dark:to-sky-300">
                      Minea
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400">.</span>
                  </>
                )}
              </h1>

              {/* Dynamic Role Line */}
              <div className="min-h-[2.5rem] sm:min-h-[3rem] flex items-center justify-center lg:justify-start">
                <p className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-zinc-700 dark:text-zinc-300 font-heading flex items-center">
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono mr-2.5 text-lg sm:text-xl">&gt;</span>
                  <span>{currentText}</span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: 'easeInOut' }}
                    className="inline-block w-[3px] h-6 sm:h-7 ml-1.5 bg-indigo-600 dark:bg-indigo-400 rounded-full"
                  />
                </p>
              </div>
            </motion.div>

            {/* Concise Professional Bio */}
            <motion.p
              variants={itemVariants}
              className={`text-zinc-600 dark:text-zinc-400 font-body text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 ${
                isKhmer ? 'leading-loose' : ''
              }`}
            >
              {t.hero.subtext}
            </motion.p>

            {/* Action Buttons + Quick Social Links */}
            <motion.div
              variants={itemVariants}
              className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white dark:text-zinc-950 bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all duration-200 font-heading text-sm sm:text-base shadow-sm group"
              >
                <span>{t.hero.btnWork}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={cvPdf}
                download="Phea_Minea_CV.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-zinc-800 dark:text-zinc-200 bg-white dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.1] hover:border-zinc-300 dark:hover:border-white/[0.22] hover:bg-zinc-50 dark:hover:bg-white/[0.08] transition-all duration-200 font-heading text-sm sm:text-base shadow-sm dark:shadow-none"
              >
                <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>{t.hero.btnCv}</span>
              </a>

              <div className="flex items-center gap-2 pl-1 sm:pl-2">
                <a
                  href="https://github.com/PheaMinea"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3 rounded-xl bg-white dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.2] hover:bg-zinc-50 dark:hover:bg-white/[0.07] transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 rounded-xl bg-white dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.2] hover:bg-zinc-50 dark:hover:bg-white/[0.07] transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=mineaphea737@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email via Gmail"
                  className="p-3 rounded-xl bg-white dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.2] hover:bg-zinc-50 dark:hover:bg-white/[0.07] transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="https://t.me/PheaMineaIT"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="p-3 rounded-xl bg-white dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-300 dark:hover:border-sky-400/40 hover:bg-sky-50/60 dark:hover:bg-sky-500/10 transition-all"
                >
                  <TelegramIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Minimalist Core Tech Strip */}
            <motion.div
              variants={itemVariants}
              className="pt-6 border-t border-zinc-200/80 dark:border-white/[0.07] flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mr-1">
                Core Stack
              </span>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {techStack.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={tech.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-white/[0.03] border border-zinc-200/90 dark:border-white/[0.07] hover:border-zinc-300 dark:hover:border-white/[0.16] text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-colors shadow-sm dark:shadow-none"
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{tech.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Modern Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Subtle Architectural Glow Behind Card */}
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-indigo-500/15 via-sky-500/10 to-transparent blur-2xl opacity-70 pointer-events-none" />

              {/* Framed Portrait Card */}
              <div className="relative rounded-[1.75rem] p-2.5 surface-card group">
                <div className="relative aspect-[4/5] w-full rounded-[1.25rem] overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/70 dark:border-white/[0.06]">
                  <img
                    src="/minea-profile.jpg"
                    alt="Minea — Full-Stack Software Engineer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Tasteful Bottom Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/15 to-transparent" />

                  {/* Bottom Identity Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono text-indigo-300 uppercase tracking-wider">
                        {isKhmer ? 'វិស្វករផ្នែកទន់' : 'Software Engineer'}
                      </p>
                      <p className="text-base font-bold text-white font-heading mt-0.5">
                        Minea • Full-Stack Dev
                      </p>
                    </div>
                    <div className="px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-mono text-white">
                      10+ Projects
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Top-Right Minimal Badge */}
              <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/95 dark:bg-zinc-950/90 backdrop-blur-xl border border-zinc-200/90 dark:border-white/[0.1] shadow-lg dark:shadow-xl absolute -top-4 -right-4">
                <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-400/25 flex items-center justify-center text-indigo-600 dark:text-indigo-300">
                  <Terminal className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Focus
                  </p>
                  <p className="text-xs font-semibold text-zinc-900 dark:text-white font-heading">
                    Full-Stack &amp; AI
                  </p>
                </div>
              </div>

              {/* Floating Bottom-Left Minimal Badge */}
              <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/95 dark:bg-zinc-950/90 backdrop-blur-xl border border-zinc-200/90 dark:border-white/[0.1] shadow-lg dark:shadow-xl absolute -bottom-4 -left-4">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/25 flex items-center justify-center text-emerald-600 dark:text-emerald-300">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Role
                  </p>
                  <p className="text-xs font-semibold text-zinc-900 dark:text-white font-heading">
                    ICT Instructor
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
