import { motion } from 'framer-motion';

const TOOLS = [
  {
    key: 'grader',
    label: 'Creative Grader',
    desc: 'Score across 6 dimensions',
    icon: '◈',
  },
  {
    key: 'biasMap',
    label: 'Bias Layer Map',
    desc: 'Detect 8 cognitive triggers',
    icon: '◉',
  },
];

export default function ToolToggles({ tools, onChange }) {
  const toggle = (key) => onChange({ ...tools, [key]: !tools[key] });

  return (
    <div className="mt-4 grid grid-cols-2 gap-3">
      {TOOLS.map((tool) => {
        const active = tools[tool.key];
        return (
          <motion.button
            key={tool.key}
            onClick={() => toggle(tool.key)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative rounded-xl p-3.5 text-left transition-all duration-300 border"
            style={{
              background: active ? 'rgba(201,96,122,0.08)' : 'rgba(255,255,255,0.02)',
              borderColor: active ? 'rgba(201,96,122,0.25)' : 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div className="flex items-start justify-between">
              <span className="text-[#C9607A]/70 text-base">{tool.icon}</span>
              <div
                className="w-4 h-4 rounded-full border flex items-center justify-center transition-all duration-300"
                style={{
                  borderColor: active ? '#C9607A' : 'rgba(255,255,255,0.15)',
                  background: active ? '#C9607A' : 'transparent',
                }}
              >
                {active && <span className="text-white text-[8px]">✓</span>}
              </div>
            </div>
            <div className="mt-2">
              <p className="text-xs font-medium text-white/80 font-sans">{tool.label}</p>
              <p className="text-[10px] text-white/30 font-sans mt-0.5">{tool.desc}</p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
