import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Globe } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import ContactForm from './ContactForm';

const Contact = () => {
  const { t, isKhmer } = usePortfolio();

  return (
    <section
      id="contact"
      className="py-16 md:py-24 relative bg-transparent transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-600 dark:text-violet-400 text-xs font-semibold tracking-wider uppercase mb-2.5">
            <span className="font-heading">{t.contact.tag}</span>
          </div>

          <h2
            className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white font-heading tracking-tight ${
              isKhmer ? 'leading-relaxed' : 'leading-tight'
            }`}
          >
            {t.contact.heading}
          </h2>

          <p
            className={`mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base font-body max-w-xl mx-auto ${
              isKhmer ? 'leading-relaxed' : 'leading-relaxed'
            }`}
          >
            {t.contact.subtext}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start max-w-5xl mx-auto">
          {/* Contact Details Card with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-5"
          >
            <h3
              className={`text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-heading ${
                isKhmer ? 'leading-snug' : ''
              }`}
            >
              {t.contact.infoTitle}
            </h3>

            <p
              className={`text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-body leading-relaxed ${
                isKhmer ? 'leading-relaxed' : ''
              }`}
            >
              {t.contact.infoDesc}
            </p>

            <div className="space-y-4 pt-1">
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase font-bold text-slate-600 tracking-wider font-heading">
                    {t.contact.email}
                  </p>
                  <a
                    href="mailto:contact@mineadev.online"
                    className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 transition-colors font-body"
                  >
                    contact@mineadev.online
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase font-bold text-slate-600 tracking-wider font-heading">
                    {t.contact.location}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white font-body">
                    {t.contact.locationVal}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase font-bold text-slate-600 tracking-wider font-heading">
                    {t.contact.platform}
                  </p>
                  <a
                    href="https://mineadev.online"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-semibold text-violet-600 dark:text-violet-400 hover:underline font-body"
                  >
                    mineadev.online
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-3.5 border-t border-slate-200/80 dark:border-slate-800/80">
              <span className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider block font-heading">
                {t.contact.affiliation}
              </span>
              <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mt-0.5 font-body">
                {t.contact.affiliationVal}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Contact Form with Telegram Dispatch */}
          <motion.div
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
