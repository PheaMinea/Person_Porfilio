import React, { createContext, useContext, useState, useEffect } from 'react';

export const translations = {
  en: {
    navbar: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
      hireMe: 'Hire Me',
    },
    hero: {
      tag: 'FULL-STACK SOFTWARE ENGINEER',
      greeting: "Hi, I'm Minea",
      subGreeting: 'Architecting scalable web applications and digital solutions.',
      subtext:
        'I am an Information Technology undergraduate and ICT Instructor, specializing in engineering high-performance frontend interfaces and robust backend architectures to drive digital transformation.',
      btnWork: 'View My Work',
      btnCv: 'Download CV',
      techRow: 'TECHNOLOGIES I WORK WITH',
      status: 'Available for New Opportunities',
      specializingAs: 'Specializing in',
      roles: [
        'Full-Stack Software Engineering',
        'Enterprise React & Vue Architectures',
        'High-Performance Node.js & Laravel APIs',
        'Generative AI Systems & Automation',
        'Technical Pedagogy & Mentorship',
      ],
    },
    about: {
      tag: 'ABOUT ME',
      heading: 'Engineering the Future of Digital Experiences',
      p1: 'As a Software Engineer and ICT Instructor, I bridge theoretical computer science principles with high-impact software engineering. My technical focus centers on architecting scalable, resilient web applications that solve complex institutional and enterprise challenges.',
      p2: 'Through ICT instruction and end-to-end full-stack engineering, I deliver robust client interfaces, secure RESTful API ecosystems, and AI-assisted workflows built with maintainability, type safety, and clean architecture at their core.',
      explore: 'Explore My Categorized Skills',
      stats: [
        {
          title: 'Academic & Instructional Excellence',
          subtitle: 'ICT Pedagogy & Technical Mentorship',
        },
        {
          title: 'Full-Lifecycle Development',
          subtitle: 'Architecture, Testing & Deployment',
        },
        {
          title: '10+ Scalable Projects',
          subtitle: 'Production Web Platforms & AI Utilities',
        },
        {
          title: 'Committed to Clean Code',
          subtitle: 'Maintainability, Security & Performance',
        },
      ],
    },
    skills: {
      tag: 'MY SKILLS',
      heading: 'Technologies I Master',
      subtext:
        'A rigorously categorized technical stack spanning foundational languages, reactive frontend architectures, scalable backend runtimes, relational databases, and modern DevOps tooling.',
      categories: [
        {
          id: 'languages',
          title: 'Programming Languages',
          skills: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Python'],
        },
        {
          id: 'frontend',
          title: 'Frontend Frameworks & Libraries',
          skills: ['React.js', 'Vue.js', 'Tailwind CSS', 'Bootstrap'],
        },
        {
          id: 'backend',
          title: 'Backend Frameworks & Runtimes',
          skills: ['Node.js', 'Express.js', 'Laravel', 'FastAPI', 'Java', 'Spring Boot', 'C#', 'ASP.NET'],
        },
        {
          id: 'databases',
          title: 'Databases',
          skills: ['MySQL', 'SQL Server', 'Oracle', 'SQLite'],
        },
        {
          id: 'tools',
          title: 'Tools & Deployment',
          skills: ['Git', 'GitHub', 'Vercel'],
        },
      ],
    },
    projects: {
      tag: 'FEATURED PROJECTS',
      heading: 'Some of My Recent Work',
      subtext:
        'Engineered case studies showcasing enterprise full-stack web platforms, generative AI desktop engines, and real-time management architectures.',
      viewProject: 'View Project',
      items: [
        {
          num: '01',
          title: 'Educational Management Platform',
          category: 'Full-Stack Educational Ecosystem',
          description:
            'Architected a comprehensive full-stack educational management platform featuring a secure admin dashboard, role-based access control, and a public-facing portal for seamless institutional operations.',
          techStack: ['React', 'Node.js', 'Laravel', 'MySQL'],
          link: 'https://mineadev.online',
          image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80',
        },
        {
          num: '02',
          title: 'movie-story-ai',
          category: 'Generative AI Desktop Engine',
          description:
            'Engineered an automated desktop utility leveraging AI models to streamline multimedia summarization and content generation workflows.',
          techStack: ['Electron', 'React', 'FastAPI', 'Faster Whisper', 'Gemini API'],
          link: 'https://github.com',
          image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
        },
        {
          num: '03',
          title: 'Enterprise Analytics Suite',
          category: 'Real-Time Telemetry & Metrics',
          description:
            'Engineered a high-throughput enterprise dashboard delivering real-time revenue analytics, automated inventory tracking, and mission-critical metrics.',
          techStack: ['React', 'Tailwind CSS', 'Node.js', 'SQL Server'],
          link: 'https://github.com',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        },
      ],
    },
    contact: {
      tag: 'GET IN TOUCH',
      heading: "Let's Engineer Something Exceptional",
      subtext:
        'Seeking a dedicated Software Engineer for enterprise frontend development, scalable backend systems, or ICT educational consulting? Reach out directly.',
      infoTitle: 'Direct Inquiries & Collaboration',
      infoDesc:
        'Available for full-time engineering roles, technical advisory, and institutional pedagogy consulting.',
      email: 'Email',
      location: 'Location',
      locationVal: 'Phnom Penh, Cambodia',
      platform: 'Live Platform',
      affiliation: 'Current Position',
      affiliationVal: 'Full-Stack Developer & ICT Instructor',
      yourName: 'Your Name *',
      yourEmail: 'Email Address *',
      yourMessage: 'Your Message *',
      sendBtn: 'Send Message',
      successTitle: 'Inquiry Dispatched Successfully!',
      successDesc: 'Thank you for connecting. I will review your inquiry and respond promptly.',
      sendAnother: 'Send Another Inquiry',
    },
    footer: {
      copyright: 'All rights reserved.',
    },
  },
  kh: {
    navbar: {
      home: 'ទំព័រដើម',
      about: 'អំពីខ្ញុំ',
      skills: 'ជំនាញ',
      projects: 'គម្រោង',
      contact: 'ទំនាក់ទំនង',
      hireMe: 'ជួលខ្ញុំ',
    },
    hero: {
      tag: 'វិស្វករផ្នែកទន់ (Full-Stack)',
      greeting: 'សួស្តី ខ្ញុំគឺ មីនា',
      subGreeting: 'អភិវឌ្ឍនិងកសាងប្រព័ន្ធគេហទំព័រដែលមានស្តង់ដារ និងសុវត្ថិភាពខ្ពស់។',
      subtext:
        'ខ្ញុំជានិស្សិតព័ត៌មានវិទ្យា និងជាគ្រូបង្រៀនកុំព្យូទ័រ ដែលមានជំនាញក្នុងការអភិវឌ្ឍចំណុចប្រទាក់អ្នកប្រើប្រាស់ (Frontend) និងរចនាសម្ព័ន្ធទិន្នន័យ (Backend) ដើម្បីដោះស្រាយបញ្ហាអាជីវកម្មជាក់ស្តែង។',
      btnWork: 'មើលស្នាដៃ',
      btnCv: 'ទាញយកឯកសារ CV',
      techRow: 'បច្ចេកវិទ្យាស្នូលដែលខ្ញុំប្រើប្រាស់',
      status: 'ត្រៀមខ្លួនសម្រាប់ឱកាសការងារថ្មីៗ',
      specializingAs: 'ជំនាញវិជ្ជាជីវៈ',
      roles: [
        'ការអភិវឌ្ឍប្រព័ន្ធ Full-Stack',
        'វិស្វកម្មគេហទំព័រ React & Vue',
        'រចនាសម្ព័ន្ធ API ជាមួយ Node.js & Laravel',
        'ប្រព័ន្ធបញ្ញាសិប្បនិម្មិត (AI) & ស្វ័យប្រវត្តិកម្ម',
        'ការបណ្តុះបណ្តាលជំនាញបច្ចេកវិទ្យា & ICT',
      ],
    },
    about: {
      tag: 'អំពីខ្ញុំ',
      heading: 'កសាងបទពិសោធន៍ឌីជីថលដ៏ល្អឥតខ្ចោះ',
      p1: 'ក្នុងនាមជាវិស្វករផ្នែកទន់ និងជាគ្រូបង្រៀនជំនាញព័ត៌មានវិទ្យា (ICT) ខ្ញុំបានផ្សារភ្ជាប់មូលដ្ឋានគ្រឹះវិទ្យាសាស្ត្រកុំព្យូទ័រ ទៅនឹងការអភិវឌ្ឍប្រព័ន្ធកម្មវិធីជាក់ស្តែង។ ខ្ញុំផ្តោតសំខាន់លើការរៀបចំរចនាសម្ព័ន្ធគេហទំព័រដែលមានស្ថិរភាពខ្ពស់ និងអាចពង្រីកទំហំការងារបាន ដើម្បីដោះស្រាយតម្រូវការអាជីវកម្ម និងស្ថាប័ននានា។',
      p2: 'តាមរយៈការបណ្តុះបណ្តាលជំនាញ ICT និងការអភិវឌ្ឍប្រព័ន្ធពេញលេញ (Full-Stack) ខ្ញុំធានាបាននូវការកសាងចំណុចប្រទាក់អ្នកប្រើប្រាស់ដ៏រលូន ប្រព័ន្ធ RESTful APIs ប្រកបដោយសុវត្ថិភាព និងដំណោះស្រាយបញ្ញាសិប្បនិម្មិត (AI) ដែលប្រកាន់ខ្ជាប់នូវស្តង់ដារកូដស្អាត និងប្រសិទ្ធភាពយូរអង្វែង។',
      explore: 'ស្វែងយល់ពីជំនាញបែងចែកតាមផ្នែក',
      stats: [
        {
          title: 'បទពិសោធន៍សិក្សា និងបង្រៀន',
          subtitle: 'ការបណ្តុះបណ្តាល និងចែករំលែកចំណេះដឹងជំនាញ ICT',
        },
        {
          title: 'អភិវឌ្ឍប្រព័ន្ធពេញលេញ',
          subtitle: 'រចនាសម្ព័ន្ធ, ការធ្វើតេស្ត និងការដាក់ដំណើរការ',
        },
        {
          title: '១០+ គម្រោងស្តង់ដារ',
          subtitle: 'ប្រព័ន្ធគេហទំព័រជាក់ស្តែង & បច្ចេកវិទ្យា AI',
        },
        {
          title: 'សរសេរកូដប្រកបដោយគុណភាព',
          subtitle: 'ស្តង់ដារសុវត្ថិភាព និងប្រសិទ្ធភាពយូរអង្វែង',
        },
      ],
    },
    skills: {
      tag: 'ជំនាញរបស់ខ្ញុំ',
      heading: 'បច្ចេកវិទ្យាដែលខ្ញុំស្ទាត់ជំនាញ',
      subtext:
        'ការចាត់ថ្នាក់ជំនាញបច្ចេកទេសយ៉ាងម៉ត់ចត់ រួមមានភាសាសរសេរកូដស្នូល បណ្ណាល័យ Frontend ប្រព័ន្ធ Backend មូលដ្ឋានទិន្នន័យ និងឧបករណ៍ដាក់ដំណើរការកម្មវិធី។',
      categories: [
        {
          id: 'languages',
          title: 'Programming Languages (ភាសាសរសេរកូដ)',
          skills: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Python'],
        },
        {
          id: 'frontend',
          title: 'Frontend Frameworks & Libraries',
          skills: ['React.js', 'Vue.js', 'Tailwind CSS', 'Bootstrap'],
        },
        {
          id: 'backend',
          title: 'Backend Frameworks & Runtimes',
          skills: ['Node.js', 'Express.js', 'Laravel', 'FastAPI', 'Java', 'Spring Boot', 'C#', 'ASP.NET'],
        },
        {
          id: 'databases',
          title: 'Databases (មូលដ្ឋានទិន្នន័យ)',
          skills: ['MySQL', 'SQL Server', 'Oracle', 'SQLite'],
        },
        {
          id: 'tools',
          title: 'Tools & Deployment (ឧបករណ៍ & ការដាក់ដំណើរការ)',
          skills: ['Git', 'GitHub', 'Vercel'],
        },
      ],
    },
    projects: {
      tag: 'គម្រោងលេចធ្លោ',
      heading: 'ស្នាដៃ និងគម្រោងវិស្វកម្មថ្មីៗ',
      subtext:
        'គម្រោងជាក់ស្តែងដែលបង្ហាញពីការអភិវឌ្ឍប្រព័ន្ធគេហទំព័រកម្រិតសហគ្រាស កម្មវិធី AI Desktop និងប្រព័ន្ធគ្រប់គ្រងស្ថាប័ន។',
      viewProject: 'មើលគម្រោង',
      items: [
        {
          num: '01',
          title: 'ប្រព័ន្ធគ្រប់គ្រងការអប់រំ',
          category: 'ប្រព័ន្ធគ្រប់គ្រងការអប់រំ Full-Stack',
          description:
            'អភិវឌ្ឍប្រព័ន្ធគ្រប់គ្រងការអប់រំពេញលេញ ដែលរួមមានផ្ទាំងគ្រប់គ្រងទិន្នន័យ ប្រព័ន្ធសុវត្ថិភាពកំណត់សិទ្ធិអ្នកប្រើប្រាស់ និងគេហទំព័រសាធារណៈសម្រាប់ស្ថាប័នសិក្សា។',
          techStack: ['React', 'Node.js', 'Laravel', 'MySQL'],
          link: 'https://mineadev.online',
          image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80',
        },
        {
          num: '02',
          title: 'movie-story-ai',
          category: 'កម្មវិធី AI Desktop ស្វ័យប្រវត្តិ',
          description:
            'បង្កើតកម្មវិធីកុំព្យូទ័រដោយប្រើប្រាស់បច្ចេកវិទ្យាបញ្ញាសិប្បនិម្មិត (AI) ដើម្បីសម្រួលដល់ដំណើរការសង្ខេបសាច់រឿង និងការផលិតមាតិកាដោយស្វ័យប្រវត្តិ។',
          techStack: ['Electron', 'React', 'FastAPI', 'Faster Whisper', 'Gemini API'],
          link: 'https://github.com',
          image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
        },
        {
          num: '03',
          title: 'Enterprise Analytics Suite',
          category: 'ផ្ទាំងវិភាគទិន្នន័យអាជីវកម្មទាន់ហេតុការណ៍',
          description:
            'អភិវឌ្ឍផ្ទាំងគ្រប់គ្រងទិន្នន័យកម្រិតសហគ្រាស ដែលផ្តល់នូវការវិភាគចំណូលទាន់ហេតុការណ៍ ការតាមដានស្តុកទំនិញស្វ័យប្រវត្តិ និងរបាយការណ៍អាជីវកម្មសំខាន់ៗ។',
          techStack: ['React', 'Tailwind CSS', 'Node.js', 'SQL Server'],
          link: 'https://github.com',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        },
      ],
    },
    contact: {
      tag: 'ទំនាក់ទំនង',
      heading: 'កសាងដំណោះស្រាយឌីជីថលរួមគ្នា',
      subtext:
        'កំពុងស្វែងរកវិស្វករផ្នែកទន់សម្រាប់ការអភិវឌ្ឍប្រព័ន្ធ Frontend កម្រិតខ្ពស់ រចនាសម្ព័ន្ធ Backend ឬការពិគ្រោះយោបល់កម្មវិធីសិក្សា ICT? សូមទាក់ទងមកខ្ញុំដោយផ្ទាល់។',
      infoTitle: 'ការសហការ និងព័ត៌មានទំនាក់ទំនង',
      infoDesc:
        'បើកទទួលការងារវិស្វកម្មផ្នែកទន់ពេញម៉ោង ការពិគ្រោះយោបល់បច្ចេកទេស និងការបណ្តុះបណ្តាលស្ថាប័ន។',
      email: 'អ៊ីមែល',
      location: 'ទីតាំង',
      locationVal: 'រាជធានីភ្នំពេញ, ប្រទេសកម្ពុជា',
      platform: 'គេហទំព័រផ្ទាល់',
      affiliation: 'តួនាទីបច្ចុប្បន្ន',
      affiliationVal: 'អ្នកអភិវឌ្ឍប្រព័ន្ធ Full-Stack និងគ្រូបង្រៀន ICT',
      yourName: 'ឈ្មោះរបស់អ្នក *',
      yourEmail: 'អាសយដ្ឋានអ៊ីមែល *',
      yourMessage: 'សាររបស់អ្នក *',
      sendBtn: 'ផ្ញើសារ',
      successTitle: 'សារត្រូវបានផ្ញើជោគជ័យ!',
      successDesc: 'សូមអរគុណសម្រាប់ការទាក់ទង។ ខ្ញុំនឹងពិនិត្យនិងឆ្លើយតបទៅកាន់លោកអ្នកវិញយ៉ាងឆាប់រហ័ស។',
      sendAnother: 'ផ្ញើសារថ្មីមួយទៀត',
    },
    footer: {
      copyright: 'រក្សាសិទ្ធិគ្រប់យ៉ាង។',
    },
  },
};

const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio_lang') || 'en';
    }
    return 'en';
  });

  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio_theme_mode') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio_theme_mode', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === 'kh' ? 'km' : 'en';
    localStorage.setItem('portfolio_lang', language);
  }, [language]);

  const toggleLanguage = () => setLanguage((prev) => (prev === 'en' ? 'kh' : 'en'));
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const t = translations[language] || translations.en;

  return (
    <PortfolioContext.Provider
      value={{
        language,
        toggleLanguage,
        theme,
        toggleTheme,
        isDark: theme === 'dark',
        t,
        isKhmer: language === 'kh',
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
