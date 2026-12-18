import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Globe, Trash2 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

import { deleteAIProject, fetchProjectsByTech } from '../api/portfolioApi';
import { AIStudioPanel } from '../components/AIStudioPanel';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ContactFooterSection } from '../components/sections/ContactFooterSection';

const TECH_FILTERS = ['ALL', 'Django', 'React.js', 'MongoDB', 'MySQL', 'REST APIs'];

export const WorkPage = ({
  portfolio,
  onProjectsChange,
  onSelectProject,
  onReachOut,
}) => {
  const [searchParams] = useSearchParams();
  const initialBase = searchParams.get('base');
  const [selectedTech, setSelectedTech] = useState('ALL');
  const [apiFiltered, setApiFiltered] = useState(null);

  const displayedProjects = useMemo(() => {
    if (apiFiltered) return apiFiltered;
    if (selectedTech === 'ALL') return portfolio.projects;
    return portfolio.projects.filter((p) =>
      p.tech_stack.some((t) => t.toLowerCase() === selectedTech.toLowerCase())
    );
  }, [apiFiltered, portfolio.projects, selectedTech]);

  const handleFilter = async (tech) => {
    setSelectedTech(tech);
    setApiFiltered(null);
    if (tech !== 'ALL') {
      try {
        const list = await fetchProjectsByTech(tech);
        setApiFiltered(list);
      } catch {
        // Fallback to local filtering when offline
      }
    }
  };

  const handleDelete = async (slug) => {
    try {
      await deleteAIProject(slug);
      onProjectsChange(portfolio.projects.filter((p) => p.slug !== slug));
      if (apiFiltered) {
        setApiFiltered(apiFiltered.filter((p) => p.slug !== slug));
      }
    } catch {
      // Ignore if backend rejects protected project deletion
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      className="pt-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pb-20 space-y-14">
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-muted uppercase tracking-[0.25em] hover:text-text-primary transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-6xl font-normal tracking-tight text-text-primary">
                All <span className="font-display italic">projects</span> &amp; AI Studio
              </h1>
              <p className="text-sm md:text-base text-muted mt-3 max-w-xl">
                Browse Praful Sonwane&apos;s production case studies, filter by
                stack via Django REST API, or generate new architectures using
                existing projects.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {TECH_FILTERS.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => handleFilter(tech)}
                  className={`px-4 py-2 rounded-full text-xs border transition-colors cursor-pointer ${
                    selectedTech === tech
                      ? 'bg-text-primary text-bg border-text-primary font-medium'
                      : 'bg-surface text-muted border-stroke hover:text-text-primary'
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <Tilt3DCard
                  as="article"
                  maxTilt={5}
                  className="rounded-3xl bg-surface border border-stroke hover:border-[#89AACC]/50 overflow-hidden flex flex-col justify-between h-full"
                >
              <div
                onClick={() => onSelectProject(project)}
                className="h-56 bg-bg border-b border-stroke relative cursor-pointer group overflow-hidden"
              >
                <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                  <ProjectArtwork
                    slug={project.slug}
                    index={idx}
                    imageUrl={project.image_url}
                    alt={project.title}
                  />
                </div>
                {project.is_ai_generated && (
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest px-3 py-1 rounded-full accent-gradient text-bg font-medium">
                    AI Created
                  </span>
                )}
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h2
                    onClick={() => onSelectProject(project)}
                    className="text-2xl font-display italic text-text-primary cursor-pointer hover:text-[#89AACC] transition-colors"
                  >
                    {project.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    {project.summary}
                  </p>
                  {project.architecture_highlights.length > 0 && (
                    <ul className="pt-2 space-y-1 text-xs text-text-primary/80">
                      {project.architecture_highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[#89AACC]">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-4 border-t border-stroke flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-bg border border-stroke text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {project.is_ai_generated && (
                      <button
                        type="button"
                        onClick={() => handleDelete(project.slug)}
                        aria-label={`Delete ${project.title}`}
                        className="inline-flex items-center gap-1 rounded-full border border-red-500/40 px-3 py-1.5 text-xs text-red-400 hover:bg-red-950/40 cursor-pointer"
                      >
                        <Trash2 size={12} />
                        <span>Delete</span>
                      </button>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#89AACC]/50 bg-bg px-3.5 py-1.5 text-xs text-text-primary hover:border-[#89AACC]"
                      >
                        <Globe size={11} />
                        <span>Live Site</span>
                      </a>
                    )}
                    {project.github_url && (
                      <a
                        href={project.github_url}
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
              </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* AI Studio Section */}
        <div className="pt-6 border-t border-stroke space-y-6">
          <div>
            <p className="text-xs text-muted uppercase tracking-[0.3em] mb-2">
              AI Workspace
            </p>
            <h2 className="text-3xl md:text-5xl font-normal text-text-primary">
              Build with <span className="font-display italic">AI Studio</span>
            </h2>
          </div>

          <AIStudioPanel
            projects={portfolio.projects}
            initialBaseSlug={initialBase}
            onProjectCreated={(newProj) =>
              onProjectsChange([...portfolio.projects, newProj])
            }
          />
        </div>
      </div>

      <ContactFooterSection profile={portfolio.profile} onReachOut={onReachOut} />
    </motion.div>
  );
};
