import { useEffect, useState, memo, useMemo } from 'react';
import { getDayOfYear, getDate } from 'date-fns';

const TimeStatsComponent = memo(function TimeStats() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const stats = useMemo(() => {
    const year = now.getFullYear();
    const month = now.getMonth();
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const currentDayOfYear = getDayOfYear(now);
    const totalDaysInYear = year === 2026 ? 366 : 365;
    const yearProgress = (currentDayOfYear / totalDaysInYear) * 100;
    const currentDayOfMonth = getDate(now);
    const monthProgress = (currentDayOfMonth / totalDaysInMonth) * 100;
    const dayOfWeek = now.getDay();
    const weekProgress = ((dayOfWeek === 0 ? 7 : dayOfWeek) / 7) * 100;
    const dayName = ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'][dayOfWeek === 0 ? 7 : dayOfWeek];

    return { yearProgress, monthProgress, weekProgress, dayName };
  }, [now.getTime()]);

  const timeString = useMemo(() => {
    return now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }, [now]);

  return (
    <div className="bg-[#1a1a24] rounded-2xl p-4 border border-[#2e2e3a]">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-base font-semibold text-[#f8fafc]">Время сейчас</h3>
        <div className="text-right">
          <div className="text-xl font-bold text-[#a855f7] tabular-nums font-mono">{timeString}</div>
        </div>
      </div>

      <div className="space-y-3">
        <ProgressBar label="Год" progress={stats.yearProgress} />
        <ProgressBar label="Месяц" progress={stats.monthProgress} />
        <ProgressBar label="Неделя" progress={stats.weekProgress} />
      </div>

      <div className="flex justify-between text-center mt-3 pt-3 border-t border-[#2e2e3a] text-xs text-[#94a3b8]">
        <span>{now.getDate()}</span>
        <span>{now.getMonth() + 1}</span>
        <span>{now.getFullYear()}</span>
        <span>{stats.dayName}</span>
      </div>
    </div>
  );
});

const ProgressBar = memo(function ProgressBar({ label, progress }: { label: string; progress: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs text-[#64748b] mb-1">
        <span>{label}</span>
        <span>{progress.toFixed(0)}%</span>
      </div>
      <div className="h-1.5 bg-[#12121a] rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[#a855f7] to-[#ec4899]"
          style={{ width: `${Math.min(100, progress)}%` }}
        />
      </div>
    </div>
  );
});

export { TimeStatsComponent as TimeStats };