import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ExternalLink, Mail, MapPin, Phone, Send, X } from 'lucide-react';

import { submitContactInquiry } from '../../api/portfolioApi';

const INQUIRY_TYPES = [
  { value: 'full_time', label: 'Full-Time' },
  { value: 'freelance', label: 'Freelance' },
  { value: 'contract', label: 'Contract' },
  { value: 'collaboration', label: 'Collaboration' },
];

export function ReachOutModal({ open, profile, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [inquiryType, setInquiryType] = useState('full_time');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setConfirmation(null);

    try {
      const res = await submitContactInquiry({
        name,
        email,
        company,
        inquiry_type: inquiryType,
        preferred_date: preferredDate,
        message,
      });
      setConfirmation(res.message);
      setName('');
      setEmail('');
      setCompany('');
      setPreferredDate('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Reach out to Praful Sonwane"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full rounded-3xl bg-surface border border-stroke p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-stroke">
              <div>
                <p className="text-xs text-muted uppercase tracking-[0.25em]">
                  Say Hi • Django Contact API
                </p>
                <h2 className="text-3xl sm:text-4xl font-display italic text-text-primary mt-1">
                  Schedule a conversation
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="p-2 rounded-full border border-stroke text-muted hover:text-text-primary cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6">
              <div className="md:col-span-5 space-y-4 text-sm">
                <p className="text-muted leading-relaxed">
                  {profile.availability_text} Messages are stored directly in
                  Django SQLite via <code className="text-text-primary">/api/contact/</code>.
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 text-text-primary/90 hover:text-text-primary"
                  >
                    <Mail size={15} className="text-[#89AACC] shrink-0" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 text-text-primary/90 hover:text-text-primary tabular-nums"
                  >
                    <Phone size={15} className="text-[#89AACC] shrink-0" />
                    <span>{profile.phone}</span>
                  </a>
                  <div className="flex items-center gap-3 text-muted">
                    <MapPin size={15} className="text-[#89AACC] shrink-0" />
                    <span>{profile.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-3">
                  {profile.linkedin_url && (
                    <a
                      href={profile.linkedin_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg px-3.5 py-1.5 text-xs text-text-primary hover:border-[#89AACC]"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                  {profile.github_url && (
                    <a
                      href={profile.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg px-3.5 py-1.5 text-xs text-text-primary hover:border-[#89AACC]"
                    >
                      <span>GitHub</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs text-muted uppercase tracking-wider">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#89AACC]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-muted uppercase tracking-wider">
                      Email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#89AACC]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs text-muted uppercase tracking-wider">
                      Company
                    </span>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Optional"
                      className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#89AACC]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-muted uppercase tracking-wider">
                      Preferred Date
                    </span>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-[#89AACC]"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setInquiryType(opt.value)}
                      className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                        inquiryType === opt.value
                          ? 'bg-text-primary text-bg border-text-primary font-medium'
                          : 'bg-bg text-muted border-stroke hover:text-text-primary'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <label className="block space-y-1">
                  <span className="text-xs text-muted uppercase tracking-wider">
                    Message *
                  </span>
                  <textarea
                    required
                    minLength={10}
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell Praful about your project or role..."
                    className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#89AACC]"
                  />
                </label>

                {error && (
                  <p className="text-xs text-red-400 bg-red-950/30 border border-red-500/30 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}

                {confirmation && (
                  <div className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-950/30 border border-emerald-500/30 rounded-xl px-3 py-2.5">
                    <Check size={14} className="shrink-0" />
                    <span>{confirmation}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full accent-gradient px-6 py-3 text-xs uppercase tracking-wider font-medium text-bg hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
                >
                  <Send size={13} />
                  <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
