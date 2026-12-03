import { EDUCATION, CERTIFICATIONS, COURSES } from '../data/portfolioData';
import { RevealBlock } from './SwissPrimitives';

export default function EducationAndCredentials() {
  return (
    <section
      aria-label="Education, Certifications, and Courses"
      className="py-16 sm:py-24 border-b border-[#171717] bg-[#EDECE6]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Education Strip */}
        <RevealBlock>
          <div className="border border-[#171717] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5 font-mono-tech text-xs tracking-[0.16em] uppercase text-[#253BEE] mb-2">
                <span className="inline-block w-2.5 h-2.5 bg-[#253BEE]" aria-hidden="true" />
                <span>EDUCATION</span>
              </div>
              <p className="font-mono-tech text-xs tracking-[0.14em] uppercase text-[#171717]/65">
                {EDUCATION.period}
              </p>
            </div>

            <div className="lg:col-span-8">
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-snug">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1.5 font-mono-tech text-xs sm:text-sm tracking-[0.12em] uppercase text-[#171717]/75">
                {EDUCATION.institution}
              </p>
            </div>
          </div>
        </RevealBlock>

        {/* Certifications & Courses - Strictly Separated Ledgers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Certifications Ledger */}
          <RevealBlock delay={0.05}>
            <div className="border border-[#171717] h-full flex flex-col">
              <div className="px-6 py-4 bg-[#171717] text-[#EDECE6] flex items-center justify-between">
                <span className="font-mono-tech text-xs tracking-[0.16em] uppercase font-medium">
                  CERTIFICATIONS
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#FF5733]">
                  VERIFIED CREDENTIALS
                </span>
              </div>

              <div className="divide-y divide-[#171717]/20 flex-1">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-5 sm:p-6 flex items-start justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-display text-lg font-semibold leading-snug">
                        {cert.title}
                      </h4>
                      <p className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#171717]/60 mt-1">
                        Issuer: {cert.issuer}
                      </p>
                    </div>
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1 border border-[#171717]/30 shrink-0">
                      {cert.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>

          {/* Courses Ledger */}
          <RevealBlock delay={0.1}>
            <div className="border border-[#171717] h-full flex flex-col">
              <div className="px-6 py-4 border-b border-[#171717] flex items-center justify-between">
                <span className="font-mono-tech text-xs tracking-[0.16em] uppercase font-medium">
                  COURSES
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#253BEE]">
                  SPECIALIZED TRAINING
                </span>
              </div>

              <div className="divide-y divide-[#171717]/20 flex-1">
                {COURSES.map((course) => (
                  <div
                    key={course.title}
                    className="p-5 sm:p-6 flex items-start justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-display text-lg font-semibold leading-snug">
                        {course.title}
                      </h4>
                      <p className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#171717]/60 mt-1">
                        {course.provider}
                      </p>
                    </div>
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1 border border-[#171717]/30 shrink-0">
                      {course.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
