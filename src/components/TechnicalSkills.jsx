import { useState } from 'react';
import { TECHNICAL_SKILLS, SKILL_CONTEXT } from '../data/portfolioData';
import { SectionHeader, RevealBlock } from './SwissPrimitives';

export default function TechnicalSkills() {
  const [selectedCode, setSelectedCode] = useState('ALL');
  const [activeSkill, setActiveSkill] = useState('Ansible');

  const visibleGroups =
    selectedCode === 'ALL'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((g) => g.code === selectedCode);

  const activeContext = SKILL_CONTEXT[activeSkill];

  return (
    <section id="skills" className="py-16 sm:py-24 border-b border-[#171717]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          index="03"
          kicker="TECHNICAL SKILLS"
          title="Infrastructure Index"
          subtitle="Select any node to inspect stack role"
          accentColor="#253BEE"
        />

        {/* Interactive Stack Layer Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#171717]/20">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter technical skill layers">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCode === 'ALL'}
              onClick={() => setSelectedCode('ALL')}
              className={`px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase border transition-colors cursor-pointer ${
                selectedCode === 'ALL'
                  ? 'border-[#171717] bg-[#171717] text-[#EDECE6]'
                  : 'border-[#171717]/30 hover:border-[#171717]'
              }`}
            >
              All Layers (05)
            </button>
            {TECHNICAL_SKILLS.map((group) => (
              <button
                key={group.code}
                type="button"
                role="tab"
                aria-selected={selectedCode === group.code}
                onClick={() => setSelectedCode(group.code)}
                className={`px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase border transition-colors cursor-pointer ${
                  selectedCode === group.code
                    ? 'border-[#253BEE] bg-[#253BEE] text-[#EDECE6]'
                    : 'border-[#171717]/30 hover:border-[#171717]'
                }`}
              >
                {group.code} {group.category}
              </button>
            ))}
          </div>

          <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#171717]/55">
            INTERACTIVE TOPOLOGY // NO SKILL BARS
          </span>
        </div>

        {/* Live Node Inspector Drawer */}
        {activeContext && (
          <div className="mb-8 border border-[#171717] bg-[#171717] text-[#EDECE6] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#EDECE6]/20 pb-3 lg:pb-0 lg:pr-6">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#FF5733] mb-1">
                <span className="inline-block w-2 h-2 bg-[#FF5733]" aria-hidden="true" />
                <span>ACTIVE NODE</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {activeSkill}
              </h3>
              <p className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#B9B2CE] mt-1">
                {activeContext.layer}
              </p>
            </div>

            <div className="lg:col-span-5 lg:px-2">
              <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EDECE6]/55 mb-1">
                SYSTEM RESPONSIBILITY
              </span>
              <p className="text-sm sm:text-base text-[#EDECE6]/90 leading-relaxed">
                {activeContext.role}
              </p>
            </div>

            <div className="lg:col-span-3 lg:border-l border-[#EDECE6]/20 lg:pl-6">
              <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EDECE6]/55 mb-1">
                APPLIED IN
              </span>
              <p className="font-mono-tech text-xs text-[#EDECE6]/90 leading-snug">
                {activeContext.appliedIn}
              </p>
            </div>
          </div>
        )}

        {/* Technical Matrix */}
        <div className="border-t border-b border-[#171717] divide-y divide-[#171717]">
          {visibleGroups.map((group) => {
            const isPrimary = group.priority === 'PRIMARY';
            return (
              <RevealBlock key={group.code}>
                <div className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Index & Category */}
                  <div className="lg:col-span-4 flex items-start gap-4">
                    <span
                      className={`font-mono-tech text-xs font-semibold px-2 py-1 border shrink-0 ${
                        isPrimary
                          ? 'border-[#253BEE] bg-[#253BEE] text-[#EDECE6]'
                          : 'border-[#171717] text-[#171717]'
                      }`}
                    >
                      {group.code}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                          {group.category}
                        </h3>
                        {isPrimary && (
                          <span className="font-mono-tech text-[9px] tracking-[0.16em] uppercase px-1.5 py-0.5 bg-[#FF5733] text-[#EDECE6]">
                            CORE FOCUS
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#171717]/70 leading-relaxed max-w-sm">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Skill Nodes */}
                  <div className="lg:col-span-8 flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const isSelected = activeSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => setActiveSkill(skill)}
                          data-cursor="INSPECT"
                          aria-pressed={isSelected}
                          className={`px-4 py-2.5 border font-mono-tech text-xs sm:text-sm tracking-wide transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-[#253BEE] bg-[#253BEE] text-[#EDECE6]'
                              : isPrimary
                              ? 'border-[#171717] bg-[#EDECE6] hover:bg-[#171717] hover:text-[#EDECE6]'
                              : 'border-[#171717]/40 bg-[#EDECE6] hover:bg-[#171717] hover:text-[#EDECE6]'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
