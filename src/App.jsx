import React from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { PortfolioProvider } from './context/PortfolioContext';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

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
      className="relative min-h-screen bg-white dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 selection:bg-zinc-900 selection:text-white dark:selection:bg-indigo-500/30 dark:selection:text-indigo-200 font-body antialiased overflow-x-clip transition-colors duration-300"
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-600 via-sky-500 to-indigo-600 dark:from-indigo-500 dark:via-sky-400 dark:to-emerald-400 origin-left z-[60] pointer-events-none"
      />

      {/* Interactive Constellation + Soft Drifting Aurora Background */}
      <AnimatedBackground />

      {/* Main Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <AnimatePresence mode="wait">
          <main key="portfolio-main" className="flex-1">
            <Hero />
            <TechMarquee />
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
