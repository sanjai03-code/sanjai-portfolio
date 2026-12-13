import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#DED7CB] bg-[#FBF8F3]/92 backdrop-blur-md'
          : 'border-b border-[#DED7CB]/60 bg-[#FBF8F3]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
        {/* Compact Logo / Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Sanjai V — Home"
        >
          <span className="flex h-9 w-11 items-center justify-center border border-[#171614] bg-[#171614] font-display text-lg font-bold tracking-tight text-[#FBF8F3] transition-colors group-hover:bg-[#FF5500] group-hover:border-[#FF5500]">
            {PERSONAL_INFO.monogram}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-[#171614] sm:inline">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative px-3.5 py-2 font-mono text-xs tracking-[0.12em] uppercase transition-colors ${
                  isActive
                    ? 'font-semibold text-[#171614]'
                    : 'text-[#4B4843] hover:text-[#171614]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 380, damping: 30 }
                    }
                    className="absolute right-3.5 bottom-1 left-3.5 h-[2px] bg-[#FF5500]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.resumeUrl}
            download={PERSONAL_INFO.resumeFilename}
            className="hidden items-center gap-2 border border-[#171614] bg-transparent px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[#171614] uppercase transition-all hover:bg-[#171614] hover:text-[#FBF8F3] sm:inline-flex"
          >
            <span>Resume</span>
            <ArrowDownToLine className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#171614]/25 text-[#171614] transition-colors hover:border-[#171614] md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#DED7CB] bg-[#FBF8F3] md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col px-5 py-4">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between border-b border-[#DED7CB]/70 py-3 font-mono text-xs tracking-[0.16em] uppercase ${
                      isActive ? 'font-semibold text-[#FF5500]' : 'text-[#171614]'
                    }`}
                  >
                    <span>
                      <span className="mr-3 text-[#4B4843]">0{idx + 1}</span>
                      {item.label}
                    </span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" />}
                  </a>
                );
              })}
              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                className="mt-4 inline-flex items-center justify-center gap-2 bg-[#171614] px-4 py-3 font-mono text-xs tracking-[0.16em] text-[#FBF8F3] uppercase"
              >
                <ArrowDownToLine className="h-4 w-4" />
                Download Resume (PDF)
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

