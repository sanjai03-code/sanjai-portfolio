import { useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const EDITION_YEAR = 2026;

export function Footer() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-[#DED7CB] bg-[#F4EFE6] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-9 items-center justify-center bg-[#171614] font-display text-xs font-bold text-[#FBF8F3]">
            {PERSONAL_INFO.monogram}
          </span>
          <p className="font-mono text-xs text-[#4B4843]">
            © {EDITION_YEAR} {PERSONAL_INFO.name}.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[#4B4843] uppercase md:inline">
            {PERSONAL_INFO.collegeShort} · B.E. CSE
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium tracking-[0.14em] text-[#171614] uppercase transition-colors hover:text-[#FF5500]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
