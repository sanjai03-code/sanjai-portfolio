import { motion, useReducedMotion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Layout,
  Server,
} from 'lucide-react';
import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = [
  Code2,
  Layout,
  Server,
  Database,
  Layers,
  Cpu,
] as const;

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategoryId, setActiveCategoryId] = useState<string>(SKILL_CATEGORIES[0].id);

  const selectedCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="border-b border-[#DED7CB] bg-[#F4EFE6]/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-[#171614]/15 pb-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#FF5500] uppercase">
              02 / TECHNICAL INDEX
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#171614] sm:text-5xl">
              Engineering toolkit.
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed text-[#4B4843]">
            Organized directly from academic coursework, internship stacks, and hands-on system builds—without arbitrary skill percentages.
          </p>
        </motion.div>

        {/* Interactive Focus Strip (Desktop & Mobile) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-[#171614]/15 bg-[#FFFDF9] px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FF5500] uppercase">
              Focus Index {selectedCategory.index}
            </span>
            <span className="text-[#DED7CB]">|</span>
            <span className="font-display text-sm font-semibold text-[#171614]">
              {selectedCategory.name}
            </span>
          </div>
          <p className="text-xs text-[#4B4843]">{selectedCategory.subtitle}</p>
        </div>

        {/* 6-Category Editorial Architectural Grid */}
        <div className="grid grid-cols-1 gap-px border border-[#171614]/20 bg-[#171614]/20 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length];
            const isSelected = category.id === activeCategoryId;

            return (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.05 }}
                onMouseEnter={() => setActiveCategoryId(category.id)}
                onClick={() => setActiveCategoryId(category.id)}
                className={`group flex cursor-pointer flex-col justify-between p-6 transition-colors duration-200 sm:p-7 ${
                  isSelected ? 'bg-[#FFFDF9]' : 'bg-[#FBF8F3] hover:bg-[#FFFDF9]'
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold tracking-[0.18em] ${
                        isSelected ? 'text-[#FF5500]' : 'text-[#4B4843]'
                      }`}
                    >
                      {category.index}
                    </span>
                    <div
                      className={`flex h-9 w-9 items-center justify-center border transition-colors ${
                        isSelected
                          ? 'border-[#FF5500] bg-[#FF5500] text-[#FBF8F3]'
                          : 'border-[#171614]/20 bg-[#F4EFE6] text-[#171614]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-[#171614]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B4843]">
                    {category.subtitle}
                  </p>
                </div>

                {/* Skill Tags */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#DED7CB] pt-5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        isSelected
                          ? 'border-[#171614]/30 bg-[#F4EFE6] text-[#171614]'
                          : 'border-[#DED7CB] bg-[#FFFDF9] text-[#171614]/85'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

