import { motion } from 'framer-motion';

const EXAMPLES = [
  {
    tag: 'Meta Ad',
    text: "Stop scrolling. This is the skincare routine that cleared my skin in 14 days — no prescription, no dermatologist. 23,000 five-star reviews. Try it risk-free for 30 days.",
  },
  {
    tag: 'Cold Email',
    text: "You're leaving $4,200 on the table every month (here's the fix)",
  },
  {
    tag: 'Landing Page',
    text: "The AI writing tool 40,000 marketers swapped their copywriter for. Write ads, emails, and landing pages 10× faster. No credit card required.",
  },
];

export default function EmptyState({ onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="mt-10"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-white/5" />
        <span className="text-[10px] text-white/20 tracking-[0.2em] uppercase font-sans">Try an example</span>
        <div className="h-px flex-1 bg-white/5" />
      </div>

      <div className="space-y-2.5">
        {EXAMPLES.map((ex, i) => (
          <motion.button
            key={i}
            onClick={() => onSelect(ex.text)}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + i * 0.08 }}
            whileHover={{ x: 4 }}
            className="w-full text-left rounded-xl p-4 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-200 group"
          >
            <div className="flex items-start gap-3">
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#C9607A]/50 font-sans mt-0.5 min-w-fit">{ex.tag}</span>
              <p className="text-xs text-white/35 font-sans leading-relaxed group-hover:text-white/50 transition-colors duration-200 line-clamp-2">
                {ex.text}
              </p>
              <span className="text-white/20 group-hover:text-[#C9607A]/50 transition-colors duration-200 ml-auto text-sm">→</span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Editorial note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-8 p-4 rounded-xl border border-white/5 bg-white/[0.015]"
      >
        <p className="text-[11px] text-white/25 font-sans leading-relaxed italic">
          "Most ad copy fails not because of bad ideas, but because of missing psychological triggers. Verdikt shows you exactly which levers you forgot to pull."
        </p>
      </motion.div>
    </motion.div>
  );
}
