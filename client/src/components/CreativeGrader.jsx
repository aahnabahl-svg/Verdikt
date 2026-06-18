import { motion } from 'framer-motion';
import ScoreCard from './ScoreCard';

const scoreColor = s => s >= 8 ? '#10B981' : s >= 5 ? '#F59E0B' : '#EF4444';

export default function CreativeGrader({ data }) {
  const { scores, overallScore, directorVerdict } = data;
  const color = scoreColor(overallScore);
  const label = overallScore >= 8 ? 'Strong work.' : overallScore >= 5 ? 'Room to grow.' : 'Needs a rewrite.';

  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h2 className="font-serif italic text-[32px] text-white leading-tight">Creative Grader</h2>
        <p className="mt-1 text-sm text-[#6B7280] font-sans">Scored across 6 dimensions of persuasion</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {scores.map((s, i) => (
          <ScoreCard key={s.dimension} dimension={s.dimension} score={s.score} verdict={s.verdict} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.4 }}
        className="p-7 rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A]"
      >
        <div className="flex items-end gap-3.5 mb-5">
          <span className="text-[52px] font-serif leading-none" style={{ color }}>
            {overallScore}
          </span>
          <div className="pb-1.5 space-y-0.5">
            <span className="text-base text-[#6B7280] font-sans">/10</span>
            <p className="text-xs text-[#6B7280] uppercase tracking-wider font-sans block">{label}</p>
          </div>
        </div>
        <div className="h-px bg-[#2A2A2A] mb-5" />
        <p className="font-serif italic text-[#C0C0C0] text-[15px] leading-[1.8]">
          {directorVerdict}
        </p>
      </motion.div>
    </section>
  );
}
