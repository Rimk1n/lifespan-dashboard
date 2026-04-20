import { useState } from 'react';
import { useLifeStore } from '../store/lifeStore';
import type { Profile } from '../store/lifeStore';
import { motion, AnimatePresence } from 'framer-motion';

export function ProfileSelector() {
  const { profiles, activeProfileId, addProfile, setActiveProfile, deleteProfile, updateProfile } = useLifeStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempName, setTempName] = useState('');
  const [tempBirthDate, setTempBirthDate] = useState('');
  const [tempLifeExpectancy, setTempLifeExpectancy] = useState(80);

  const handleAdd = () => {
    if (tempName && tempBirthDate) {
      addProfile(tempName, tempBirthDate, tempLifeExpectancy);
      setTempName('');
      setTempBirthDate('');
      setTempLifeExpectancy(80);
      setShowForm(false);
    }
  };

  const handleEdit = (profile: Profile) => {
    setEditingId(profile.id);
    setTempName(profile.name);
    setTempBirthDate(profile.birthDate);
    setTempLifeExpectancy(profile.lifeExpectancy);
    setShowForm(true);
  };

  const handleUpdate = () => {
    if (editingId && tempName && tempBirthDate) {
      updateProfile(editingId, tempName, tempBirthDate, tempLifeExpectancy);
      setEditingId(null);
      setTempName('');
      setTempBirthDate('');
      setTempLifeExpectancy(80);
      setShowForm(false);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setTempName('');
    setTempBirthDate('');
    setTempLifeExpectancy(80);
  };

  const maxDate = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-[#1a1a24] rounded-2xl p-4 border border-[#2e2e3a]">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-[#f8fafc]">Профили</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="text-[#a855f7] hover:text-[#c084fc] text-sm font-medium"
        >
          {showForm ? 'Отмена' : '+ Добавить'}
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3 mb-4 overflow-hidden"
          >
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="Имя"
              className="w-full px-3 py-2 bg-[#12121a] border border-[#2e2e3a] rounded-lg 
                         text-[#f8fafc] placeholder-[#64748b] focus:outline-none 
                         focus:border-[#a855f7] text-sm"
            />
            <input
              type="date"
              value={tempBirthDate}
              onChange={(e) => setTempBirthDate(e.target.value)}
              max={maxDate}
              className="w-full px-3 py-2 bg-[#12121a] border border-[#2e2e3a] rounded-lg 
                         text-[#f8fafc] focus:outline-none focus:border-[#a855f7] text-sm"
            />
            <div>
              <label className="block text-xs text-[#64748b] mb-1">
                Ожидаемая жизнь: {tempLifeExpectancy} лет
              </label>
              <input
                type="range"
                min="50"
                max="100"
                value={tempLifeExpectancy}
                onChange={(e) => setTempLifeExpectancy(Number(e.target.value))}
                className="w-full h-1.5 bg-[#12121a] rounded-lg appearance-none cursor-pointer
                           [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 
                           [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-[#ff6b35] 
                           [&::-webkit-slider-thumb]:rounded-full"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={editingId ? handleUpdate : handleAdd}
                className="flex-1 py-2 bg-[#a855f7] rounded-lg font-medium text-white text-sm
                           hover:bg-[#c084fc] transition-colors"
              >
                {editingId ? 'Сохранить' : 'Добавить'}
              </button>
              {editingId && (
                <button
                  onClick={handleCancel}
                  className="px-3 py-2 bg-[#2e2e3a] rounded-lg text-[#94a3b8] text-sm"
                >
                  Отмена
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-2 max-h-[200px] overflow-y-auto">
        {profiles.map((profile) => (
          <motion.div
            key={profile.id}
            layout
            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all
                        ${profile.id === activeProfileId 
                          ? 'bg-[#a855f7]/20 border-[#a855f7]' 
                          : 'bg-[#12121a] border-[#2e2e3a] hover:border-[#a855f7]/50'}`}
            onClick={() => setActiveProfile(profile.id)}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#a855f7] to-[#ec4899] 
                        flex items-center justify-center text-white font-bold">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-[#f8fafc] truncate">{profile.name}</p>
              <p className="text-xs text-[#64748b]">
                {new Date(profile.birthDate).toLocaleDateString('ru')} • {profile.lifeExpectancy} лет
              </p>
            </div>
            <div className="flex gap-1">
              <button
                onClick={(e) => { e.stopPropagation(); handleEdit(profile); }}
                className="p-1.5 text-[#64748b] hover:text-[#a855f7] transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 15.232l2.536 2.536m-2.536-2.536a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L15.232 15.232z" />
                </svg>
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); deleteProfile(profile.id); }}
                className="p-1.5 text-[#64748b] hover:text-red-400 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </motion.div>
        ))}

        {profiles.length === 0 && !showForm && (
          <p className="text-center text-[#64748b] py-4 text-sm">
            Добавь профиль, чтобы начать
          </p>
        )}
      </div>
    </div>
  );
}