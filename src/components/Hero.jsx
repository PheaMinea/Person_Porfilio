import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import MagneticButton from './MagneticButton';

// ============================================================================
// Helper: Accurate Grapheme Cluster Segmentation (for smooth Khmer & English typing)
// ============================================================================
const getGraphemeSegments = (text) => {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
};

// ============================================================================
// Inline SVG Tech Icons (100% Self-Contained)
// ============================================================================
const ReactIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" className={`${className} fill-none stroke-[#61DAFB]`} strokeWidth="1.2">
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <ellipse rx="11" ry="4.2" />
    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
  </svg>
);

const VueIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path fill="#4FC08D" d="M2 3h3.5L12 14 18.5 3H22L12 21 2 3z" />
    <path fill="#35495E" d="M6.5 3h3.5L12 7 14 3h3.5L12 13 6.5 3z" />
  </svg>
);

const NodeIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#339933]`}>
    <path d="M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2zm0 2.3L4.8 8.5v7l7.2 4.3 7.2-4.3v-7L12 4.3z" />
  </svg>
);

const PythonIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path fill="#3776AB" d="M11.927 2C6.98 2 7.288 4.148 7.288 4.148l.006 2.227h4.721v.668H5.321s-3.321.378-3.321 4.966c0 4.588 2.898 4.793 2.898 4.793h1.729v-2.428s-.096-2.898 2.846-2.898h4.896s2.73.044 2.73-2.656V4.793S17.472 2 11.927 2zm-2.65 1.543a.925.925 0 1 1 0 1.85.925.925 0 0 1 0-1.85z" />
    <path fill="#FFD438" d="M12.073 22c4.947 0 4.639-2.148 4.639-2.148l-.006-2.227h-4.721v-.668h6.694s3.321-.378 3.321-4.966c0-4.588-2.898-4.793-2.898-4.793h-1.729v2.428s.096 2.898-2.846 2.898h-4.896s-2.73-.044-2.73 2.656v3.029S6.528 22 12.073 22zm2.65-1.543a.925.925 0 1 1 0-1.85.925.925 0 0 1 0 1.85z" />
  </svg>
);

const LaravelIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-[#FF2D20]`}>
    <path d="M10.82 2.15L3.89 6.16l6.93 4 6.94-4-6.94-4.01zm-7.6 5.37v8.03l6.93 4v-8.03l-6.93-4zm15.2 0l-6.93 4v8.03l6.93-4V7.52z" />
  </svg>
);

// ============================================================================
// Framer Motion Animation Variants
// ============================================================================
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
    hidden: { opacity: 0, y: 38 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
};

