import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

import { getResumeUrl } from '../../api/portfolioApi';
import { HlsVideo } from '../HlsVideo';

export const ContactFooterSection = ({ profile, onReachOut }) => {
  const marqueeRef = useRef(null);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        xPercent: -50,
        duration: 40,
        ease: 'none',
        repeat: -1,
      });
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  const marqueePhrase = 'BUILDING THE FUTURE • '.repeat(10);

  return (
    <footer
      id="contact"
      className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden"
    >
      <HlsVideo flipped />
      <div className="absolute inset-0 bg-black/60 pointer-events-none" aria-hidden="true" />

      {/* GSAP Infinite Marquee */}
      <div className="relative z-10 overflow-hidden py-8 border-y border-stroke/60 mb-14">
        <div ref={marqueeRef} className="flex whitespace-nowrap w-max">
          <span className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/85 pr-4">
            {marqueePhrase}
          </span>
          <span
            aria-hidden="true"
            className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/85 pr-4"
          >
            {marqueePhrase}
          </span>
        </div>
      </div>

      {/* CTA & Footer Bar */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col items-center text-center gap-6"
        >
          <p className="text-xs text-muted uppercase tracking-[0.3em]">
            Get in Touch
          </p>
          <h2 className="text-3xl md:text-5xl font-normal text-text-primary">
            Let&apos;s engineer something{' '}
            <span className="font-display italic">remarkable</span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="relative group rounded-full cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <span className="relative block rounded-full border border-stroke bg-surface px-7 py-3.5 text-sm md:text-base text-text-primary group-hover:border-transparent transition-colors">
                {profile.email}
              </span>
            </a>

            <button
              type="button"
              onClick={onReachOut}
              className="relative group rounded-full cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <span className="relative block rounded-full bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary px-7 py-3.5 text-sm md:text-base font-medium transition-colors">
                Schedule a call ↗
              </span>
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="pt-8 border-t border-stroke/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm text-muted"
        >
          <div className="flex flex-wrap items-center justify-center gap-5">
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-text-primary transition-colors"
              >
                LinkedIn
              </a>
            )}
            {profile.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-text-primary transition-colors"
              >
                GitHub
              </a>
            )}
            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="hover:text-text-primary transition-colors"
            >
              {profile.phone}
            </a>
            <a
              href={getResumeUrl(true)}
              download="Praful_Sonwane_Resume.pdf"
              className="hover:text-text-primary transition-colors"
            >
              Resume PDF
            </a>
          </div>

          <div className="flex items-center gap-2.5 text-text-primary/85">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span>Available for projects</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
