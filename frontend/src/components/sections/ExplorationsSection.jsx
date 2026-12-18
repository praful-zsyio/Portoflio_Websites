import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { ProjectArtwork } from '../ProjectArtwork';

gsap.registerPlugin(ScrollTrigger);

const ROTATION_CLASSES = [
  '-rotate-2',
  'rotate-2',
  '-rotate-1',
  'rotate-1',
  '-rotate-2',
  'rotate-2',
];

export const ExplorationsSection = ({ skillCategories }) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const navigate = useNavigate();

  const items = skillCategories.slice(0, 6);
  const leftItems = items.filter((_, idx) => idx % 2 === 0);
  const rightItems = items.filter((_, idx) => idx % 2 === 1);

  useEffect(() => {
    const section = sectionRef.current;
    const pinned = contentRef.current;
    if (!section || !pinned) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        pin: pinned,
        start: 'top top',
        end: 'bottom bottom',
        pinSpacing: false,
      });

      if (leftColRef.current) {
        gsap.to(leftColRef.current, {
          y: -80,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (rightColRef.current) {
        gsap.to(rightColRef.current, {
          y: -160,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[260vh] md:min-h-[300vh] bg-bg overflow-hidden"
    >
      {/* Layer 1: Pinned center */}
      <div
        ref={contentRef}
        className="h-screen flex flex-col items-center justify-center text-center px-6 relative z-10 pointer-events-none"
      >
        <span className="text-xs text-muted uppercase tracking-[0.3em] mb-4">
          Explorations
        </span>
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-normal tracking-tight text-text-primary mb-4">
          Technical <span className="font-display italic">playground</span>
        </h2>
        <p className="text-sm md:text-base text-muted max-w-md mb-8">
          Core engineering pillars powering Praful&apos;s Django, React, Data
          Science &amp; AI workflows. Click any tile to inspect stack items.
        </p>

        <button
          type="button"
          onClick={() => navigate('/work')}
          className="pointer-events-auto relative group rounded-full cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm text-text-primary group-hover:border-transparent transition-colors">
            <span>Open AI Studio &amp; Work</span>
            <ArrowUpRight size={15} />
          </span>
        </button>
      </div>

      {/* Layer 2: Parallax columns */}
      <div className="relative z-20 max-w-[1400px] mx-auto px-6 md:px-12 py-24 pointer-events-none">
        <div className="grid grid-cols-2 gap-6 sm:gap-12 md:gap-40 items-start">
          <div ref={leftColRef} className="space-y-16 md:space-y-28 pt-12">
            {leftItems.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, amount: 0.2 }}
                className="flex justify-start"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSkill(cat)}
                  className={`pointer-events-auto aspect-square max-w-[320px] w-full rounded-2xl border border-stroke bg-surface/95 overflow-hidden relative group cursor-pointer text-left transition-transform duration-300 hover:scale-[1.03] ${
                    ROTATION_CLASSES[idx * 2] || ''
                  }`}
                >
                  <div className="w-full h-full opacity-70 group-hover:opacity-90 transition-opacity">
                    <ProjectArtwork slug={cat.name.toLowerCase()} index={idx * 2} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent p-5 flex flex-col justify-end">
                    <span className="text-[11px] uppercase tracking-[0.25em] text-muted">
                      Domain 0{cat.display_order}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display italic text-text-primary mt-1">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-muted mt-1 line-clamp-1">
                      {cat.items.slice(0, 3).join(' • ')}
                    </p>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>

          <div ref={rightColRef} className="space-y-16 md:space-y-28 pt-36 md:pt-56">
            {rightItems.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, amount: 0.2 }}
                className="flex justify-end"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSkill(cat)}
                  className={`pointer-events-auto aspect-square max-w-[320px] w-full rounded-2xl border border-stroke bg-surface/95 overflow-hidden relative group cursor-pointer text-left transition-transform duration-300 hover:scale-[1.03] ${
                    ROTATION_CLASSES[idx * 2 + 1] || ''
                  }`}
                >
                  <div className="w-full h-full opacity-70 group-hover:opacity-90 transition-opacity">
                    <ProjectArtwork slug={cat.name.toLowerCase()} index={idx * 2 + 1} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent p-5 flex flex-col justify-end">
                    <span className="text-[11px] uppercase tracking-[0.25em] text-muted">
                      Domain 0{cat.display_order}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display italic text-text-primary mt-1">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-muted mt-1 line-clamp-1">
                      {cat.items.slice(0, 3).join(' • ')}
                    </p>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Animated Lightbox */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSkill(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full rounded-3xl bg-surface border border-stroke p-7 space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-muted uppercase tracking-[0.25em]">
                    Skill Domain
                  </p>
                  <h3 className="text-3xl font-display italic text-text-primary mt-1">
                    {selectedSkill.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close lightbox"
                  className="p-2 rounded-full border border-stroke text-muted hover:text-text-primary cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedSkill.items.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-full bg-bg border border-stroke text-sm text-text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
