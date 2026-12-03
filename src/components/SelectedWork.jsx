import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeader, RevealBlock } from './SwissPrimitives';
import ProjectDiagram from './ArchitectureDiagrams';

export default function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="selected-work" className="py-16 sm:py-24 border-b border-[#171717]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          index="01"
          kicker="SELECTED WORK"
          title="Systems & Infrastructure"
          subtitle="Click any case study to expand architecture"
          accentColor="#253BEE"
        />

        <div className="divide-y divide-[#171717] border-t border-b border-[#171717]">
          {PROJECTS.map((project, idx) => (
            <RevealBlock key={project.id} delay={idx * 0.06}>
              <article className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Project Number & Domain */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-baseline justify-between border-b border-[#171717]/20 pb-3 mb-4">
                      <span
                        className="font-display text-6xl sm:text-7xl font-bold tracking-[-0.05em] leading-none"
                        style={{ color: project.accent }}
                      >
                        {project.number}
                      </span>
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#171717]/60 text-right max-w-[180px]">
                        {project.shortDomain}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-[1.08] text-[#171717]">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base text-[#171717]/80 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* Tech Labels + Expand Button */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 border border-[#171717]/40 bg-[#EDECE6]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        data-cursor="EXPAND"
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#171717] text-[#EDECE6] hover:bg-[#253BEE] font-mono-tech text-xs tracking-[0.12em] uppercase transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Expand Case Study</span>
                      </button>

                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2.5 border border-[#171717] hover:bg-[#171717] hover:text-[#EDECE6] font-mono-tech text-xs tracking-[0.1em] uppercase transition-colors"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Interactive Architecture Diagram Preview */}
                <div className="lg:col-span-8">
                  <ProjectDiagram type={project.diagramType} />
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>

      {/* Expandable Editorial Project Window */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#171717]/75 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#EDECE6] text-[#171717] border-2 border-[#171717]"
            >
              {/* Window Top Bar */}
              <div className="sticky top-0 z-10 bg-[#171717] text-[#EDECE6] px-5 sm:px-8 py-4 flex items-center justify-between gap-4 border-b border-[#171717]">
                <div className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.14em] uppercase">
                  <span
                    className="inline-block w-2.5 h-2.5"
                    style={{ backgroundColor: selectedProject.accent === '#171717' ? '#FF5733' : selectedProject.accent }}
                  />
                  <span>CASE STUDY {selectedProject.number}</span>
                  <span className="hidden sm:inline text-[#EDECE6]/50">
                    // {selectedProject.shortDomain}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study window"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#EDECE6]/40 hover:bg-[#FF5733] hover:border-[#FF5733] font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-6 sm:p-10 space-y-8">
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-3 text-base sm:text-lg text-[#171717]/80 leading-relaxed">
                    {selectedProject.summary}
                  </p>
                </div>

                {/* Live Interactive Diagram Inside Window */}
                <ProjectDiagram type={selectedProject.diagramType} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#171717]/20 pt-6">
                  <div>
                    <h4 className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#253BEE] mb-2">
                      01 / Objective
                    </h4>
                    <p className="text-sm sm:text-base text-[#171717]/85 leading-relaxed">
                      {selectedProject.details.objective}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#253BEE] mb-2">
                      02 / System Architecture
                    </h4>
                    <p className="text-sm sm:text-base text-[#171717]/85 leading-relaxed">
                      {selectedProject.details.architecture}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#171717]/20 pt-6">
                  <h4 className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#253BEE] mb-3">
                    03 / Key Implementation Steps
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.details.implementation.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#171717]/85"
                      >
                        <span className="font-mono-tech text-xs text-[#FF5733] mt-1 shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#171717] pt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[11px] uppercase px-2.5 py-1 border border-[#171717]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={selectedProject.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#253BEE] text-[#EDECE6] hover:bg-[#171717] font-mono-tech text-xs tracking-[0.12em] uppercase transition-colors"
                  >
                    <span>{selectedProject.repositoryLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
