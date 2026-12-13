import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { useState } from 'react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { ProjectPreview } from './ProjectPreview';

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Web, Mobile & Apps' },
  { id: 'systems', label: 'AI, Vision, IoT & Desktop' },
];

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="border-b border-[#DED7CB] bg-[#FBF8F3] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[#171614]/15 pb-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#FF5500] uppercase">
              03 / SELECTED WORKS
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#171614] sm:text-5xl">
              Practical builds & prototypes.
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`cursor-pointer border px-4 py-2 font-mono text-xs tracking-[0.12em] uppercase transition-all ${
                    active
                      ? 'border-[#171614] bg-[#171614] text-[#FBF8F3]'
                      : 'border-[#DED7CB] bg-[#FFFDF9] text-[#4B4843] hover:border-[#171614]/50 hover:text-[#171614]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Editorial Showcase Grid */}
        <div className="space-y-8">
          {visibleProjects.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5 }}
                className="group grid grid-cols-1 overflow-hidden border border-[#171614]/20 bg-[#FFFDF9] transition-all duration-300 hover:border-[#171614] lg:grid-cols-12"
              >
                {/* Preview Visual Column */}
                <div
                  className={`relative min-h-[250px] border-b border-[#DED7CB] lg:col-span-6 lg:min-h-[320px] lg:border-b-0 ${
                    isReversed
                      ? 'lg:order-2 lg:border-l lg:border-[#DED7CB]'
                      : 'lg:order-1 lg:border-r lg:border-[#DED7CB]'
                  }`}
                >
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                    <ProjectPreview variant={project.visualVariant} title={project.title} />
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#FF5500]">
                        PROJECT {project.index}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-[11px] text-[#4B4843]">
                        {project.year && (
                          <span className="border border-[#DED7CB] bg-[#F4EFE6] px-2 py-0.5 text-[#171614]">
                            {project.year}
                          </span>
                        )}
                        <span className="uppercase">
                          {project.category === 'fullstack' ? 'Application' : 'Systems / Vision / IoT'}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#171614] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs tracking-[0.08em] text-[#4B4843]">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#4B4843] sm:text-base">
                      {project.summary}
                    </p>

                    {/* Technologies */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#DED7CB] bg-[#FBF8F3] px-2.5 py-1 font-mono text-[11px] text-[#171614]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#DED7CB] pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center gap-2 bg-[#171614] px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-[#FBF8F3] uppercase transition-colors hover:bg-[#FF5500]"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Inspect Case Note</span>
                    </button>

                    <a
                      href={project.repoUrl ?? PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.12em] text-[#171614] uppercase transition-colors hover:text-[#FF5500]"
                    >
                      <FolderGit2 className="h-4 w-4" />
                      <span>{project.repoUrl ? 'Repository' : 'GitHub Profile'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Note Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

