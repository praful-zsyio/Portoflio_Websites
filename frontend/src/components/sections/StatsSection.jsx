import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

import { countTotalExperienceMonths } from '../../utils/experienceCounter';

function AnimatedStatValue({ rawValue }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(rawValue);

  useEffect(() => {
    const isJsdom =
      typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom');
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isJsdom || reduced || !inView) return undefined;

    const match = String(rawValue).match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return undefined;

    const target = parseFloat(match[1]);
    const suffix = match[2] || '';
    const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = (target * eased).toFixed(decimals);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, rawValue]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export const StatsSection = ({ metrics, experiences = [] }) => {
  const liveTotal = countTotalExperienceMonths(experiences);
  const monthsCount =
    liveTotal.totalMonths > 0
      ? liveTotal.totalMonths
      : metrics.total_experience_months || 26;
  const formattedLabel =
    liveTotal.totalMonths > 0
      ? liveTotal.formatted
      : metrics.total_experience_label || '2 yrs 2 mos';

  const stats = [
    {
      value: `${monthsCount}m`,
      label: `Continuous Experience (${formattedLabel})`,
      sub: 'Founder at Zsyio Technology (Oct 2025 – Present) & 4 Internships',
    },
    {
      value: `${metrics.projects_count}+`,
      label: 'Full-Stack Projects',
      sub: 'Django, React.js, MongoDB, MySQL & AI Studio',
    },
    {
      value: metrics.gpa,
      label: 'B.Tech CS GPA / 10.0',
      sub: 'SKITM Indore (Jun 2024) • 8 Technical Skill Domains',
    },
  ];

  return (
    <section className="bg-bg py-16 md:py-24 border-y border-stroke/60">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true, margin: '-80px' }}
              className="space-y-2"
            >
              <p className="text-5xl md:text-7xl font-display italic text-text-primary tabular-nums">
                <AnimatedStatValue rawValue={stat.value} />
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.15 + idx * 0.08 }}
                viewport={{ once: true }}
                style={{ transformOrigin: 'left' }}
                className="h-px w-12 bg-[#89AACC]/60"
              />
              <h3 className="text-base font-medium text-text-primary pt-1">
                {stat.label}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
