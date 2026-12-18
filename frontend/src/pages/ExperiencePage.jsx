import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { ContactFooterSection } from '../components/sections/ContactFooterSection';
import { ExperienceJournalSection } from '../components/sections/ExperienceJournalSection';
import { ExplorationsSection } from '../components/sections/ExplorationsSection';
import { StatsSection } from '../components/sections/StatsSection';

export const ExperiencePage = ({ portfolio, onReachOut }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="pt-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-muted uppercase tracking-[0.25em] hover:text-text-primary transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stroke pb-8"
        >
          <div>
            <p className="text-xs text-[#89AACC] uppercase tracking-[0.28em] mb-2">
              Industry Engineering Journey
            </p>
            <h1 className="text-4xl md:text-6xl font-normal tracking-tight text-text-primary">
              Experience &amp; <span className="font-display italic">Technical Craft</span>
            </h1>
            <p className="text-sm md:text-base text-muted mt-3 max-w-2xl">
              Founder at Zsyio Technology (Oct 2025 – Present) plus{' '}
              {portfolio.experiences.filter((e) => !e.is_current).length} specialized internships
              spanning Python Django, React.js, RESTful APIs, and Data Science.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/resume')}
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-3 text-xs uppercase tracking-wider text-text-primary hover:border-[#89AACC] transition-colors cursor-pointer shrink-0 self-start md:self-auto"
          >
            <span>Open Full Resume</span>
            <ArrowRight size={13} />
          </button>
        </motion.div>
      </div>

      <ExperienceJournalSection experiences={portfolio.experiences} />
      <StatsSection
        metrics={portfolio.metrics}
        experiences={portfolio.experiences}
      />
      <ExplorationsSection skillCategories={portfolio.skill_categories} />
      <ContactFooterSection profile={portfolio.profile} onReachOut={onReachOut} />
    </motion.div>
  );
};
