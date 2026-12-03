import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  X,
  RotateCcw,
  Plus,
  Trash2,
  Edit3,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  EXHIBITION_WORKS,
  DRAGGABLE_POLAROIDS,
  MOVEMENT_DISCIPLINES,
  DEFAULT_ASPIRATIONS,
  REFLECTIONS,
} from '../data/portfolioData';
import { SectionHeader, RevealBlock } from './SwissPrimitives';

const STORAGE_KEY = 'tanya_portfolio_aspirations_v1';

export default function BeyondTheCode() {
  const [activeWork, setActiveWork] = useState(null);
  const [deskKey, setDeskKey] = useState(0);
  const [topCardId, setTopCardId] = useState(null);
  const deskRef = useRef(null);

  // Editable personal growth & aspirations state persisted in localStorage
  const [aspirations, setAspirations] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_ASPIRATIONS;
  });
  const [isEditingAspirations, setIsEditingAspirations] = useState(false);
  const [newPillar, setNewPillar] = useState('');
  const [newText, setNewText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(aspirations));
    } catch {
      // Ignore storage errors
    }
  }, [aspirations]);

  useEffect(() => {
    if (!activeWork) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setActiveWork(null);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const idx = EXHIBITION_WORKS.findIndex((w) => w.id === activeWork.id);
        const nextIdx = (idx + dir + EXHIBITION_WORKS.length) % EXHIBITION_WORKS.length;
        setActiveWork(EXHIBITION_WORKS[nextIdx]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeWork]);

  const cycleWork = (dir) => {
    if (!activeWork) return;
    const idx = EXHIBITION_WORKS.findIndex((w) => w.id === activeWork.id);
    const nextIdx = (idx + dir + EXHIBITION_WORKS.length) % EXHIBITION_WORKS.length;
    setActiveWork(EXHIBITION_WORKS[nextIdx]);
  };

  const handleUpdateAspiration = (id, text) => {
    setAspirations((prev) => prev.map((a) => (a.id === id ? { ...a, text } : a)));
  };

  const handleDeleteAspiration = (id) => {
    setAspirations((prev) => prev.filter((a) => a.id !== id));
  };

  const handleAddAspiration = (e) => {
    e.preventDefault();
    if (!newText.trim()) return;
    const nextIndex = String(aspirations.length + 1).padStart(2, '0');
    setAspirations((prev) => [
      ...prev,
      {
        id: `asp-${Date.now()}`,
        pillar: newPillar.trim()
          ? newPillar.trim().toUpperCase()
          : `${nextIndex} / PERSONAL NOTE`,
        text: newText.trim(),
      },
    ]);
    setNewPillar('');
    setNewText('');
  };

  const handleResetAspirations = () => {
    setAspirations(DEFAULT_ASPIRATIONS);
  };

  const featuredWork = EXHIBITION_WORKS[0];
  const secondaryTopWork = EXHIBITION_WORKS[1];
  const lowerWorks = EXHIBITION_WORKS.slice(2);

  return (
    <section
      id="beyond"
      className="py-16 sm:py-24 bg-[#B9B2CE] text-[#171717] border-b border-[#171717]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-16 sm:space-y-20">
        <SectionHeader
          index="05"
          kicker="PERSONAL SPACE"
          title="Beyond the Code"
          subtitle="Digital Art Exhibition · Movement · Reflections"
          accentColor="#171717"
        />

        {/* 1. Asymmetric 5-Plate Exhibition Grid (Zero Empty Slots) */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h3 className="font-mono-tech text-xs tracking-[0.16em] uppercase font-medium">
              A // ARTWORK, OIL PASTELS &amp; VISUAL STUDIES
            </h3>
            <span className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#171717]/70">
              SELECT ANY PLATE TO EXPAND
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured Plate I (7 Columns, Horizontal Exhibition Frame) */}
            {featuredWork && (
              <RevealBlock className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setActiveWork(featuredWork)}
                  data-cursor="EXPAND"
                  className="group w-full h-full text-left border border-[#171717] bg-[#EDECE6] p-4 transition-transform duration-300 hover:-translate-y-1 cursor-pointer grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch"
                >
                  <div className="sm:col-span-7 aspect-[3/4] sm:aspect-auto sm:min-h-[380px] overflow-hidden bg-[#171717]/5">
                    <img
                      src={featuredWork.image}
                      alt={featuredWork.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="sm:col-span-5 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#171717]/65 pb-3 border-b border-[#171717]/20">
                        <span>{featuredWork.plate} - FEATURED</span>
                        <Maximize2 className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:text-[#253BEE] transition-colors" />
                      </div>
                      <h4 className="font-display text-2xl sm:text-3xl font-bold leading-tight mt-4 group-hover:text-[#253BEE] transition-colors">
                        {featuredWork.title}
                      </h4>
                      <p className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#FF5733] mt-2">
                        {featuredWork.medium}
                      </p>
                      <p className="mt-4 text-sm text-[#171717]/80 leading-relaxed">
                        {featuredWork.note}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase underline underline-offset-4">
                      Inspect Full Plate
                    </span>
                  </div>
                </button>
              </RevealBlock>
            )}

            {/* Plate II (5 Columns) */}
            {secondaryTopWork && (
              <RevealBlock delay={0.05} className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => setActiveWork(secondaryTopWork)}
                  data-cursor="EXPAND"
                  className="group w-full h-full text-left border border-[#171717] bg-[#EDECE6] p-4 transition-transform duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#171717]/65 mb-2.5">
                      <span>{secondaryTopWork.plate}</span>
                      <Maximize2 className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:text-[#253BEE] transition-colors" />
                    </div>
                    <div className="aspect-[4/3] lg:aspect-[5/4] overflow-hidden bg-[#171717]/5">
                      <img
                        src={secondaryTopWork.image}
                        alt={secondaryTopWork.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#171717]/20">
                    <h4 className="font-display text-lg sm:text-xl font-bold leading-snug group-hover:text-[#253BEE] transition-colors">
                      {secondaryTopWork.title}
                    </h4>
                    <p className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#171717]/60 mt-1">
                      {secondaryTopWork.medium}
                    </p>
                  </div>
                </button>
              </RevealBlock>
            )}

            {/* Lower Row: Plates III, IV, V evenly across 12 columns */}
            {lowerWorks.map((work, idx) => (
              <RevealBlock key={work.id} delay={(idx + 2) * 0.05} className="lg:col-span-4">
                <button
                  type="button"
                  onClick={() => setActiveWork(work)}
                  data-cursor="EXPAND"
                  className="group w-full text-left border border-[#171717] bg-[#EDECE6] p-3 transition-transform duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#171717]/65 mb-2.5">
                      <span>{work.plate}</span>
                      <Maximize2 className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:text-[#253BEE] transition-colors" />
                    </div>
                    <div className="aspect-[3/4] overflow-hidden bg-[#171717]/5">
                      <img
                        src={work.image}
                        alt={work.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#171717]/20">
                    <h4 className="font-display text-base sm:text-lg font-bold leading-snug group-hover:text-[#253BEE] transition-colors">
                      {work.title}
                    </h4>
                    <p className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#171717]/60 mt-1">
                      {work.medium}
                    </p>
                  </div>
                </button>
              </RevealBlock>
            ))}
          </div>
        </div>

        {/* 2. Draggable Photographic Studio Table */}
        <div className="border-t border-[#171717] pt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] uppercase font-medium">
                B // STUDIO DESK - DRAG TO ARRANGE PHOTOGRAPHS
              </h3>
              <p className="text-sm text-[#171717]/80 mt-1">
                Grab and move these frames across the table surface.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setDeskKey((k) => k + 1);
                setTopCardId(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#171717] bg-[#EDECE6] hover:bg-[#171717] hover:text-[#EDECE6] font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Table</span>
            </button>
          </div>

          <div
            key={deskKey}
            ref={deskRef}
            className="relative border border-[#171717] bg-[#EDECE6] p-6 sm:p-10 min-h-[420px] overflow-hidden"
          >
            {/* Subtle Architectural Desk Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(#171717 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {DRAGGABLE_POLAROIDS.map((item) => (
                <motion.div
                  key={item.id}
                  drag
                  dragConstraints={deskRef}
                  dragElastic={0.08}
                  dragMomentum={false}
                  onDragStart={() => setTopCardId(item.id)}
                  onMouseDown={() => setTopCardId(item.id)}
                  whileDrag={{ scale: 1.03 }}
                  data-cursor="DRAG"
                  style={{ zIndex: topCardId === item.id ? 30 : 10 }}
                  initial={{
                    x: item.initialX,
                    y: item.initialY,
                    rotate: item.rotate,
                  }}
                  className="bg-[#EDECE6] border border-[#171717] p-2.5 shadow-[4px_4px_0px_#171717] cursor-grab active:cursor-grabbing select-none relative"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[9px] tracking-[0.14em] uppercase text-[#171717]/65 mb-2">
                    <span>{item.label}</span>
                    <span className="inline-block w-2 h-2 bg-[#FF5733]" aria-hidden="true" />
                  </div>
                  <div className="aspect-[4/5] overflow-hidden bg-[#171717]/10 pointer-events-none">
                    <img
                      src={item.image}
                      alt={item.caption}
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-[#171717]/80 leading-snug">
                    {item.caption}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Movement (Swimming & Badminton) + Reflections + Editable Aspirations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#171717] pt-12">
          {/* Movement & Reflections */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] uppercase font-medium mb-4">
                C // MOVEMENT - SWIMMING &amp; BADMINTON
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MOVEMENT_DISCIPLINES.map((sport) => (
                  <div
                    key={sport.name}
                    className="border border-[#171717] bg-[#EDECE6] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#253BEE]">
                        {sport.tag}
                      </span>
                      <h4 className="font-display text-2xl font-bold mt-1">
                        {sport.name}
                      </h4>
                      <p className="mt-2.5 text-sm text-[#171717]/80 leading-relaxed">
                        {sport.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs tracking-[0.16em] uppercase font-medium mb-4">
                D // PERSONAL THOUGHTS &amp; REFLECTIONS
              </h3>
              <div className="border border-[#171717] bg-[#EDECE6] divide-y divide-[#171717]/20">
                {REFLECTIONS.map((note) => (
                  <div key={note.index} className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="font-display text-lg font-semibold">
                        {note.title}
                      </h4>
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#171717]/50">
                        {note.index}
                      </span>
                    </div>
                    <p className="text-sm text-[#171717]/80 leading-relaxed">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Editable Personal Growth & Aspirations Ledger */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h3 className="font-mono-tech text-xs tracking-[0.16em] uppercase font-medium">
                E // PERSONAL GROWTH &amp; ASPIRATIONS (EDITABLE)
              </h3>
              <div className="flex items-center gap-2">
                {isEditingAspirations && (
                  <button
                    type="button"
                    onClick={handleResetAspirations}
                    className="px-2.5 py-1 border border-[#171717] bg-[#EDECE6] hover:bg-[#171717] hover:text-[#EDECE6] font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer"
                  >
                    Reset Defaults
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsEditingAspirations((p) => !p)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 border border-[#171717] font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    isEditingAspirations
                      ? 'bg-[#253BEE] text-[#EDECE6] border-[#253BEE]'
                      : 'bg-[#EDECE6] text-[#171717] hover:bg-[#171717] hover:text-[#EDECE6]'
                  }`}
                >
                  {isEditingAspirations ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Done Editing</span>
                    </>
                  ) : (
                    <>
                      <Edit3 className="w-3 h-3" />
                      <span>Edit Notes</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border border-[#171717] bg-[#EDECE6] divide-y divide-[#171717]/20">
              {aspirations.map((item) => (
                <div key={item.id} className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#FF5733]">
                      {item.pillar}
                    </span>
                    {isEditingAspirations && (
                      <button
                        type="button"
                        onClick={() => handleDeleteAspiration(item.id)}
                        aria-label={`Remove ${item.pillar}`}
                        className="text-[#171717]/50 hover:text-[#FF5733] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  {isEditingAspirations ? (
                    <textarea
                      value={item.text}
                      onChange={(e) => handleUpdateAspiration(item.id, e.target.value)}
                      rows={2}
                      className="w-full border border-[#171717]/40 bg-white/70 p-2 text-sm text-[#171717] focus:outline-none focus:border-[#253BEE]"
                    />
                  ) : (
                    <p className="text-sm sm:text-base text-[#171717]/85 leading-relaxed">
                      {item.text}
                    </p>
                  )}
                </div>
              ))}

              {isEditingAspirations && (
                <form onSubmit={handleAddAspiration} className="p-5 bg-[#171717]/5 space-y-3">
                  <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#171717]/70">
                    ADD NEW ASPIRATION NOTE (SAVED LOCALLY IN BROWSER)
                  </span>
                  <input
                    type="text"
                    value={newPillar}
                    onChange={(e) => setNewPillar(e.target.value)}
                    placeholder="Pillar label (e.g. 05 / DAILY CRAFT)"
                    className="w-full border border-[#171717]/40 bg-[#EDECE6] px-3 py-2 text-xs font-mono-tech focus:outline-none focus:border-[#253BEE]"
                  />
                  <textarea
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="Write a personal growth goal or reflection..."
                    rows={2}
                    className="w-full border border-[#171717]/40 bg-[#EDECE6] px-3 py-2 text-sm focus:outline-none focus:border-[#253BEE]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#171717] text-[#EDECE6] hover:bg-[#253BEE] font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Entry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Artwork Lightbox Modal */}
      <AnimatePresence>
        {activeWork && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeWork.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveWork(null)}
            className="fixed inset-0 z-50 bg-[#171717]/85 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#EDECE6] text-[#171717] border-2 border-[#171717] overflow-hidden"
            >
              <div className="bg-[#171717] text-[#EDECE6] px-5 py-3.5 flex items-center justify-between">
                <span className="font-mono-tech text-xs tracking-[0.14em] uppercase">
                  {activeWork.plate} - {activeWork.medium}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => cycleWork(-1)}
                    aria-label="Previous artwork"
                    className="p-1.5 border border-[#EDECE6]/30 hover:bg-[#253BEE] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleWork(1)}
                    aria-label="Next artwork"
                    className="p-1.5 border border-[#EDECE6]/30 hover:bg-[#253BEE] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveWork(null)}
                    aria-label="Close artwork lightbox"
                    className="p-1.5 border border-[#EDECE6]/30 hover:bg-[#FF5733] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7">
                  <div className="border border-[#171717] max-h-[65vh] overflow-hidden">
                    <img
                      src={activeWork.image}
                      alt={activeWork.title}
                      className="w-full h-full max-h-[65vh] object-contain bg-[#171717]/5"
                    />
                  </div>
                </div>

                <div className="md:col-span-5 space-y-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#253BEE]">
                    EXHIBITION PLATE
                  </span>
                  <h4 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                    {activeWork.title}
                  </h4>
                  <p className="font-mono-tech text-xs uppercase text-[#171717]/60">
                    {activeWork.medium}
                  </p>
                  <p className="text-sm sm:text-base text-[#171717]/85 leading-relaxed pt-2 border-t border-[#171717]/20">
                    {activeWork.note}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
