import { motion } from 'framer-motion';
import BiasCard from './BiasCard';
import PowerRewrite from './PowerRewrite';

export default function BiasMap({ data, originalCopy }) {
  const { biases, powerRewrite, biasesAdded } = data;

  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h2 className="font-serif italic text-[32px] text-white leading-tight">Bias Layer Map</h2>
        <p className="mt-1 text-sm text-[#6B7280] font-sans">8 psychological triggers — detected and diagnosed</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {biases.map((bias, i) => (
          <BiasCard key={bias.name} bias={bias} index={i} />
        ))}
      </div>

      <PowerRewrite original={originalCopy} rewrite={powerRewrite} biasesAdded={biasesAdded} />
    </section>
  );
}
