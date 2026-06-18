import { motion } from 'framer-motion';

export default function Header() {
  return (
    <header className="space-y-6">
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3"
      >
        <div className="w-6 h-px bg-[#C9607A]" />
        <span className="text-[10px] tracking-[0.25em] uppercase text-[#C9607A] font-sans">Persuasion Intelligence</span>
      </motion.div>

      {/* Logo */}
      <motion.h1
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
        className="font-serif italic text-[90px] sm:text-[130px] leading-none tracking-tight text-white"
      >
        Verdi<span className="text-[#C9607A]">kt</span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-white/70 text-sm font-sans max-w-lg leading-relaxed"
      >
        Paste any ad, cold email, or sales message. Verdikt reveals the psychology behind every word — what's working, what's failing, and exactly how to fix it.
      </motion.p>

      {/* Stats row */}
    </header>
  );
}
