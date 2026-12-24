import React from 'react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Mail } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const Footer = () => {
  const { t } = usePortfolio();

  return (
    <footer className="w-full bg-slate-100/60 dark:bg-slate-950/60 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 py-10 text-slate-600 dark:text-slate-400 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-violet-600 dark:text-violet-500 font-mono font-bold text-lg">&lt; /&gt;</span>
            <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white font-heading">
              Minea<span className="text-violet-600 dark:text-violet-500">.dev</span>
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href="mailto:contact@mineadev.online"
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-slate-600 dark:text-slate-400 text-center md:text-right font-body">
            © {new Date().getFullYear()} Minea. {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
