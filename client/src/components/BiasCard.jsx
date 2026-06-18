import { motion } from 'framer-motion';

export default function BiasCard({ bias, index }) {
  const { name, definition, active, evidence, injection } = bias;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4, ease: 'easeOut' }}
      className="p-5 rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] flex flex-col gap-3"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm font-sans font-medium text-white leading-snug">{name}</span>
        <span
          className={`shrink-0 text-[11px] px-2.5 py-[5px] rounded-full font-sans font-medium whitespace-nowrap ${
            active
              ? 'bg-[#7C3AED] text-white'
              : 'bg-[#252525] text-[#6B7280]'
          }`}
        >
          {active ? 'Active ✓' : 'Missing'}
        </span>
      </div>

      <p className="text-xs text-[#6B7280] leading-relaxed font-sans">{definition}</p>

      {active && evidence && (
        <div className="border-l-2 border-[#7C3AED]/40 pl-3.5 py-0.5">
          <p className="text-xs text-[#9CA3AF] italic leading-relaxed font-sans">
            "{evidence}"
          </p>
        </div>
      )}

      {!active && injection && (
        <div className="rounded-lg bg-[#7C3AED]/10 border border-[#7C3AED]/20 px-3.5 py-2.5">
          <p className="text-xs text-[#C4B5FD] leading-relaxed font-sans">{injection}</p>
        </div>
      )}
    </motion.div>
  );
}
