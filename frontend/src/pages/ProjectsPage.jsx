import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { ContactFooterSection } from '../components/sections/ContactFooterSection';
import { SelectedWorksSection } from '../components/sections/SelectedWorksSection';

const STACK_PILLARS = [
  { name: 'React.js + Vite', role: 'Modular UI & GSAP/Three.js Motion' },
  { name: 'Python + Django', role: 'RESTful APIs, Auth & ORM Pipelines' },
  { name: 'JWT Auth + RBAC', role: 'Role-Based Access & Security' },
  { name: 'MySQL + MongoDB', role: 'Relational & Document Persistence' },
];

export const ProjectsPage = ({ portfolio, onSelectProject, onReachOut }) => {
  const navigate = useNavigate();
  const featuredCount = portfolio.projects.filter((p) => !p.is_ai_generated).length;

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
              {featuredCount} Production Systems
            </p>
            <h1 className="text-4xl md:text-6xl font-normal tracking-tight text-text-primary">
              Case Studies &amp; <span className="font-display italic">Deployments</span>
            </h1>
            <p className="text-sm md:text-base text-muted mt-3 max-w-2xl">
              Inspect live deployments including Prime Staffing Services at{' '}
              <span className="text-text-primary">primestaffingservice.com</span>,
              full-stack e-commerce builds, and real-time learning platforms.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/work')}
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-3 text-xs uppercase tracking-wider text-text-primary hover:border-[#89AACC] transition-colors cursor-pointer shrink-0 self-start md:self-auto"
          >
            <Layers size={14} className="text-[#89AACC]" />
            <span>Filter &amp; AI Studio</span>
            <ArrowRight size={13} />
          </button>
        </motion.div>
      </div>

      <SelectedWorksSection
        projects={portfolio.projects}
        onSelectProject={onSelectProject}
      />

      <section className="bg-bg py-12 md:py-16 border-t border-stroke/60">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STACK_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-2xl border border-stroke bg-surface p-5 space-y-1.5"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#89AACC]">
                  0{idx + 1}
                </p>
                <h3 className="text-base font-medium text-text-primary">
                  {pillar.name}
                </h3>
                <p className="text-xs text-muted leading-relaxed">{pillar.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactFooterSection profile={portfolio.profile} onReachOut={onReachOut} />
    </motion.div>
  );
};
