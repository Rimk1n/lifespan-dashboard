import { useLifeStore } from '../store/lifeStore';
import { motion } from 'framer-motion';

export function ThemeToggle() {
  const { theme, setTheme } = useLifeStore();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center gap-2"
    >
      <span className="text-sm text-[#64748b]">Тема:</span>
      <div className="flex bg-[#12121a] rounded-lg p-1">
        <button
          onClick={() => setTheme('calm')}
          className={`px-3 py-1 rounded-md text-sm transition-all ${
            theme === 'calm'
              ? 'bg-[#a855f7] text-white'
              : 'text-[#64748b] hover:text-[#f8fafc]'
          }`}
        >
          Calm
        </button>
        <button
          onClick={() => setTheme('intense')}
          className={`px-3 py-1 rounded-md text-sm transition-all ${
            theme === 'intense'
              ? 'bg-gradient-to-r from-[#ff6b35] to-[#ef4444] text-white'
              : 'text-[#64748b] hover:text-[#f8fafc]'
          }`}
        >
          Intense
        </button>
      </div>
    </motion.div>
  );
}
