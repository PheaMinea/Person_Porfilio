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
        'I am an Information Technology undergraduate focused on Backend Development and Web Application Engineering — building reliable backend systems, RESTful APIs, and database-driven web applications with Node.js, Express.js, Laravel, and Python.',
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
      heading: 'Building Reliable Backend Systems & Web Applications',
      p1: 'I am an Information Technology undergraduate with a strong interest in Backend Development and Web Application Engineering. I focus on building backend systems, developing RESTful APIs, managing databases, and creating reliable web applications.',
      p2: 'I have hands-on project experience with Node.js, Express.js, Laravel, and Python. I am eager to improve my technical skills and gain practical experience as a Junior Backend Developer.',
      explore: 'Explore My Categorized Skills',
      stats: [
        {
          title: 'Backend & API Engineering',
          subtitle: 'RESTful APIs with Node.js, Express, Laravel & Python',
        },
        {
          title: 'Database Management',
          subtitle: 'Schema Design, Queries & Relational Databases',
        },
        {
          title: 'Hands-On Web Projects',
          subtitle: 'Reliable Backend Systems & Web Applications',
        },
        {
          title: 'Clean & Reliable Code',
          subtitle: 'Maintainability, Security & Continuous Growth',
        },
      ],
    },
    skills: {
      tag: 'MY SKILLS',
      heading: 'Technologies I Work With',
      subtext:
        'Core programming languages, backend frameworks, relational databases, frontend libraries, and developer tools I use to build RESTful APIs and reliable web applications.',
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
        'Hands-on web applications and backend systems — including e-commerce platforms, management systems, and RESTful APIs built with FastAPI, Spring Boot, ASP.NET Core, React, and MySQL.',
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
      heading: "Let's Connect & Build Together",
      subtext:
        'Looking for a Junior Backend Developer to build backend systems, RESTful APIs, or reliable web applications? Feel free to reach out directly.',
      infoTitle: 'Direct Contact & Opportunities',
      infoDesc:
        'Open to Junior Backend Developer roles, internships, and web application development collaborations.',
      email: 'Email',
      location: 'Location',
      locationVal: 'Phnom Penh, Cambodia',
      platform: 'Live Platform',
      affiliation: 'Current Position',
      affiliationVal: 'IT Undergraduate & Junior Backend Developer',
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
        'ខ្ញុំជានិស្សិតថ្នាក់បរិញ្ញាបត្រផ្នែកព័ត៌មានវិទ្យា ដែលផ្តោតលើការអភិវឌ្ឍប្រព័ន្ធ Backend និងវិស្វកម្មកម្មវិធីគេហទំព័រ — កសាងប្រព័ន្ធ Backend, RESTful APIs និងកម្មវិធីគេហទំព័រដែលមានស្ថិរភាពជាមួយ Node.js, Express.js, Laravel និង Python។',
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
      heading: 'កសាងប្រព័ន្ធ Backend និងកម្មវិធីគេហទំព័រដែលមានស្ថិរភាព',
      p1: 'ខ្ញុំជានិស្សិតថ្នាក់បរិញ្ញាបត្រផ្នែកព័ត៌មានវិទ្យា (Information Technology) ដែលមានចំណាប់អារម្មណ៍ខ្លាំងលើការអភិវឌ្ឍប្រព័ន្ធ Backend (Backend Development) និងវិស្វកម្មកម្មវិធីគេហទំព័រ (Web Application Engineering)។ ខ្ញុំផ្តោតសំខាន់លើការកសាងប្រព័ន្ធ Backend ការអភិវឌ្ឍ RESTful APIs ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ និងការបង្កើតកម្មវិធីគេហទំព័រដែលមានស្ថិរភាពខ្ពស់។',
      p2: 'ខ្ញុំមានបទពិសោធន៍អនុវត្តគម្រោងជាក់ស្តែងជាមួយ Node.js, Express.js, Laravel និង Python។ ខ្ញុំមានឆន្ទៈខ្ពស់ក្នុងការពង្រឹងជំនាញបច្ចេកទេស និងស្វែងរកបទពិសោធន៍ការងារជាក់ស្តែងក្នុងតួនាទីជា Junior Backend Developer។',
      explore: 'ស្វែងយល់ពីជំនាញបែងចែកតាមផ្នែក',
      stats: [
        {
          title: 'វិស្វកម្ម Backend & API',
          subtitle: 'RESTful APIs ជាមួយ Node.js, Express, Laravel & Python',
        },
        {
          title: 'ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ',
          subtitle: 'រចនារចនាសម្ព័ន្ធ, Queries និងប្រព័ន្ធទិន្នន័យ',
        },
        {
          title: 'គម្រោងគេហទំព័រជាក់ស្តែង',
          subtitle: 'ប្រព័ន្ធ Backend និងកម្មវិធីគេហទំព័រដែលមានស្ថិរភាព',
        },
        {
          title: 'កូដស្អាត និងមានស្ថិរភាព',
          subtitle: 'សុវត្ថិភាព ប្រសិទ្ធភាព និងការអភិវឌ្ឍជំនាញជានិច្ច',
        },
      ],
    },
    skills: {
      tag: 'ជំនាញរបស់ខ្ញុំ',
      heading: 'បច្ចេកវិទ្យាដែលខ្ញុំប្រើប្រាស់',
      subtext:
        'ភាសាសរសេរកូដស្នូល, Frameworks សម្រាប់ Backend, មូលដ្ឋានទិន្នន័យ, បណ្ណាល័យ Frontend និងឧបករណ៍អភិវឌ្ឍន៍ដែលខ្ញុំប្រើសម្រាប់កសាង RESTful APIs និងកម្មវិធីគេហទំព័រដែលមានស្ថិរភាព។',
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
        'គម្រោងកម្មវិធីគេហទំព័រ និងប្រព័ន្ធ Backend ជាក់ស្តែង — រួមមានវេបសាយពាណិជ្ជកម្មអនឡាញ ប្រព័ន្ធគ្រប់គ្រង និង RESTful APIs ដែលអភិវឌ្ឍជាមួយ FastAPI, Spring Boot, ASP.NET Core, React និង MySQL។',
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
      heading: 'ភ្ជាប់ទំនាក់ទំនង និងសហការជាមួយគ្នា',
      subtext:
        'កំពុងស្វែងរក Junior Backend Developer សម្រាប់កសាងប្រព័ន្ធ Backend, RESTful APIs ឬកម្មវិធីគេហទំព័រដែលមានស្ថិរភាព? សូមទាក់ទងមកខ្ញុំដោយផ្ទាល់។',
      infoTitle: 'ព័ត៌មានទំនាក់ទំនង និងឱកាសការងារ',
      infoDesc:
        'បើកទទួលឱកាសការងារជា Junior Backend Developer, កម្មសិក្សា (Internship) និងការសហការអភិវឌ្ឍកម្មវិធីគេហទំព័រ។',
      email: 'អ៊ីមែល',
      location: 'ទីតាំង',
      locationVal: 'រាជធានីភ្នំពេញ, ប្រទេសកម្ពុជា',
      platform: 'គេហទំព័រផ្ទាល់',
      affiliation: 'តួនាទីបច្ចុប្បន្ន',
      affiliationVal: 'និស្សិតព័ត៌មានវិទ្យា និង Junior Backend Developer',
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
