import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT, EDUCATION_ITEMS } from '../data/portfolioData';

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-[#DED7CB] bg-[#FBF8F3] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-[#171614]/15 pb-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#FF5500] uppercase">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#171614] sm:text-5xl">
              {ABOUT_CONTENT.heading}
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-[#4B4843]">
            Background, academic foundations, and the engineering curiosity driving each build.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Spread */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <p className="font-display text-xl leading-snug font-medium text-[#171614] sm:text-2xl">
              {ABOUT_CONTENT.leadParagraph}
            </p>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#4B4843]">
              {ABOUT_CONTENT.bodyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Editorial Focus Pillars Grid */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_CONTENT.focusPillars.map((pillar, index) => (
                <div
                  key={pillar.label}
                  className="border border-[#DED7CB] bg-[#FFFDF9] p-5 transition-colors hover:border-[#171614]/40"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#FF5500]">
                      0{index + 1}
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-[#4B4843]" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#171614]">
                    {pillar.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B4843]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Education Ledger Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="border border-[#171614] bg-[#F4EFE6] p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-[#171614]/15 pb-4">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-[#FF5500]" />
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#171614] uppercase">
                    Education Ledger
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#4B4843]">ACADEMIC RECORD</span>
              </div>

              <div className="space-y-6">
                {EDUCATION_ITEMS.map((edu, index) => (
                  <article
                    key={edu.id}
                    className={`relative border-l-2 pl-5 ${
                      index === 0 ? 'border-[#FF5500]' : 'border-[#171614]/25'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#FF5500] uppercase">
                        {edu.timeline}
                      </span>
                      <span className="font-mono text-[11px] text-[#4B4843]">
                        {edu.shortName}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-[#171614]">
                      {edu.institution}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#171614]/85">
                      {edu.degree}
                    </p>

                    {edu.metrics && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {edu.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="border border-[#171614]/20 bg-[#FFFDF9] px-2.5 py-1 font-mono text-[11px] font-medium text-[#171614]"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-[#4B4843]">
                      {edu.details}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-3 border-t border-[#171614]/15 pt-5">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#4B4843]" />
                <p className="font-mono text-[11px] leading-relaxed text-[#4B4843]">
                  Academic timeline & credentials reflect verified details from Sanjai V&apos;s
                  resume and current 3rd-year enrollment.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

