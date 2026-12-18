import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { ProjectArtwork } from '../ProjectArtwork';
import { Tilt3DCard } from '../Tilt3DCard';

const SPAN_PATTERN = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7'];

export const SelectedWorksSection = ({ projects, onSelectProject }) => {
  const navigate = useNavigate();

  return (
    <section id="work" className="bg-bg py-12 md:py-16 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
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
                Selected Work
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-text-primary">
              Featured <span className="font-display italic">projects</span>
            </h2>
            <p className="text-sm md:text-base text-muted mt-3 max-w-md">
              A selection of full-stack applications I&apos;ve engineered from
              architecture to deployment.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/work')}
            className="hidden md:inline-flex relative group rounded-full cursor-pointer shrink-0"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm text-text-primary group-hover:border-transparent transition-colors">
              <span>View all work</span>
              <ArrowRight size={15} />
            </span>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects
            .filter((project) => !project.is_ai_generated)
            .map((project, idx, featuredList) => {
              const isOddLast =
                featuredList.length % 2 === 1 && idx === featuredList.length - 1;
              const spanClass = isOddLast
                ? 'md:col-span-12'
                : SPAN_PATTERN[idx % SPAN_PATTERN.length];
              const aspectClass = isOddLast
                ? 'aspect-[16/9] md:aspect-[21/9]'
                : idx % 4 === 0 || idx % 4 === 3
                  ? 'aspect-[16/10]'
                  : 'aspect-[4/3] md:aspect-[10/9]';

              return (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: Math.min(idx * 0.08, 0.32),
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  viewport={{ once: true, margin: '-80px' }}
                  className={`${spanClass} ${aspectClass}`}
                >
                  <Tilt3DCard
                    as="article"
                    maxTilt={6}
                    onClick={() => onSelectProject(project)}
                    className="w-full h-full bg-surface border border-stroke hover:border-[#89AACC]/60 rounded-3xl overflow-hidden relative group cursor-pointer"
                  >
                  <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                    <ProjectArtwork
                      slug={project.slug}
                      index={idx}
                      imageUrl={project.image_url}
                      alt={project.title}
                    />
                  </div>

                  {/* Halftone overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                    style={{
                      backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                      backgroundSize: '4px 4px',
                    }}
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-bg/75 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-all duration-300 flex flex-col items-center justify-center p-6 text-center gap-3">
                    <div className="relative rounded-full p-[2px] accent-gradient animate-gradient-shift">
                      <div className="rounded-full bg-text-primary text-bg px-5 py-2.5 text-sm font-medium">
                        View —{' '}
                        <span className="font-display italic text-base">
                          {project.title}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-muted max-w-md line-clamp-2">
                      {project.tech_stack.join(' • ')}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-stroke px-3.5 py-1.5 text-xs text-text-primary hover:border-[#89AACC]"
                        >
                          <Globe size={12} />
                          <span>Live Site</span>
                        </a>
                      )}
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-stroke px-3.5 py-1.5 text-xs text-text-primary hover:border-[#89AACC]"
                        >
                          <span>GitHub</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Bottom subtle caption visible before hover */}
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 group-hover:opacity-0 transition-opacity duration-200">
                    <span className="text-xs font-medium text-text-primary/95 bg-bg/85 border border-stroke px-3 py-1 rounded-full">
                      {project.title}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[11px] text-[#89AACC] bg-bg/85 border border-stroke px-2.5 py-1 rounded-full hover:border-[#89AACC]"
                        >
                        <Globe size={10} />
                        <span>
                          {project.live_url
                            .replace(/^https?:\/\//, '')
                            .replace(/\/.*$/, '')}
                        </span>
                      </a>
                    )}
                    <span className="text-[11px] text-muted bg-bg/85 border border-stroke px-2.5 py-1 rounded-full">
                      {project.tech_stack.slice(0, 2).join(' · ')}
                    </span>
                  </div>
                </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
        </div>
      </div>
    </section>
  );
};
