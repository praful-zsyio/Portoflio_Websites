import { motion } from 'framer-motion';
import { ArrowLeft, Download, ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

import { getResumeUrl } from '../api/portfolioApi';
import { ContactFooterSection } from '../components/sections/ContactFooterSection';
import {
  countRoleExperienceMonths,
  countTotalExperienceMonths,
} from '../utils/experienceCounter';

export const ResumePage = ({ portfolio, onReachOut }) => {
  const { profile, experiences, projects, skill_categories, education } = portfolio;
  const totalExperience = countTotalExperienceMonths(experiences);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      className="pt-28"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 lg:px-16 pb-20 space-y-14">
        <div className="space-y-5 border-b border-stroke pb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-muted uppercase tracking-[0.25em] hover:text-text-primary transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <img
                src={profile.avatar_url || '/praful-profile.jpg'}
                alt={`${profile.first_name} ${profile.last_name}`}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top border border-stroke shrink-0"
              />
              <div>
                <h1 className="text-4xl md:text-6xl font-display italic text-text-primary">
                  {profile.first_name} {profile.last_name}
                </h1>
                <p className="text-lg text-muted mt-1">{profile.title}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted mt-4">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#89AACC]" />
                  {profile.location}
                </span>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-text-primary tabular-nums"
                >
                  <Phone size={13} className="text-[#89AACC]" />
                  {profile.phone}
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-text-primary"
                >
                  <Mail size={13} className="text-[#89AACC]" />
                  {profile.email}
                </a>
                {profile.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-text-primary"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink size={12} />
                  </a>
                )}
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-text-primary"
                  >
                    <span>GitHub</span>
                    <ExternalLink size={12} />
                  </a>
                )}
                </div>
              </div>
            </div>

            <a
              href={getResumeUrl(true)}
              download="Praful_Sonwane_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full accent-gradient px-6 py-3 text-xs uppercase tracking-wider font-medium text-bg hover:opacity-90 shrink-0 self-start md:self-auto"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
          </div>

          <p className="text-sm text-text-primary/85 leading-relaxed max-w-4xl">
            {profile.objective}
          </p>
        </div>

        {/* Experience */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-3xl font-display italic text-text-primary">
              Professional Experience
            </h2>
            {totalExperience.totalMonths > 0 && (
              <span className="text-xs px-3 py-1 rounded-full border border-[#89AACC]/40 bg-surface text-[#89AACC] tabular-nums">
                Total Experience: {totalExperience.formatted} ({totalExperience.totalMonths} mos · Updated {totalExperience.asOf})
              </span>
            )}
          </div>
          <div className="space-y-4">
            {experiences.map((exp, idx) => {
              const duration = countRoleExperienceMonths(exp);
              return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true, amount: 0.15 }}
                className="rounded-3xl bg-surface border border-stroke p-6 space-y-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-medium text-text-primary">
                      {exp.role}{' '}
                      <span className="font-display italic text-muted font-normal">
                        | {exp.company}
                      </span>
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 text-xs tabular-nums">
                    <span className="text-[#89AACC]">{exp.period}</span>
                    {duration.label && (
                      <span className="px-2.5 py-0.5 rounded-full bg-bg border border-stroke text-muted">
                        {duration.label}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-1.5 text-sm text-text-primary/85">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="text-[#89AACC]">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
            })}
          </div>
        </section>

        {/* Key Projects */}
        <section className="space-y-6">
          <h2 className="text-3xl font-display italic text-text-primary">
            Key Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((proj, idx) => (
              <motion.div
                key={proj.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true, amount: 0.15 }}
                className="rounded-3xl bg-surface border border-stroke p-6 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-medium text-text-primary">
                    {proj.title}
                  </h3>
                  <div className="flex items-center gap-3 shrink-0">
                    {proj.live_url && (
                      <a
                        href={proj.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-[#89AACC] hover:underline inline-flex items-center gap-1"
                      >
                        <Globe size={11} />
                        <span>Live</span>
                      </a>
                    )}
                    {proj.github_url && (
                      <a
                        href={proj.github_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-[#89AACC] hover:underline inline-flex items-center gap-1"
                      >
                        <span>GitHub</span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {proj.summary}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech_stack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-bg border border-stroke text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-display italic text-text-primary">
            Technical Skills
          </h2>
          <div className="rounded-3xl bg-surface border border-stroke divide-y divide-stroke">
            {skill_categories.map((cat) => (
              <div
                key={cat.id}
                className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
              >
                <strong className="sm:col-span-3 text-xs uppercase tracking-wider text-[#89AACC]">
                  {cat.name}
                </strong>
                <div className="sm:col-span-9 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full bg-bg border border-stroke text-xs text-text-primary/85"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Education, Strengths, Languages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="rounded-3xl bg-surface border border-stroke p-6 space-y-4">
            <h2 className="text-2xl font-display italic text-text-primary">
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="pb-4 last:pb-0 border-b last:border-b-0 border-stroke"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-medium text-text-primary">
                      {edu.degree}
                    </h3>
                    <span className="text-xs text-[#89AACC] tabular-nums">
                      {edu.graduation_date}
                    </span>
                  </div>
                  <p className="text-sm text-muted mt-0.5">{edu.institution}</p>
                  <p className="text-xs text-text-primary/80 mt-1 tabular-nums">
                    {edu.score_label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-surface border border-stroke p-6 space-y-4">
            <h2 className="text-2xl font-display italic text-text-primary">
              Key Strengths &amp; Languages
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-text-primary/85">
              {profile.strengths.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="text-[#89AACC]">•</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-stroke flex flex-wrap gap-3 text-xs text-muted">
              {profile.languages.map((l) => (
                <span
                  key={l.name}
                  className="px-3 py-1 rounded-full bg-bg border border-stroke text-text-primary/90"
                >
                  {l.name} ({l.level})
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>

      <ContactFooterSection profile={portfolio.profile} onReachOut={onReachOut} />
    </motion.div>
  );
};
