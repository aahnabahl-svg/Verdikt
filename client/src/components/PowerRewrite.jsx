import { useState } from 'react';
import { motion } from 'framer-motion';

export default function PowerRewrite({ original, rewrite, biasesAdded }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rewrite);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.4 }}
      className="rounded-2xl border border-[#2A2A2A] overflow-hidden"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2A2A2A] bg-[#161616]">
        <div>
          <h3 className="font-serif italic text-xl text-white">Power Rewrite</h3>
          <p className="text-xs text-[#6B7280] mt-0.5 font-sans">All missing biases, woven in seamlessly.</p>
        </div>
        <span className="text-xs px-3 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/25 text-[#7C3AED] font-medium font-sans">
          {biasesAdded} bias{biasesAdded !== 1 ? 'es' : ''} added
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#2A2A2A]">
        <div className="p-6 bg-[#1A1A1A]">
          <p className="text-[10px] text-[#6B7280] uppercase tracking-widest mb-4 font-sans">Original</p>
          <p className="text-sm text-[#3D3D3D] leading-relaxed font-sans">{original}</p>
        </div>

        <div className="p-6 bg-[#1A1A1A]">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] text-[#6B7280] uppercase tracking-widest font-sans">Rewritten</p>
            <button
              onClick={handleCopy}
              className="text-xs text-[#6B7280] hover:text-white transition-colors duration-150 px-2.5 py-1 rounded-lg border border-[#2A2A2A] hover:border-[#3A3A3A] font-sans"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <p className="text-sm text-white leading-relaxed font-sans">{rewrite}</p>
        </div>
      </div>
    </motion.div>
  );
}
