import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Globe, X } from 'lucide-react';

import { ProjectArtwork } from '../ProjectArtwork';

export function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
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
            className="max-w-2xl w-full rounded-3xl bg-surface border border-stroke overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="relative h-52 sm:h-64 bg-bg border-b border-stroke shrink-0">
              <ProjectArtwork
                slug={project.slug}
                index={project.display_order || 0}
                imageUrl={project.image_url}
                alt={project.title}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project dialog"
                className="absolute top-4 right-4 p-2 rounded-full bg-bg/85 border border-stroke text-text-primary hover:bg-surface cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div>
                <p className="text-xs text-muted uppercase tracking-[0.25em] mb-2">
                  {project.is_ai_generated ? 'AI Generated Case' : 'Featured Case Study'}
                </p>
                <h3 className="text-3xl font-display italic text-text-primary">
                  {project.title}
                </h3>
                <p className="text-sm text-muted mt-3 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {project.architecture_highlights.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs uppercase tracking-[0.2em] text-muted">
                    Architecture Highlights
                  </h4>
                  <ul className="space-y-2 text-sm text-text-primary/85">
                    {project.architecture_highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#89AACC]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {project.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-bg border border-stroke text-xs text-text-primary/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-stroke flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#89AACC]/60 bg-bg px-5 py-2.5 text-xs uppercase tracking-wider text-text-primary hover:border-[#89AACC] transition-colors"
                    >
                      <Globe size={13} />
                      <span>Visit Site</span>
                    </a>
                  )}
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 text-xs uppercase tracking-wider text-text-primary hover:border-[#89AACC] transition-colors"
                    >
                      <span>GitHub Repo</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
