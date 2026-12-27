import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const ContactForm = () => {
  const { t, isKhmer } = usePortfolio();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitStatus('error');
      setErrorMessage(
        isKhmer
          ? 'សូមបំពេញព័ត៌មានគ្រប់ប្រអប់ចាំបាច់ទាំងអស់។'
          : 'Please complete all required fields.'
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

    try {
      if (token && chatId) {
        const textMessage = `🔔 *New Portfolio Inquiry*\n\n👤 *Sender:* ${formData.name}\n📧 *Email:* ${formData.email}\n💬 *Message:*\n${formData.message}\n\n🌐 *Platform:* mineadev.online`;

        const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            chat_id: chatId,
            text: textMessage,
            parse_mode: 'Markdown',
          }),
        });

        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.description || 'Failed to dispatch telegram notification');
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 700));
        console.warn(
          'Telegram credentials not found in .env (VITE_TELEGRAM_BOT_TOKEN / VITE_TELEGRAM_CHAT_ID). Simulated submission successful.'
        );
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Telegram dispatch error:', err);
      setSubmitStatus('error');
      setErrorMessage(
        isKhmer
          ? 'មានបញ្ហាក្នុងការផ្ញើសារ។ សូមព្យាយាមម្តងទៀត ឬផ្ញើអ៊ីមែលដោយផ្ទាល់។'
          : err.message || 'Unable to transmit message. Please try again or reach out via direct email.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 sm:p-8 rounded-2xl surface-card">
      <AnimatePresence mode="wait">
        {submitStatus === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="text-center py-12 space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-zinc-900 dark:text-white font-heading">
              {t.contact.successTitle || (isKhmer ? 'សារត្រូវបានផ្ញើជោគជ័យ!' : 'Inquiry Dispatched Successfully!')}
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 font-body max-w-sm mx-auto leading-relaxed">
              {t.contact.successDesc ||
                (isKhmer
                  ? 'សូមអរគុណសម្រាប់ការទាក់ទងមកកាន់ខ្ញុំ។ ខ្ញុំនឹងពិនិត្យនិងឆ្លើយតបយ៉ាងឆាប់រហ័ស។'
                  : 'Thank you for reaching out. Your message has been received and I will respond promptly.')}
            </p>
            <button
              type="button"
              onClick={() => setSubmitStatus('idle')}
              className="mt-4 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1] hover:bg-zinc-200/80 dark:hover:bg-white/[0.12] transition-colors font-heading cursor-pointer"
            >
              {t.contact.sendAnother || (isKhmer ? 'ផ្ញើសារថ្មីមួយទៀត' : 'Send Another Message')}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* Error Banner */}
            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 text-rose-700 dark:text-rose-300 text-xs sm:text-sm flex items-center gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </motion.div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name Field */}
              <div>
                <label className="block text-[11px] font-mono font-medium text-zinc-600 dark:text-zinc-400 uppercase tracking-widest mb-2">
                  {t.contact.yourName}
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={isKhmer ? 'ឧ. លឹម មីនា' : 'Alex Johnson'}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.09] focus:border-indigo-500 dark:focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 text-sm outline-none transition-all duration-200 disabled:opacity-60"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-[11px] font-mono font-medium text-zinc-600 dark:text-zinc-400 uppercase tracking-widest mb-2">
                  {t.contact.yourEmail}
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@company.com"
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.09] focus:border-indigo-500 dark:focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 text-sm outline-none transition-all duration-200 disabled:opacity-60"
                />
              </div>
            </div>

            {/* Message Field */}
            <div>
              <label className="block text-[11px] font-mono font-medium text-zinc-600 dark:text-zinc-400 uppercase tracking-widest mb-2">
                {t.contact.yourMessage}
              </label>
              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder={
                  isKhmer
                    ? 'សូមរៀបរាប់ពីគម្រោង ឬតម្រូវការបច្ចេកវិទ្យារបស់លោកអ្នក...'
                    : 'Describe your project requirements, scope, or inquiry...'
                }
                disabled={isSubmitting}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.09] focus:border-indigo-500 dark:focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 text-sm outline-none transition-all duration-200 resize-none disabled:opacity-60"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-xl bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:bg-zinc-900/60 dark:disabled:bg-white/60 text-white dark:text-zinc-950 font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 font-heading cursor-pointer disabled:cursor-not-allowed shadow-sm"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isKhmer ? 'កំពុងផ្ញើ...' : 'Sending Inquiry...'}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{t.contact.sendBtn || (isKhmer ? 'ផ្ញើសារ' : 'Send Message')}</span>
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;
