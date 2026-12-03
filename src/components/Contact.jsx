import { useState } from 'react';
import { ArrowUpRight, Copy, Check, Download, ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { RevealBlock } from './SwissPrimitives';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [showColophon, setShowColophon] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#253BEE] text-[#EDECE6] pt-16 sm:pt-24 pb-10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#EDECE6]/25 font-mono-tech text-xs tracking-[0.16em] uppercase">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2.5 h-2.5 bg-[#FF5733]" aria-hidden="true" />
            <span>06 / CONTACT</span>
          </div>
          <span>DIRECT CHANNELS - NO PHONE LISTED</span>
        </div>

        <RevealBlock>
          <div className="py-12 sm:py-16 border-b border-[#EDECE6]/25">
            <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(3rem,8.5vw,7.5rem)]">
              LET&apos;S BUILD
              <br />
              SOMETHING<span className="text-[#FF5733]">.</span>
            </h2>
            <p className="mt-6 text-lg sm:text-2xl text-[#EDECE6]/90 max-w-2xl leading-snug">
              Open to DevOps, Cloud Engineering and Site Reliability Engineering opportunities.
            </p>
          </div>
        </RevealBlock>

        {/* Functional Contact Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-x border-b border-[#EDECE6]/30 divide-y md:divide-y-0 md:divide-x divide-[#EDECE6]/30">
          {/* Email */}
          <div className="p-6 flex flex-col justify-between gap-6">
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#EDECE6]/65">
                01 / EMAIL
              </span>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="block mt-2 font-display text-lg sm:text-xl font-semibold break-all hover:underline underline-offset-4"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor="COPY"
              className="inline-flex items-center gap-2 self-start px-3 py-1.5 border border-[#EDECE6]/45 hover:bg-[#171717] hover:border-[#171717] font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#FF5733]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Address'}</span>
            </button>
          </div>

          {/* GitHub */}
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="OPEN"
            className="group p-6 flex flex-col justify-between gap-6 hover:bg-[#171717] transition-colors"
          >
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#EDECE6]/65">
                02 / GITHUB
              </span>
              <p className="mt-2 font-display text-lg sm:text-xl font-semibold">
                @TanyaSingh10
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase">
              <span>Inspect Repositories</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="OPEN"
            className="group p-6 flex flex-col justify-between gap-6 hover:bg-[#171717] transition-colors"
          >
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#EDECE6]/65">
                03 / LINKEDIN
              </span>
              <p className="mt-2 font-display text-lg sm:text-xl font-semibold">
                Tanya Singh
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase">
              <span>Connect</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          {/* Download Résumé */}
          <a
            href={SITE_CONFIG.resumeUrl}
            download={SITE_CONFIG.resumeFilename}
            data-cursor="PDF"
            className="group p-6 flex flex-col justify-between gap-6 bg-[#171717] hover:bg-[#FF5733] transition-colors"
          >
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#EDECE6]/65">
                04 / CURRICULUM VITAE
              </span>
              <p className="mt-2 font-display text-lg sm:text-xl font-semibold">
                Download Résumé
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase">
              <span>PDF Document</span>
              <Download className="w-4 h-4" />
            </span>
          </a>
        </div>

        {/* Colophon Bar */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#EDECE6]/75">
          <div className="flex items-center gap-4">
            <span>© 2026 TANYA SINGH</span>
            <button
              type="button"
              onClick={() => setShowColophon((p) => !p)}
              className="hover:text-[#EDECE6] underline underline-offset-4 cursor-pointer"
            >
              {showColophon ? '[HIDE COLOPHON]' : '[▲ COLOPHON]'}
            </button>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 hover:text-[#EDECE6] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

        {showColophon && (
          <div className="mt-4 p-4 border border-[#EDECE6]/30 bg-[#171717] font-mono-tech text-[11px] leading-relaxed text-[#EDECE6]/80">
            SET IN SPACE GROTESK, INTER TIGHT &amp; IBM PLEX MONO. PALETTE: PAPER #EDECE6 / INK #171717 / ULTRAMARINE #253BEE / VERMILION #FF5733 / MUTED LILAC #B9B2CE. BUILT WITH REACT, VITE, TAILWIND CSS &amp; FRAMER MOTION.
          </div>
        )}
      </div>
    </footer>
  );
}
