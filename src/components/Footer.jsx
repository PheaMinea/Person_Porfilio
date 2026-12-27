import React from 'react';
import { GithubIcon, LinkedinIcon, TelegramIcon } from './Icons';
import { Mail, ArrowUp } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const Footer = () => {
  const { t } = usePortfolio();

  const quickLinks = [
    { name: t.navbar.home, href: '#home' },
    { name: t.navbar.about, href: '#about' },
    { name: t.navbar.skills, href: '#skills' },
    { name: t.navbar.projects, href: '#projects' },
    { name: t.navbar.contact, href: '#contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-white/80 dark:bg-zinc-950/70 backdrop-blur-xl border-t border-zinc-200/80 dark:border-white/[0.06] py-10 text-zinc-600 dark:text-zinc-400 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-sky-500 p-[1px]">
              <div className="w-full h-full rounded-[6px] bg-white dark:bg-zinc-950 flex items-center justify-center font-mono text-[11px] font-bold text-zinc-900 dark:text-white">
                M.
              </div>
            </div>
            <span className="font-bold text-base tracking-tight text-zinc-900 dark:text-white font-heading">
              Minea<span className="text-indigo-600 dark:text-indigo-400">.dev</span>
            </span>
          </div>

          {/* Quick Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-5">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors font-heading"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/PheaMinea"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.07] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.18] transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.07] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.18] transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=mineaphea737@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.07] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.18] transition-colors"
              aria-label="Email via Gmail"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://t.me/PheaMineaIT"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.07] text-zinc-600 dark:text-zinc-400 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-300 dark:hover:border-sky-400/40 transition-colors"
              aria-label="Telegram"
            >
              <TelegramIcon className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2 rounded-lg bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/80 dark:hover:bg-white/[0.12] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200/70 dark:border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <p className="font-body">
            © {new Date().getFullYear()} Minea. {t.footer.copyright}
          </p>
          <p className="font-mono text-[11px] text-zinc-400 dark:text-zinc-600">
            Built with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
