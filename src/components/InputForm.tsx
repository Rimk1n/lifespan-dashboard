import { useState } from 'react';
import { useLifeStore } from '../store/lifeStore';
import { motion } from 'framer-motion';

export function InputForm() {
  const { addProfile } = useLifeStore();
  const [tempName, setTempName] = useState('');
  const [tempBirthDate, setTempBirthDate] = useState('');
  const [tempLifeExpectancy, setTempLifeExpectancy] = useState(80);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName && tempBirthDate) {
      addProfile(tempName, tempBirthDate, tempLifeExpectancy);
    }
  };

  const maxDate = new Date().toISOString().split('T')[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md mx-auto"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[#94a3b8]">
            Имя
          </label>
          <input
            type="text"
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
            placeholder="Введите имя"
            className="w-full px-4 py-3 bg-[#1a1a24] border border-[#2e2e3a] rounded-xl 
                       text-[#f8fafc] placeholder-[#64748b] focus:outline-none focus:border-[#a855f7] 
                       focus:ring-2 focus:ring-[#a855f7]/20 transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-[#94a3b8]">
            Дата рождения
          </label>
          <input
            type="date"
            value={tempBirthDate}
            onChange={(e) => setTempBirthDate(e.target.value)}
            max={maxDate}
            className="w-full px-4 py-3 bg-[#1a1a24] border border-[#2e2e3a] rounded-xl 
                       text-[#f8fafc] focus:outline-none focus:border-[#a855f7] 
                       focus:ring-2 focus:ring-[#a855f7]/20 transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-[#94a3b8]">
            Ожидаемая продолжительность жизни: {tempLifeExpectancy} лет
          </label>
          <input
            type="range"
            min="50"
            max="100"
            value={tempLifeExpectancy}
            onChange={(e) => setTempLifeExpectancy(Number(e.target.value))}
            className="w-full h-2 bg-[#1a1a24] rounded-lg appearance-none cursor-pointer
                       [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 
                       [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-[#ff6b35] 
                       [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer
                       [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(255,107,53,0.5)]"
          />
          <div className="flex justify-between text-xs text-[#64748b]">
            <span>50 лет</span>
            <span>100 лет</span>
          </div>
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={!tempName || !tempBirthDate}
          className="w-full py-4 bg-gradient-to-r from-[#ff6b35] to-[#ef4444] 
                     rounded-xl font-semibold text-white shadow-lg
                     disabled:opacity-50 disabled:cursor-not-allowed
                     hover:shadow-[0_0_30px_rgba(255,107,53,0.4)] transition-all"
        >
          Создать профиль
        </motion.button>
      </form>
    </motion.div>
  );
}