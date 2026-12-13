import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { GithubIcon } from './BrandIcons';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171614]/70 p-4 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#171614] bg-[#FBF8F3] shadow-2xl"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-[#DED7CB] bg-[#F4EFE6] px-6 py-4">
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-[#4B4843] uppercase">
                <span className="font-semibold text-[#FF5500]">CASE {project.index}</span>
                {project.year && (
                  <>
                    <span>·</span>
                    <span>{project.year}</span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#171614]/20 bg-[#FFFDF9] text-[#171614] transition-colors hover:bg-[#171614] hover:text-[#FBF8F3]"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Preview Visual Banner */}
            <div className="h-60 border-b border-[#DED7CB]">
              <ProjectPreview variant={project.visualVariant} title={project.title} />
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8">
              <h3
                id="modal-project-title"
                className="font-display text-2xl font-bold tracking-tight text-[#171614] sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs tracking-[0.12em] text-[#FF5500] uppercase">
                {project.subtitle}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#171614]">
                {project.summary}
              </p>
              <p className="mt-3 border-l-2 border-[#FF5500] pl-4 text-sm leading-relaxed text-[#4B4843]">
                {project.editorialNote}
              </p>

              <div className="mt-7">
                <h4 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#171614] uppercase">
                  Key Aspects
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#4B4843]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <h4 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#171614] uppercase">
                  Technologies & Concepts
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#DED7CB] bg-[#FFFDF9] px-3 py-1 font-mono text-xs text-[#171614]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#DED7CB] pt-5">
                <span className="font-mono text-[11px] text-[#4B4843]">
                  {project.sourceNote}
                </span>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.repoUrl ?? PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#171614] px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-[#FBF8F3] uppercase transition-colors hover:bg-[#FF5500]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>{project.repoUrl ? 'View Repository' : 'GitHub Profile'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