const Hero = () => {
  // Safe extraction of context for bilingual support with standalone fallback
  let isKhmer = false;
  let t = null;
  try {
    const portfolio = usePortfolio();
    if (portfolio) {
      isKhmer = portfolio.isKhmer;
      t = portfolio.t;
    }
  } catch {
    // Graceful fallback if Hero is used outside PortfolioProvider
    isKhmer = false;
  }

  // ==========================================================================
  // TYPEWRITER EFFECT (អក្សររត់ទៅមុខ រួចលុបរត់ថយក្រោយមកវិញ)
  // ==========================================================================
  const wordsEn = [
    'Full-Stack Software Engineer.',
    'Frontend & UI/UX Architect.',
    'Robust Backend Developer.',
    'Passionate ICT Instructor.',
  ];

  const wordsKh = [
    'វិស្វករផ្នែកទន់ Full-Stack.',
    'ស្ថាបត្យករ Frontend & UI/UX.',
    'អ្នកជំនាញប្រព័ន្ធ Backend & API.',
    'គ្រូបង្រៀនព័ត៌មានវិទ្យា SC Academy.',
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset when language toggles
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
      // Finished typing full word: pause for 2.2 seconds
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && currentText === '') {
      // Finished deleting: pause briefly, then advance to next role
      timer = setTimeout(() => {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }, 350);
    } else {
      // In process of typing (រត់ទៅមុខ) or deleting (រត់ថយក្រោយ)
      const speed = isDeleting ? 40 : 85;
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
      className="relative pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 md:pb-24 overflow-hidden bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* =========================================================================
              LEFT COLUMN: Staggered Content Entrance with Typewriter Running Text
              ========================================================================= */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* 1. Status Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-100/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 text-slate-800 dark:text-slate-200 text-xs font-semibold tracking-wider uppercase shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="font-heading">
                  {isKhmer
                    ? 'ត្រៀមខ្លួនសម្រាប់ឱកាសការងារថ្មីៗ'
                    : 'AVAILABLE FOR NEW OPPORTUNITIES'}
                </span>
              </div>
            </motion.div>

            {/* 2 & 3. Headings Section */}
            <div className="space-y-3">
              {/* 2. Main Heading */}
              <motion.h2
                variants={itemVariants}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-heading"
              >
                {isKhmer ? (
                  <>
                    សួស្តី ខ្ញុំគឺ{' '}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-blue-500 font-extrabold">
                      មីនា
                    </span>
                  </>
                ) : (
                  <>
                    Hi, I'm{' '}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-blue-500 font-extrabold">
                      Minea
                    </span>
                  </>
                )}
              </motion.h2>

              {/* 3. Sub-heading: TYPEWRITER RUNNING TEXT */}
              <motion.div
                variants={itemVariants}
                className="min-h-[85px] sm:min-h-[110px] md:min-h-[135px] lg:min-h-[155px] flex items-center justify-center lg:justify-start"
              >
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white font-heading">
                  <span>{currentText}</span>
                  {/* Blinking Neon Cursor */}
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.75, ease: 'easeInOut' }}
                    className="inline-block w-1.5 sm:w-2 h-[0.78em] ml-2 sm:ml-3 bg-violet-600 dark:bg-violet-400 rounded-full align-middle shadow-[0_0_12px_rgba(139,92,246,0.9)]"
                  />
                </h1>
              </motion.div>
            </div>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base font-semibold text-violet-600 dark:text-violet-400 font-heading tracking-wide uppercase"
            >
              {isKhmer
                ? 'អភិវឌ្ឍនិងកសាងប្រព័ន្ធគេហទំព័រដែលមានស្តង់ដារ និងសុវត្ថិភាពខ្ពស់។'
                : 'Architecting scalable web applications and digital solutions.'}
            </motion.p>

            {/* 4. Bio Description */}
            <motion.p
              variants={itemVariants}
              className={`text-slate-600 dark:text-slate-400 font-body text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 ${
                isKhmer ? 'leading-relaxed' : ''
              }`}
            >
              {isKhmer
                ? (t?.hero?.subtext ||
                   'ខ្ញុំជានិស្សិតព័ត៌មានវិទ្យា និងជាគ្រូបង្រៀនកុំព្យូទ័រ ដែលមានជំនាញក្នុងការអភិវឌ្ឍចំណុចប្រទាក់អ្នកប្រើប្រាស់ (Frontend) និងរចនាសម្ព័ន្ធទិន្នន័យ (Backend) ដើម្បីដោះស្រាយបញ្ហាអាជីវកម្មជាក់ស្តែង។')
                : 'I am an Information Technology undergraduate and ICT Instructor, specializing in engineering high-performance frontend interfaces and robust backend architectures to drive digital transformation.'}
            </motion.p>

            {/* 5. Magnetic Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              {/* Primary Action Button: View My Work with Magnetic Effect */}
              <MagneticButton>
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-600/30 transition-colors duration-200 font-heading text-sm sm:text-base group"
                >
                  <span>{isKhmer ? 'មើលស្នាដៃ' : 'View My Work'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.a>
              </MagneticButton>

              {/* Secondary Action Button: Download CV with Magnetic Effect */}
              <MagneticButton>
                <motion.a
                  href="#contact"
                  onClick={() => window.print()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-slate-900 dark:text-white bg-transparent border border-slate-300 dark:border-slate-700 hover:border-violet-500 dark:hover:border-violet-500 hover:bg-violet-500/10 transition-colors duration-200 font-heading text-sm sm:text-base shadow-sm"
                >
                  <Download className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  <span>{isKhmer ? 'ទាញយកឯកសារ CV' : 'Download CV'}</span>
                </motion.a>
              </MagneticButton>
            </motion.div>

            {/* 6. Tech Stack Row */}
            <motion.div
              variants={itemVariants}
              className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 font-heading">
                Tech Stack:
              </span>
              <div className="flex items-center gap-3">
                {techStack.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <motion.div
                      key={tech.name}
                      whileHover={{ scale: 1.15, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      title={tech.name}
                      className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 hover:border-violet-500/60 dark:hover:border-violet-500/60 shadow-sm transition-colors duration-200 flex items-center justify-center cursor-pointer"
                    >
                      <Icon className="w-5 h-5 shrink-0" />
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* =========================================================================
              RIGHT COLUMN: Continuous Vertical Floating Visuals with Strong Pulsing Glow
              ========================================================================= */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <motion.div
              animate={{ y: [-22, 22, -22], rotate: [-1.5, 1.5, -1.5] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Strong Pulsing Radial Ambient Glow: blur-[100px], bg-violet-600/35 */}
              <div className="absolute -inset-6 rounded-full bg-violet-600/35 blur-[100px] pointer-events-none -z-10 animate-pulse" />

              {/* Profile Image Container */}
              <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full p-2.5 bg-gradient-to-tr from-violet-600 via-indigo-500 to-blue-500 shadow-[0_0_80px_rgba(139,92,246,0.4)]">
                <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 overflow-hidden flex items-center justify-center relative border-4 border-slate-50 dark:border-slate-950">
                  <img
                    src="/minea-profile.jpg"
                    alt="Minea — Full-Stack Software Engineer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
