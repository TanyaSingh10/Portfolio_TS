import { ABOUT_CONTENT } from '../data/portfolioData';
import { SectionHeader, RevealBlock, Crosshair } from './SwissPrimitives';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 border-b border-[#171717] bg-[#EDECE6]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          index="04"
          kicker="ABOUT"
          title="Systems & Curiosity"
          subtitle="Engineer · Visual Maker"
          accentColor="#FF5733"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Columns: Editorial Portrait + Quiet Architectural Inset */}
          <div className="lg:col-span-5 space-y-6">
            <RevealBlock>
              <figure className="border border-[#171717] p-3 bg-[#EDECE6] relative">
                <Crosshair className="absolute top-1.5 left-1.5" />
                <Crosshair className="absolute top-1.5 right-1.5" />
                <div className="aspect-[3/4] overflow-hidden bg-[#171717]/5">
                  <img
                    src={ABOUT_CONTENT.portrait}
                    alt="Portrait of Tanya Singh"
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 pt-2.5 border-t border-[#171717]/20 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#171717]/70">
                  <span>{ABOUT_CONTENT.portraitCaption}</span>
                  <span>FIG. 04</span>
                </figcaption>
              </figure>
            </RevealBlock>
          </div>

          {/* Right 7 Columns: Authentic Editorial Essay */}
          <div className="lg:col-span-7 flex flex-col justify-between lg:pl-4">
            <RevealBlock delay={0.08}>
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] leading-[1.16] text-[#171717] border-b border-[#171717]/20 pb-8 mb-8">
                {ABOUT_CONTENT.paragraphs[0]}
              </p>

              <div className="space-y-6 text-base sm:text-lg text-[#171717]/85 leading-relaxed max-w-2xl">
                {ABOUT_CONTENT.paragraphs.slice(1).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Minimal Editorial Key-Value Margin */}
              <div className="mt-10 pt-6 border-t border-[#171717] grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono-tech text-xs">
                <div>
                  <span className="block text-[#171717]/50 uppercase tracking-[0.14em] mb-1">
                    FOCUS
                  </span>
                  <span className="text-[#171717] font-medium">
                    DevOps, Cloud &amp; SRE
                  </span>
                </div>
                <div>
                  <span className="block text-[#171717]/50 uppercase tracking-[0.14em] mb-1">
                    CREATIVE PRACTICE
                  </span>
                  <span className="text-[#171717] font-medium">
                    Drawing, Oil Pastels, Crafts
                  </span>
                </div>
                <div>
                  <span className="block text-[#171717]/50 uppercase tracking-[0.14em] mb-1">
                    MOVEMENT
                  </span>
                  <span className="text-[#171717] font-medium">
                    Swimming &amp; Badminton
                  </span>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
