import { motion, useReducedMotion } from 'framer-motion';

/**
 * Editorial portrait frame displaying Sanjai V's uploaded photograph
 * styled to blend seamlessly with the warm ivory & charcoal layout.
 */
export function AvatarIllustration() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[390px] select-none">
      {/* Decorative offset editorial backing plate */}
      <div
        aria-hidden="true"
        className="absolute -right-3 -bottom-3 h-full w-full border border-[#171614]/20 bg-[#F4EFE6]"
      />

      {/* Main editorial portrait frame */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        className="group relative overflow-hidden border border-[#171614] bg-[#FFFDF9]"
      >
        {/* Top editorial plate header */}
        <div className="flex items-center justify-between border-b border-[#171614]/15 bg-[#F4EFE6] px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-[#4B4843] uppercase">
          <span>FIG. 01 — PORTRAIT</span>
          <span className="flex items-center gap-1.5 text-[#171614]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF5500]" />
            KPRIET · CSE
          </span>
        </div>

        {/* Uploaded Portrait Image */}
        <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-[#EFE7DA]">
          <img
            src="/sanjai-portrait.jpg"
            alt="Sanjai V — B.E. Computer Science and Engineering Student"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />

          {/* Subtle warm ivory & charcoal editorial vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171614]/20 via-transparent to-transparent"
          />

          {/* Subtle editorial corner tag */}
          <span
            aria-hidden="true"
            className="absolute right-3 bottom-3 inline-flex items-center gap-1 bg-[#171614] px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#FBF8F3]"
          >
            VOL. 01
          </span>
        </div>

        {/* Bottom Caption Plate */}
        <div className="flex items-center justify-between border-t border-[#171614]/15 bg-[#FFFDF9] px-4 py-3">
          <div>
            <p className="font-display text-sm font-semibold tracking-tight text-[#171614]">
              Sanjai V
            </p>
            <p className="font-mono text-[11px] text-[#4B4843]">
              B.E. CSE · 3rd Year · CGPA 7.5
            </p>
          </div>
          <span className="border border-[#FF5500]/40 bg-[#FF5500]/10 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[#CC4400] uppercase">
            KPRIET
          </span>
        </div>
      </motion.div>
    </div>
  );
}
