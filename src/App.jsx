import React from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { PortfolioProvider } from './context/PortfolioContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import backgroundVideo from './Video/13495-248644905.mp4';

function AppContent() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 selection:bg-indigo-500/20 selection:text-indigo-700 dark:selection:bg-indigo-500/30 dark:selection:text-indigo-200 font-body antialiased overflow-x-clip transition-colors duration-300"
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 dark:from-indigo-500 dark:via-sky-400 dark:to-emerald-400 origin-left z-[60] pointer-events-none"
      />

      {/* Subtle Ambient Background Video Layer */}
      <video
        className="fixed inset-0 z-0 h-full w-full object-cover opacity-[0.05] dark:opacity-[0.14] saturate-50 transition-opacity duration-300"
        src={backgroundVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      {/* Light / Dark Depth Overlay */}
      <div
        className="fixed inset-0 z-[1] bg-gradient-to-b from-[#FAFAFA]/92 via-[#FAFAFA]/88 to-[#FAFAFA] dark:from-[#09090B]/90 dark:via-[#09090B]/85 dark:to-[#09090B] pointer-events-none transition-colors duration-300"
        aria-hidden="true"
      />

      {/* Architectural Grid & Tasteful Ambient Spotlight Layer */}
      <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden" aria-hidden="true">
        {/* Crisp Micro-Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_60%,transparent_100%)]" />

        {/* Subtle Top-Center Indigo Spotlight */}
        <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[460px] rounded-full bg-indigo-500/[0.08] dark:bg-indigo-600/[0.11] blur-[140px]" />

        {/* Subtle Bottom-Right Sky Accent */}
        <div className="absolute -bottom-48 -right-32 w-[600px] h-[500px] rounded-full bg-sky-400/[0.08] dark:bg-sky-500/[0.06] blur-[150px]" />
      </div>

      {/* Main Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <AnimatePresence mode="wait">
          <main key="portfolio-main" className="flex-1">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
        </AnimatePresence>

        <Footer />
      </div>
    </motion.div>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  );
}

export default App;
