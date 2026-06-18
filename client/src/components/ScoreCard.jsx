import { motion } from 'framer-motion';

const scoreColor = s => s >= 8 ? '#10B981' : s >= 5 ? '#F59E0B' : '#EF4444';

export default function ScoreCard({ dimension, score, verdict, index }) {
  const color = scoreColor(score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4, ease: 'easeOut' }}
      className="p-5 rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] flex flex-col gap-3"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-sans font-medium text-[#6B7280] uppercase tracking-wider leading-snug">
          {dimension}
        </span>
        <span className="text-2xl font-serif leading-none shrink-0" style={{ color }}>
          {score}
        </span>
      </div>
      <div className="h-[3px] bg-[#2A2A2A] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${score * 10}%` }}
          transition={{ delay: index * 0.06 + 0.15, duration: 0.6, ease: 'easeOut' }}
        />
      </div>
      <p className="text-xs text-[#6B7280] leading-relaxed font-sans">{verdict}</p>
    </motion.div>
  );
}
