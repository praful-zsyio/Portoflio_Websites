import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import {
  countRoleExperienceMonths,
  countTotalExperienceMonths,
} from '../../utils/experienceCounter';
import { ProjectArtwork } from '../ProjectArtwork';

export const ExperienceJournalSection = ({ experiences }) => {
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState(null);
  const [referenceDate, setReferenceDate] = useState(() => new Date());

  // Re-evaluate continuous monthly counter whenever tab regains visibility or month changes
  useEffect(() => {
    const syncClock = () => setReferenceDate(new Date());
    const onVisibility = () => {
      if (document.visibilityState === 'visible') syncClock();
    };
    const interval = window.setInterval(syncClock, 60 * 60 * 1000);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const totalExperience = countTotalExperienceMonths(experiences, referenceDate);

  return (
    <section id="experience" className="bg-bg py-16 md:py-24 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12"
        >
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                style={{ transformOrigin: 'left' }}
                className="w-8 h-px bg-stroke inline-block"
                aria-hidden="true"
              />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Experience
              </span>
              {totalExperience.totalMonths > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#89AACC]/40 bg-surface px-3 py-1 text-[11px] text-[#89AACC] tabular-nums">
                  <Clock size={11} />
                  <span>
                    Total: {totalExperience.formatted} ({totalExperience.totalMonths} mos · {totalExperience.asOf})
                  </span>
                </span>
              )}
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-text-primary">
              Recent <span className="font-display italic">roles</span>
            </h2>
            <p className="text-sm md:text-base text-muted mt-3 max-w-md">
              Founder at Zsyio Technology (Oct 2025 – Present) and engineering
              internships across React.js, Python Django, and Data Science.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/resume')}
            className="hidden md:inline-flex relative group rounded-full cursor-pointer shrink-0"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm text-text-primary group-hover:border-transparent transition-colors">
              <span>Full resume</span>
              <ArrowRight size={15} />
            </span>
          </button>
        </motion.div>

        <div className="space-y-4">
          {experiences.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            const duration = countRoleExperienceMonths(exp, referenceDate);

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true, margin: '-60px' }}
                className="bg-surface/30 hover:bg-surface border border-stroke rounded-[36px] sm:rounded-[44px] transition-colors overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : exp.id)}
                  className="w-full flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-4 text-left cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-stroke shrink-0 bg-bg">
                    <ProjectArtwork slug={exp.category.toLowerCase()} index={idx} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted mb-1">
                      <span className="uppercase tracking-wider">{exp.category}</span>
                      <span>•</span>
                      <span>{exp.period}</span>
                      {duration.label && (
                        <>
                          <span>•</span>
                          <span className="text-[#89AACC] tabular-nums font-medium">
                            {duration.label}
                          </span>
                        </>
                      )}
                      {exp.is_current && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] text-emerald-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Ongoing</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg md:text-xl font-medium text-text-primary">
                      {exp.role}{' '}
                      <span className="font-display italic text-text-primary/80 font-normal">
                        — {exp.company}
                      </span>
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-start sm:self-center pr-2">
                    <span className="text-xs text-muted hidden md:inline">
                      {exp.tech_tags.slice(0, 3).join(' · ')}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-muted transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-text-primary' : ''
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-24 pb-6 pt-2 border-t border-stroke/70 space-y-3">
                        <ul className="space-y-1.5 text-sm text-text-primary/85">
                          {exp.highlights.map((bullet, bIdx) => (
                            <motion.li
                              key={bullet}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.25, delay: bIdx * 0.04 }}
                              className="flex items-start gap-2.5"
                            >
                              <span className="text-[#89AACC] mt-0.5">•</span>
                              <span>{bullet}</span>
                            </motion.li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {exp.tech_tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-3 py-1 rounded-full border border-stroke bg-bg text-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
