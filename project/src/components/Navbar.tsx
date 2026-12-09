import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Send } from 'lucide-react';
import { navLinks } from '../data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-plum-700/95 shadow-lift backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-gradient-to-br from-rani-300 to-marigold-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 7h18M3 12h18M3 17h18" stroke="#2B0A2F" strokeWidth="1.8" />
              <path d="M8 3v18M16 3v18" stroke="#FFF7EC" strokeWidth="1.8" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-wide text-ivory">
              Rambhakt Tex
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-marigold-300">
              Waterjet Weaving
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm font-semibold text-ivory/85 transition-colors hover:text-ivory"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-marigold-300 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            className="flex items-center gap-2 rounded-full bg-rani-300 px-5 py-2.5 text-sm font-bold text-ivory shadow-[0_8px_24px_-8px_rgba(230,25,110,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(230,25,110,0.5)]"
          >
            <Send size={15} />
            Send Enquiry
          </a>
        </div>

        <button
          className="rounded-md p-2 text-ivory lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-plum-700/98 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-6 pt-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 font-display text-lg text-ivory transition-colors hover:bg-ivory/5 hover:text-marigold-300"
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i }}
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-rani-300 px-5 py-3 font-bold text-ivory"
              >
                <Send size={16} />
                Send Enquiry
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
