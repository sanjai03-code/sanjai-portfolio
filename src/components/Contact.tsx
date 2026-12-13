import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from 'lucide-react';
import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section id="contact" className="bg-[#FBF8F3] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="border border-[#171614] bg-[#171614] p-7 text-[#FBF8F3] sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            {/* Left Heading & Call to Action */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#FF5500] uppercase">
                05 / CORRESPONDENCE
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.05] font-bold tracking-tight text-[#FBF8F3] sm:text-5xl lg:text-6xl">
                Let&apos;s create something meaningful.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#DED7CB]">
                Open to software development internships, collaborative engineering projects, and opportunities in full-stack development, data analytics, and emerging tech.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2.5 bg-[#FF5500] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.15em] text-[#FBF8F3] uppercase transition-colors hover:bg-[#E04800]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 border border-[#FBF8F3]/25 bg-transparent px-5 py-3.5 font-mono text-xs tracking-[0.14em] text-[#FBF8F3] uppercase transition-colors hover:border-[#FBF8F3]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#FF5500]" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFilename}
                  className="inline-flex items-center gap-2 border border-[#FBF8F3]/25 px-5 py-3.5 font-mono text-xs tracking-[0.14em] text-[#DED7CB] uppercase transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>

            {/* Right Direct Channels Ledger */}
            <div className="space-y-3 lg:col-span-5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex items-center justify-between border border-[#FBF8F3]/15 bg-[#21201D] p-4 transition-colors hover:border-[#FF5500]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#FBF8F3]/15 bg-[#171614] text-[#FF5500]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#DED7CB]/65 uppercase">
                      Email
                    </p>
                    <p className="font-display text-sm font-medium text-[#FBF8F3]">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#DED7CB]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5500]" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[#FBF8F3]/15 bg-[#21201D] p-4 transition-colors hover:border-[#FF5500]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#FBF8F3]/15 bg-[#171614] text-[#FBF8F3]">
                    <GithubIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#DED7CB]/65 uppercase">
                      GitHub
                    </p>
                    <p className="font-display text-sm font-medium text-[#FBF8F3]">
                      github.com/sanjai03-code
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#DED7CB]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5500]" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[#FBF8F3]/15 bg-[#21201D] p-4 transition-colors hover:border-[#FF5500]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#FBF8F3]/15 bg-[#171614] text-[#FBF8F3]">
                    <LinkedinIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#DED7CB]/65 uppercase">
                      LinkedIn
                    </p>
                    <p className="font-display text-sm font-medium text-[#FBF8F3]">
                      linkedin.com/in/sanjaivbs
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#DED7CB]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5500]" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
