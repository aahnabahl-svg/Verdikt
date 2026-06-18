import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const PLACEHOLDERS = [
  { label: 'Ad Copy', text: "Only 3 spots left this month. Book your free strategy call before they're gone." },
  { label: 'Cold Email', text: "Hi [Name], I noticed your landing page isn't capturing emails — I fixed this for 3 similar SaaS companies last month. Mind if I show you?" },
  { label: 'Sales Page', text: "Warning: this productivity system is not for people who enjoy being busy." },
];

export default function InputArea({ copy, onChange }) {
  const ref = useRef(null);
  const [pIdx, setPIdx] = useState(0);
  const [pVisible, setPVisible] = useState(true);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setPVisible(false);
      setTimeout(() => {
        setPIdx(i => (i + 1) % PLACEHOLDERS.length);
        setPVisible(true);
      }, 380);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(160, el.scrollHeight)}px`;
  }, [copy]);

  return (
    <div>
      {/* Format label */}
      <AnimatePresence mode="wait">
        {!copy && (
          <motion.div
            key={pIdx}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="mb-2 flex items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#C9607A]/60 font-sans">
              Example: {PLACEHOLDERS[pIdx].label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="relative rounded-2xl border transition-all duration-300"
        style={{
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(20px)',
          borderColor: focused ? 'rgba(201,96,122,0.4)' : 'rgba(255,255,255,0.06)',
          boxShadow: focused
            ? '0 0 0 3px rgba(201,96,122,0.08), inset 0 1px 0 rgba(255,255,255,0.05)'
            : 'inset 0 1px 0 rgba(255,255,255,0.03)',
        }}
      >
        {!copy && (
          <div className="absolute top-5 left-5 right-5 pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.p
                key={pIdx}
                initial={{ opacity: 0 }}
                animate={{ opacity: pVisible ? 1 : 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.38 }}
                className="text-white/20 text-sm leading-relaxed font-sans italic"
              >
                {PLACEHOLDERS[pIdx].text}
              </motion.p>
            </AnimatePresence>
          </div>
        )}
        <textarea
          ref={ref}
          value={copy}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent text-white/90 text-sm leading-relaxed font-sans resize-none outline-none p-5 overflow-y-hidden placeholder-transparent"
          style={{ minHeight: '160px' }}
          spellCheck={false}
        />

        {/* Bottom bar inside textarea */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-white/5">
          <div className="flex items-center gap-3">
            {['Ad Copy', 'Cold Email', 'Sales Page'].map((tag) => (
              <span key={tag} className="text-[10px] text-white/20 font-sans tracking-wide">
                {tag}
              </span>
            ))}
          </div>
          <span className="text-[10px] text-white/20 font-sans tabular-nums">
            {copy.length} chars
          </span>
        </div>
      </div>
    </div>
  );
}
