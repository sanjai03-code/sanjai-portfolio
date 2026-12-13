import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function LoadingCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      setDismissed(true);
    }, 820);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  const visible = !prefersReducedMotion && !dismissed;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-curtain"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#171614] px-6 py-8 text-[#FBF8F3] md:px-12"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.2em] text-[#DED7CB]/70 uppercase">
            <span>{PERSONAL_INFO.name}</span>
            <span>PORTFOLIO</span>
          </div>

          <div className="my-auto flex flex-col items-start gap-3">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-mono text-xs tracking-[0.24em] text-[#FF5500] uppercase"
            >
              {PERSONAL_INFO.name}
            </motion.span>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="font-display text-5xl font-bold tracking-tight sm:text-7xl"
            >
              SV<span className="text-[#FF5500]">.</span>
            </motion.div>
          </div>

          <div className="flex items-center justify-between border-t border-[#FBF8F3]/15 pt-4 font-mono text-[11px] tracking-[0.16em] text-[#DED7CB]/60 uppercase">
            <span>{PERSONAL_INFO.name}</span>
            <span>LOADING EDITION</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
