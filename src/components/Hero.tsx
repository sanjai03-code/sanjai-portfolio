import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { AvatarIllustration } from './AvatarIllustration';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
        delayChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="editorial-grid-bg relative overflow-hidden border-b border-[#DED7CB]"
    >
      {/* Subtle warm editorial gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#FF5500]/[0.06] blur-3xl"
      />

      {/* Decorative oversized editorial watermark typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-4 hidden font-display text-[140px] leading-none font-bold tracking-tighter text-[#171614]/[0.03] select-none lg:block"
      >
        JOURNAL
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24 lg:px-12 lg:pt-16 lg:pb-28">
        {/* Top Masthead Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#171614]/15 pb-4"
        >
          <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#171614] uppercase">
            {PERSONAL_INFO.name}
          </span>

          {/* Animated availability indicator */}
          <div className="inline-flex items-center gap-2.5 border border-[#171614]/15 bg-[#FFFDF9] px-3 py-1.5">
            <span className="relative flex h-2.5 w-2.5">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5500] opacity-75" />
              )}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF5500]" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.12em] text-[#171614] uppercase">
              {PERSONAL_INFO.availabilityText}
            </span>
          </div>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Copy Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.p
              variants={itemVariants}
              className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.22em] text-[#FF5500] uppercase"
            >
              <span className="inline-block h-[1.5px] w-6 bg-[#FF5500]" />
              {PERSONAL_INFO.heroKicker}
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl leading-[1.03] font-bold tracking-[-0.03em] text-[#171614] sm:text-5xl lg:text-[64px]"
            >
              Turning curiosity into{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#FF5500]">code</span>
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-1.5 left-0 -z-0 h-2.5 bg-[#FF5500]/15"
                />
              </span>
              , and ideas into reality.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 font-mono text-xs tracking-[0.12em] text-[#4B4843] uppercase"
            >
              {PERSONAL_INFO.roleLine}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#4B4843] sm:text-lg"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* Primary Actions & Socials */}
            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex cursor-pointer items-center gap-2.5 bg-[#171614] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.15em] text-[#FBF8F3] uppercase transition-all hover:bg-[#FF5500]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                className="inline-flex items-center gap-2.5 border border-[#171614] bg-[#FFFDF9] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.15em] text-[#171614] uppercase transition-all hover:border-[#FF5500] hover:text-[#FF5500]"
              >
                <ArrowDownToLine className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sanjai V GitHub Profile"
                  className="inline-flex h-12 w-12 items-center justify-center border border-[#171614]/25 bg-[#FFFDF9] text-[#171614] transition-all hover:border-[#171614] hover:bg-[#171614] hover:text-[#FBF8F3]"
                >
                  <GithubIcon className="h-5 w-5" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sanjai V LinkedIn Profile"
                  className="inline-flex h-12 w-12 items-center justify-center border border-[#171614]/25 bg-[#FFFDF9] text-[#171614] transition-all hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
                >
                  <LinkedinIcon className="h-5 w-5" />
                </a>
              </div>
            </motion.div>

            {/* Quick Academic & Edition Metadata Bar */}
            <motion.div
              variants={itemVariants}
              className="mt-12 grid grid-cols-2 gap-4 border-t border-[#DED7CB] pt-6 sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#4B4843] uppercase">
                  Institution
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#171614]">
                  {PERSONAL_INFO.collegeShort} · {PERSONAL_INFO.academicYear}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#4B4843] uppercase">
                  Degree Track
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#171614]">
                  B.E. Computer Science
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#4B4843] uppercase">
                  Academic Standing
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#171614]">
                  CGPA {PERSONAL_INFO.cgpa}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Editorial Illustration Column */}
          <div className="lg:col-span-5">
            <AvatarIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
