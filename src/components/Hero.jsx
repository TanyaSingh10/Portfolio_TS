import { useState, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { HERO_TICKER_ITEMS, SITE_CONFIG } from '../data/portfolioData';
import { Crosshair } from './SwissPrimitives';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });
  const [showArtNote, setShowArtNote] = useState(false);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setCursorOffset({ x: nx * 14, y: ny * 14 });
  };

  const resetOffset = () => setCursorOffset({ x: 0, y: 0 });

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetOffset}
      className="relative pt-14 border-b border-[#171717] overflow-hidden"
    >
      {/* Top Swiss Specimen Metadata Strip */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 border-b border-[#171717]/20">
        <div className="py-3 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-2.5 h-2.5 bg-[#FF5733]" aria-hidden="true" />
            <span className="font-medium text-[#171717]">
              {SITE_CONFIG.availability}
            </span>
          </div>
          <div className="flex items-center gap-6 text-[#171717]/60">
            <span>PORTFOLIO ARCHIVE // 2026</span>
            <span className="hidden sm:inline">B.TECH CSE</span>
          </div>
        </div>
      </div>

      {/* Main Asymmetric Editorial Composition */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 relative">
        {/* Background Oversized Architectural Watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none hidden xl:block absolute left-4 bottom-8 font-display font-bold text-[15rem] leading-none tracking-[-0.06em] text-[#171717]/[0.035]"
        >
          00
        </span>

        <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-[#171717]/15 relative z-10">
          {/* Left 7 Columns: Oversized Typography & Functional Links */}
          <div className="lg:col-span-7 py-10 sm:py-14 lg:py-16 pr-0 lg:pr-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#171717]/20 relative">
            <Crosshair className="hidden lg:block absolute top-3 right-3" />
            <Crosshair className="hidden lg:block absolute bottom-3 right-3" />

            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.2em] uppercase text-[#253BEE] font-medium mb-5"
              >
                <span className="inline-block w-6 h-[1px] bg-[#253BEE]" aria-hidden="true" />
                <span>00 / PROFILE &amp; TARGET DISCIPLINES</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-bold uppercase tracking-[-0.048em] leading-[0.84] text-[#171717] text-[clamp(3.6rem,9.2vw,8.1rem)]"
              >
                TANYA
                <br />
                SINGH<span className="text-[#FF5733]">.</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="mt-7 sm:mt-9 flex flex-wrap items-stretch gap-0"
              >
                <div className="bg-[#253BEE] text-[#EDECE6] px-4 py-2.5 inline-flex items-center">
                  <span className="font-display text-base sm:text-xl md:text-2xl font-semibold tracking-[0.04em] uppercase">
                    {SITE_CONFIG.title}
                  </span>
                </div>
                <div className="border border-l-0 border-[#171717] px-3.5 py-2.5 hidden sm:inline-flex items-center font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#171717]/75">
                  SRE &amp; SYSTEMS
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 }}
                className="mt-6 text-lg sm:text-2xl font-normal tracking-[-0.015em] text-[#171717]/85 max-w-xl leading-snug"
              >
                {SITE_CONFIG.supportingLine}
              </motion.p>
            </div>

            {/* Functional Action Matrix */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-10 lg:mt-14 pt-6 border-t border-[#171717]/20"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#171717]">
                <a
                  href="#selected-work"
                  data-cursor="EXPLORE"
                  className="group flex items-center justify-between px-5 py-4 bg-[#171717] text-[#EDECE6] hover:bg-[#253BEE] transition-colors border-b sm:border-r border-[#171717]"
                >
                  <span className="font-mono-tech text-xs tracking-[0.14em] uppercase font-medium">
                    Selected Work
                  </span>
                  <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href={SITE_CONFIG.resumeUrl}
                  download={SITE_CONFIG.resumeFilename}
                  data-cursor="PDF"
                  className="group flex items-center justify-between px-5 py-4 bg-[#EDECE6] text-[#171717] hover:bg-[#FF5733] hover:text-[#EDECE6] transition-colors border-b border-[#171717]"
                >
                  <span className="font-mono-tech text-xs tracking-[0.14em] uppercase font-medium">
                    Download Résumé
                  </span>
                  <Download className="w-4 h-4" />
                </a>

                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="group flex items-center justify-between px-5 py-4 bg-[#EDECE6] text-[#171717] hover:bg-[#171717] hover:text-[#EDECE6] transition-colors border-b sm:border-b-0 sm:border-r border-[#171717]"
                >
                  <span className="font-mono-tech text-xs tracking-[0.14em] uppercase font-medium">
                    GitHub
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="group flex items-center justify-between px-5 py-4 bg-[#EDECE6] text-[#171717] hover:bg-[#171717] hover:text-[#EDECE6] transition-colors"
                >
                  <span className="font-mono-tech text-xs tracking-[0.14em] uppercase font-medium">
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right 5 Columns: Surreal Editorial Collage Composition */}
          <div className="lg:col-span-5 py-10 sm:py-12 lg:py-14 lg:pl-10 flex flex-col justify-between relative">
            <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#171717]/60 mb-3">
              <span>FIG. 00 - IMPOSSIBLE THRESHOLDS</span>
              <button
                type="button"
                onClick={() => setShowArtNote((prev) => !prev)}
                data-cursor="NOTE"
                className="underline underline-offset-4 hover:text-[#253BEE] cursor-pointer"
              >
                {showArtNote ? '[HIDE NOTE]' : '[ART NOTE]'}
              </button>
            </div>

            <div className="flex items-stretch gap-3">
              <div className="relative border border-[#171717] bg-[#EDECE6] p-2 sm:p-3 flex-1">
                {/* Scroll + cursor-responsive architectural frame */}
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: imageParallaxY }}
                  className="relative overflow-hidden aspect-[4/5] bg-[#EDECE6]"
                >
                  <div
                    className="w-full h-full"
                    style={{
                      transform: `translate3d(${cursorOffset.x * 0.35}px, ${cursorOffset.y * 0.35}px, 0) scale(1.03)`,
                      transition: 'transform 180ms ease-out',
                    }}
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}media/hero-collage.jpg`}
                      alt="Surrealist architectural collage showing an impossible limestone staircase ascending into an open sky beside a solitary doorway"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Minimal Swiss registration lines overlaid cleanly on image edge */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                    viewBox="0 0 400 500"
                    fill="none"
                  >
                    <line
                      x1="20"
                      y1="0"
                      x2="20"
                      y2="500"
                      stroke="#171717"
                      strokeOpacity="0.18"
                      strokeDasharray="3 4"
                    />
                    <line
                      x1="0"
                      y1="440"
                      x2="400"
                      y2="440"
                      stroke="#171717"
                      strokeOpacity="0.18"
                    />
                    <rect
                      x="14"
                      y="434"
                      width="12"
                      height="12"
                      fill="#FF5733"
                      style={{
                        transform: `translate(${cursorOffset.x * 0.6}px, ${cursorOffset.y * 0.6}px)`,
                        transition: 'transform 160ms ease-out',
                      }}
                    />
                  </svg>

                  {showArtNote && (
                    <div className="absolute inset-x-3 bottom-3 bg-[#171717] text-[#EDECE6] p-4 border border-[#EDECE6]/20">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#B9B2CE] mb-1">
                        STUDIO NOTE // SURREAL ARCHITECTURE
                      </p>
                      <p className="text-xs leading-relaxed text-[#EDECE6]/90">
                        Staircases without roofs and doorways onto open sky reflect how systems
                        thinking meets creative curiosity: structured form holding room for possibility.
                      </p>
                    </div>
                  )}
                </motion.div>

                <div className="mt-2.5 pt-2.5 border-t border-[#171717]/15 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#171717]/65">
                  <span>ARCHIVE PLATE 00</span>
                  <span>PAPER #EDECE6 / INK #171717</span>
                </div>
              </div>

              {/* Architectural Elevation Scale Ruler */}
              <div
                aria-hidden="true"
                className="hidden sm:flex flex-col justify-between items-center py-2 px-1 border border-[#171717]/25 font-mono-tech text-[9px] tracking-widest text-[#171717]/50 select-none"
              >
                <span>EL.∞</span>
                <div className="w-[1px] flex-1 my-2 bg-[#171717]/20" />
                <span>+24</span>
                <div className="w-[1px] flex-1 my-2 bg-[#171717]/20" />
                <span>0.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Swiss Architectural Specimen Ticker */}
      <div className="border-t border-[#171717] bg-[#171717] text-[#EDECE6] py-3 overflow-hidden marquee-wrapper">
        <div className="animate-swiss-marquee flex items-center gap-8 font-mono-tech text-[11px] tracking-[0.18em] uppercase whitespace-nowrap">
          {[...HERO_TICKER_ITEMS, ...HERO_TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="inline-block w-1.5 h-1.5 bg-[#FF5733]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
