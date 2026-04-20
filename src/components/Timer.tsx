import { useEffect, useState, memo, useCallback } from 'react';
import { useLifeStore } from '../store/lifeStore';
import { addYears } from 'date-fns';

const TimerComponent = memo(function Timer() {
  const { profiles, activeProfileId } = useLifeStore();
  const activeProfile = profiles.find(p => p.id === activeProfileId);
  const birthDate = activeProfile?.birthDate ?? null;
  const lifeExpectancy = activeProfile?.lifeExpectancy ?? 80;
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 });

  const calculateTime = useCallback(() => {
    if (!birthDate) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
    
    const birth = new Date(birthDate);
    const endDate = addYears(birth, lifeExpectancy);
    const now = new Date();
    
    const totalSeconds = Math.floor((endDate.getTime() - now.getTime()) / 1000);
    if (totalSeconds <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
    
    const days = Math.floor(totalSeconds / (60 * 60 * 24));
    const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;
    
    return { days, hours, minutes, seconds, total: totalSeconds };
  }, [birthDate, lifeExpectancy]);

  useEffect(() => {
    setTimeLeft(calculateTime());
    const interval = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);
    return () => clearInterval(interval);
  }, [calculateTime]);

  if (!birthDate) return null;

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="bg-[#1a1a24] rounded-2xl p-4 border border-[#2e2e3a]">
      <div className="text-center mb-3">
        <h3 className="text-base font-semibold text-[#f8fafc]">Обратный отсчёт</h3>
      </div>
      
      <div className="flex justify-center gap-2 md:gap-4">
        {[
          { value: timeLeft.days, label: 'Дн' },
          { value: timeLeft.hours, label: 'Чс' },
          { value: timeLeft.minutes, label: 'Мин' },
          { value: timeLeft.seconds, label: 'Сек' },
        ].map((item) => (
          <div key={item.label} className="text-center min-w-[45px]">
            <div className="text-2xl md:text-4xl font-bold text-[#f8fafc] tabular-nums font-mono">
              {formatNumber(item.value)}
            </div>
            <div className="text-xs text-[#64748b]">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
});

export { TimerComponent as Timer };