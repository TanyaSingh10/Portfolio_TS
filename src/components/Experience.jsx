import { EXPERIENCE } from '../data/portfolioData';
import { SectionHeader, RevealBlock } from './SwissPrimitives';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-[#171717] text-[#EDECE6] border-b border-[#171717]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          index="02"
          kicker="EXPERIENCE"
          title="Editorial Timeline"
          subtitle="Industry & Cloud Operations"
          dark
          accentColor="#FF5733"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sticky Editorial Summary */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#B9B2CE]">
              PRACTICE LOG // 2024 – 2026
            </p>
            <p className="text-base sm:text-lg text-[#EDECE6]/80 leading-relaxed max-w-sm">
              Hands-on exposure across cloud fundamentals, system troubleshooting, enterprise
              fintech software support, SQL diagnostics, and engineering workflows.
            </p>
          </div>

          {/* Right Timeline Entries */}
          <div className="lg:col-span-8 divide-y divide-[#EDECE6]/20 border-t border-b border-[#EDECE6]/20">
            {EXPERIENCE.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.08}>
                <article className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                  {/* Period & Marker */}
                  <div className="sm:col-span-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-block w-2.5 h-2.5 bg-[#FF5733] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono-tech text-xs tracking-[0.12em] uppercase text-[#EDECE6]">
                        {item.period}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#EDECE6]/50 pl-5">
                      {item.type}
                    </span>
                  </div>

                  {/* Role, Organization & Responsibilities */}
                  <div className="sm:col-span-8 space-y-3">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight">
                        {item.role}
                      </h3>
                      <p className="font-mono-tech text-xs tracking-[0.14em] uppercase text-[#B9B2CE] mt-1.5">
                        {item.organization}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-2">
                      {item.highlights.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-3 text-sm sm:text-base text-[#EDECE6]/80 leading-relaxed"
                        >
                          <span className="font-mono-tech text-xs text-[#FF5733] mt-1 shrink-0">
                            -
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
