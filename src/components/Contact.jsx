import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Globe, Copy, Check, Briefcase } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import ContactForm from './ContactForm';

const Contact = () => {
  const { t, isKhmer } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const emailAddress = 'mineaphea737@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 relative overflow-hidden border-t border-zinc-200/80 dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-3 mb-12 sm:mb-14"
        >
          <div className="section-eyebrow">
            <span>04</span>
            <span className="text-indigo-300 dark:text-zinc-600">/</span>
            <span>{t.contact.tag}</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white font-heading tracking-tight ${
              isKhmer ? 'leading-relaxed' : 'leading-tight'
            }`}
          >
            {t.contact.heading}
          </h2>

          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base font-body leading-relaxed">
            {t.contact.subtext}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Direct Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 p-6 sm:p-8 rounded-2xl surface-card space-y-6"
          >
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white font-heading leading-snug">
                {t.contact.infoTitle}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm font-body leading-relaxed">
                {t.contact.infoDesc}
              </p>
            </div>

            <div className="space-y-3.5 pt-2 border-t border-zinc-200/70 dark:border-white/[0.06]">
              {/* Email with Copy Action */}
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.02] border border-zinc-200/80 dark:border-white/[0.06]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-white/[0.04] border border-indigo-100 dark:border-white/[0.08] text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                      {t.contact.email}
                    </p>
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-zinc-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors truncate block"
                    >
                      {emailAddress}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-white dark:bg-white/[0.04] hover:bg-zinc-100 dark:hover:bg-white/[0.1] border border-zinc-200 dark:border-white/[0.08] text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors shrink-0 cursor-pointer"
                  title={copied ? 'Copied!' : 'Copy email'}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.02] border border-zinc-200/80 dark:border-white/[0.06]">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-white/[0.04] border border-indigo-100 dark:border-white/[0.08] text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    {t.contact.location}
                  </p>
                  <p className="text-sm font-medium text-zinc-900 dark:text-white font-body">
                    {t.contact.locationVal}
                  </p>
                </div>
              </div>

              {/* Live Platform */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.02] border border-zinc-200/80 dark:border-white/[0.06]">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-white/[0.04] border border-indigo-100 dark:border-white/[0.08] text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    {t.contact.platform}
                  </p>
                  <a
                    href="https://mineadev.online"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-indigo-600 dark:text-indigo-300 hover:text-indigo-700 dark:hover:text-indigo-200 hover:underline font-body"
                  >
                    mineadev.online
                  </a>
                </div>
              </div>

              {/* Current Position */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.02] border border-zinc-200/80 dark:border-white/[0.06]">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-white/[0.04] border border-indigo-100 dark:border-white/[0.08] text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    {t.contact.affiliation}
                  </p>
                  <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 font-body">
                    {t.contact.affiliationVal}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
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
