import { useMemo, memo, useState, useEffect } from 'react';
import { useLifeStore } from '../store/lifeStore';
import { differenceInDays, parseISO } from 'date-fns';

const FocusGoalComponent = memo(function FocusGoal() {
  const { goals } = useLifeStore();
  
  const nextGoal = useMemo(() => {
    const now = new Date();
    const incomplete = goals
      .filter(g => !g.completed)
      .map(g => ({
        ...g,
        daysLeft: differenceInDays(parseISO(g.deadline), now)
      }))
      .filter(g => g.daysLeft >= 0)
      .sort((a, b) => a.daysLeft - b.daysLeft);
    
    return incomplete[0] || null;
  }, [goals]);

  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!nextGoal) return;
    
    const update = () => {
      const deadline = new Date(nextGoal.deadline);
      const now = new Date();
      const totalSeconds = Math.floor((deadline.getTime() - now.getTime()) / 1000);
      
      if (totalSeconds <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      
      const days = Math.floor(totalSeconds / (60 * 60 * 24));
      const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
      const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
      const seconds = totalSeconds % 60;
      
      setCountdown({ days, hours, minutes, seconds });
    };
    
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [nextGoal?.deadline]);

  if (!nextGoal) return null;

  return (
    <div className="bg-gradient-to-br from-[#1a1a24] to-[#12121a] rounded-2xl p-4 border border-[#ff6b35]/30">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">🎯</span>
        <h3 className="text-base font-semibold text-[#f8fafc]">Фокус</h3>
      </div>
      
      <div className="mb-3">
        <p className="text-sm text-[#64748b] mb-1">Цель</p>
        <p className="text-base font-medium text-[#ff6b35] truncate">{nextGoal.title}</p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {[
          { value: countdown.days, label: 'Дн' },
          { value: countdown.hours, label: 'Чс' },
          { value: countdown.minutes, label: 'Мин' },
          { value: countdown.seconds, label: 'Сек' },
        ].map((item) => (
          <div key={item.label} className="text-center p-2 bg-[#12121a] rounded-lg">
            <div className="text-xl font-bold text-[#f8fafc] tabular-nums font-mono">
              {item.value.toString().padStart(2, '0')}
            </div>
            <div className="text-xs text-[#64748b]">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
});

export { FocusGoalComponent as FocusGoal };