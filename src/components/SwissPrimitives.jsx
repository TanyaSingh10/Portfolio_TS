import { motion } from 'framer-motion';

export function Crosshair({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono-tech text-[11px] leading-none text-[#171717]/45 ${className}`}
    >
      +
    </span>
  );
}

export function RevealBlock({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  index,
  kicker,
  title,
  subtitle,
  dark = false,
  accentColor = '#253BEE',
}) {
  const borderClass = dark ? 'border-[#EDECE6]/20' : 'border-[#171717]';
  const mutedText = dark ? 'text-[#EDECE6]/65' : 'text-[#171717]/65';

  return (
    <div className={`border-b ${borderClass} pb-6 md:pb-8 mb-10 md:mb-14`}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.16em] uppercase">
          <span
            className="inline-block w-2.5 h-2.5"
            style={{ backgroundColor: accentColor }}
            aria-hidden="true"
          />
          <span>
            {index} / {kicker}
          </span>
        </div>
        {subtitle && (
          <p className={`font-mono-tech text-xs tracking-wider uppercase ${mutedText}`}>
            {subtitle}
          </p>
        )}
      </div>
      <RevealBlock>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.92] uppercase">
          {title}
        </h2>
      </RevealBlock>
    </div>
  );
}
