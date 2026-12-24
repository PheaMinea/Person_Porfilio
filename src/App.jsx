import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PortfolioProvider } from './context/PortfolioContext';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import backgroundVideo from './Video/13495-248644905.mp4';

function AppContent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen text-slate-900 dark:text-slate-100 selection:bg-violet-600 selection:text-white font-body antialiased transition-colors duration-300 overflow-x-clip"
    >
      {/* Full page video background */}
      <video
        className="fixed inset-0 z-0 h-full w-full object-cover"
        src={backgroundVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="fixed inset-0 z-[1] bg-slate-50/75 dark:bg-slate-950/75 pointer-events-none transition-colors duration-300" aria-hidden="true" />

      {/* Custom Glowing Cursor (Hidden on Mobile) */}
      <CustomCursor />

      {/* =========================================================================
          BACKGROUND EFFECTS & DEPTH (Fixed Background Layer)
          1. Subtle Tech Grid Pattern Overlay (5% opacity)
          2. Ambient Glowing Mesh Gradients (Corners & Center)
          ========================================================================= */}
      <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden" aria-hidden="true">
        {/* Subtle Linear Tech Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff07_1px,transparent_1px),linear-gradient(to_bottom,#ffffff07_1px,transparent_1px)] bg-[size:32px_32px]" />

        {/* Ambient Glowing Mesh Orb: Top-Right (Electric Violet bg-violet-600/10 to 20) */}
        <div className="absolute -top-32 -right-32 w-[550px] h-[550px] rounded-full bg-violet-600/15 dark:bg-violet-600/20 blur-[130px]" />

        {/* Ambient Glowing Mesh Orb: Bottom-Left (Deep Blue / Electric Violet) */}
        <div className="absolute -bottom-32 -left-32 w-[550px] h-[550px] rounded-full bg-blue-600/10 dark:bg-blue-600/15 blur-[140px]" />

        {/* Ambient Glowing Mesh Orb: Center Mid */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-violet-600/5 dark:bg-violet-600/10 blur-[150px]" />
      </div>

      {/* Main Page Content Layer */}
      <div className="relative z-10">
        {/* Sticky Glassmorphic Navbar */}
        <Navbar />

        {/* Main Single-Page Sections with AnimatePresence */}
        <AnimatePresence mode="wait">
          <main key="portfolio-main">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
        </AnimatePresence>

        {/* Global Footer */}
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
