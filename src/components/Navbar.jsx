import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X, Grid } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/portfolioData';

export default function Navbar({ showGrid, onToggleGrid }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-[#EDECE6] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4">
          {/* Left: Monogram + Live Availability */}
          <div className="flex items-center gap-4 min-w-0">
            <a
              href="#home"
              data-cursor="INDEX"
              className="font-mono-tech text-xs font-semibold tracking-[0.18em] uppercase px-2.5 py-1 border border-[#171717] hover:bg-[#171717] hover:text-[#EDECE6] transition-colors shrink-0"
            >
              {SITE_CONFIG.monogram}
            </a>
            <div className="hidden xl:flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.1em] uppercase text-[#171717]/80 truncate">
              <span
                className="inline-block w-2 h-2 bg-[#FF5733] shrink-0"
                aria-hidden="true"
              />
              <span>Open for DevOps · Cloud · SRE</span>
            </div>
          </div>

          {/* Center/Right: Architectural Index Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.filter((item) => item.id !== 'home').map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-2.5 py-1.5 font-mono-tech text-[11px] tracking-[0.08em] uppercase transition-colors border-b-2 ${
                    isActive
                      ? 'border-[#253BEE] text-[#253BEE] font-medium'
                      : 'border-transparent text-[#171717]/75 hover:text-[#171717] hover:border-[#171717]/40'
                  }`}
                >
                  <span className="text-[#171717]/40 mr-1">{item.index}</span>
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleGrid}
              data-cursor="GRID"
              title="Toggle Swiss blueprint grid"
              aria-pressed={showGrid}
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 border font-mono-tech text-[11px] tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                showGrid
                  ? 'border-[#253BEE] bg-[#253BEE] text-[#EDECE6]'
                  : 'border-[#171717]/30 text-[#171717]/75 hover:border-[#171717] hover:text-[#171717]'
              }`}
            >
              <Grid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Grid</span>
            </button>

            <a
              href={SITE_CONFIG.resumeUrl}
              download={SITE_CONFIG.resumeFilename}
              data-cursor="PDF"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#171717] text-[#EDECE6] hover:bg-[#253BEE] font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-colors"
            >
              <span>Résumé</span>
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#EDECE6] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Ultramarine Reading Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="h-[2px] bg-[#253BEE] w-full"
        />
      </header>

      {/* Mobile Fullscreen Architectural Index Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#171717] text-[#EDECE6] flex flex-col justify-between p-6 sm:p-10 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#EDECE6]/20 pb-4">
            <span className="font-mono-tech text-xs tracking-[0.18em] uppercase">
              {SITE_CONFIG.monogram} - INDEX
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="w-10 h-10 border border-[#EDECE6]/40 flex items-center justify-center hover:bg-[#FF5733] hover:border-[#FF5733] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-[#EDECE6]/15 my-auto">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="py-4 flex items-baseline justify-between group"
              >
                <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight uppercase group-hover:text-[#FF5733] transition-colors">
                  {item.label}
                </span>
                <span className="font-mono-tech text-xs text-[#EDECE6]/50">
                  {item.index}
                </span>
              </a>
            ))}
          </nav>

          <div className="border-t border-[#EDECE6]/20 pt-4 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-xs">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#FF5733] inline-block" />
              {SITE_CONFIG.availability}
            </span>
            <a
              href={SITE_CONFIG.resumeUrl}
              download={SITE_CONFIG.resumeFilename}
              onClick={() => setMenuOpen(false)}
              className="underline underline-offset-4 hover:text-[#FF5733]"
            >
              Download Résumé
            </a>
          </div>
        </div>
      )}
    </>
  );
}
