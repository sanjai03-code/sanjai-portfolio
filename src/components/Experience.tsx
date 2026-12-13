import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="border-b border-[#DED7CB] bg-[#F4EFE6]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col justify-between gap-4 border-b border-[#171614]/15 pb-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#FF5500] uppercase">
              04 / FIELD EXPERIENCE
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#171614] sm:text-5xl">
              Internships &amp; industry exposure.
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed text-[#4B4843]">
            Verified internship timelines, development stacks, and corporate analytics exposure from my resume.
          </p>
        </motion.div>

        {/* Editorial Timeline */}
        <div className="relative space-y-8 pl-6 sm:pl-10">
          {/* Continuous Vertical Editorial Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[1.5px] bg-[#171614]/20 sm:left-3.5"
          />

          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : idx * 0.08 }}
              className="relative border border-[#171614]/20 bg-[#FFFDF9] p-6 transition-colors hover:border-[#171614] sm:p-8"
            >
              {/* Timeline Anchor Node */}
              <span
                aria-hidden="true"
                className={`absolute top-8 -left-[22px] flex h-4 w-4 items-center justify-center border border-[#171614] sm:-left-[34px] ${
                  idx === 0 ? 'bg-[#FF5500]' : 'bg-[#FBF8F3]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 ${
                    idx === 0 ? 'bg-[#FBF8F3]' : 'bg-[#171614]'
                  }`}
                />
              </span>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left Metadata Column */}
                <div className="border-b border-[#DED7CB] pb-5 lg:col-span-4 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[#FF5500] uppercase">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{item.period}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#171614] sm:text-2xl">
                    {item.organization}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#171614]/85">
                    {item.role}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-2 border border-[#DED7CB] bg-[#F4EFE6] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#4B4843] uppercase">
                    <Briefcase className="h-3 w-3 text-[#171614]" />
                    <span>{item.type}</span>
                  </div>
                </div>

                {/* Right Description & Takeaways Column */}
                <div className="lg:col-span-8 lg:pl-2">
                  <p className="text-base leading-relaxed text-[#171614]">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#4B4843]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[#DED7CB] pt-4">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#DED7CB] bg-[#FBF8F3] px-2.5 py-1 font-mono text-[11px] text-[#171614]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

