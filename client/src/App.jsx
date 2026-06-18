import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import InputArea from './components/InputArea';
import ToolToggles from './components/ToolToggles';
import CreativeGrader from './components/CreativeGrader';
import BiasMap from './components/BiasMap';
import EmptyState from './components/EmptyState';
import useAnalyze from './hooks/useAnalyze';

export default function App() {
  const [copy, setCopy] = useState('');
  const [analyzedCopy, setAnalyzedCopy] = useState('');
  const [tools, setTools] = useState({ grader: true, biasMap: true });
  const { analyze, results, loading, error } = useAnalyze();

  const handleAnalyze = () => {
    const trimmed = copy.trim();
    if (!trimmed) return;
    setAnalyzedCopy(trimmed);
    analyze(trimmed, tools);
  };

  return (
    <div className="min-h-screen bg-[#0D0608] text-white font-sans overflow-x-hidden">

      {/* Ambient background orbs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#8B1A4A]/20 blur-[120px]" style={{animation: 'pulseSlow 8s ease-in-out infinite'}} />
        <div className="absolute top-[30%] right-[-15%] w-[500px] h-[500px] rounded-full bg-[#C9607A]/15 blur-[100px]" style={{animation: 'pulseSlow 12s ease-in-out infinite reverse'}} />
        <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] rounded-full bg-[#6B2040]/20 blur-[90px]" style={{animation: 'pulseSlow 10s ease-in-out infinite 2s'}} />
      </div>

      {/* Top bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full border-b border-white/5 backdrop-blur-sm bg-white/[0.02] px-6 py-3 flex items-center justify-between"
      >
        <span className="text-[10px] text-white/30 tracking-[0.2em] uppercase font-sans">Ad Copy Intelligence</span>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9607A] animate-pulse" />
          <span className="text-[10px] text-white/30 font-sans">Free · No signup</span>
        </div>
      </motion.div>

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <Header />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12"
        >
          <InputArea copy={copy} onChange={setCopy} />
          <ToolToggles tools={tools} onChange={setTools} />
          <motion.button
            onClick={handleAnalyze}
            disabled={loading || !copy.trim()}
            whileHover={{ scale: loading || !copy.trim() ? 1 : 1.008 }}
            whileTap={{ scale: loading || !copy.trim() ? 1 : 0.995 }}
            className="mt-5 w-full py-[15px] rounded-2xl bg-gradient-to-r from-[#8B1A4A] to-[#C9607A] disabled:opacity-30 disabled:cursor-not-allowed text-white text-sm font-medium tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden group"
            style={{boxShadow: '0 0 40px rgba(201,96,122,0.15)'}}
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {loading ? (
              <>
                <span className="w-2 h-2 bg-white/80 rounded-full animate-ping" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <span>Analyze Copy</span>
                <span className="text-white/60">→</span>
              </>
            )}
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-7 p-4 rounded-2xl border border-red-500/20 bg-red-950/20 text-red-400 text-sm font-sans backdrop-blur-sm"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {!results && !loading && !error && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              <EmptyState onSelect={setCopy} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {results && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-16 sm:mt-20 space-y-20"
            >
              {results.grader && (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <CreativeGrader data={results.grader} />
                </motion.div>
              )}
              {results.biasMap && (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
                >
                  <BiasMap data={results.biasMap} originalCopy={analyzedCopy} />
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10 border-t border-white/5 mt-20 py-6 text-center">
        <span className="text-xs text-white/20 font-sans tracking-wide">Verdikt · Powered by Claude · Built by Aahna Bahl</span>
      </div>
    </div>
  );
}
