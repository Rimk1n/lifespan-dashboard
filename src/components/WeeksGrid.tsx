import { useLifeStore } from '../store/lifeStore';
import { memo, useMemo } from 'react';

const WeeksGridComponent = memo(function WeeksGrid() {
  const { getTotalWeeks, getLivedWeeks, theme, profiles, activeProfileId } = useLifeStore();
  const activeProfile = profiles.find(p => p.id === activeProfileId);
  const birthDate = activeProfile?.birthDate;
  
  const totalWeeks = getTotalWeeks();
  const livedWeeks = getLivedWeeks();

  if (!birthDate || totalWeeks === 0) return null;

  const data = useMemo(() => {
    const weeks: number[] = [];
    const cellColors: string[] = [];
    const rows = Math.ceil(totalWeeks / 52);
    
    for (let i = 0; i < totalWeeks; i++) {
      const isLived = i < livedWeeks;
      let color = 'bg-[#2e2e3a]';
      if (isLived && theme === 'intense') {
        const progress = i / livedWeeks;
        if (progress < 0.25) color = 'bg-[#a855f7]';
        else if (progress < 0.5) color = 'bg-[#ec4899]';
        else if (progress < 0.75) color = 'bg-[#ff6b35]';
        else color = 'bg-[#ef4444]';
      } else if (isLived) {
        color = 'bg-[#a855f7]';
      }
      weeks.push(i);
      cellColors.push(color);
    }
    
    return { weeks, cellColors, rows };
  }, [totalWeeks, livedWeeks, theme]);

  const percent = ((livedWeeks / totalWeeks) * 100).toFixed(1);

  return (
    <div className="h-full overflow-auto">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-base font-semibold text-[#f8fafc]">Жизнь в неделях</h3>
        <span className="text-xs text-[#64748b]">{livedWeeks} / {totalWeeks} ({percent}%)</span>
      </div>
      
      <div className="flex gap-1">
        <div className="flex flex-col gap-[2px] text-xs text-[#64748b] pr-2">
          {Array.from({ length: data.rows }, (_, i) => (
            <span key={i} className="h-[10px] leading-[10px] w-6 text-right">
              {i % 5 === 0 ? Math.floor(totalWeeks / 52) - i : ''}
            </span>
          ))}
        </div>
        
        <div 
          className="grid gap-[2px]"
          style={{ 
            gridTemplateColumns: 'repeat(52, 10px)',
            gridTemplateRows: `repeat(${data.rows}, 10px)`,
          }}
        >
          {data.weeks.map((week) => (
            <div
              key={week}
              className={`w-[10px] h-[10px] rounded-sm ${data.cellColors[week]}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
});

export { WeeksGridComponent as WeeksGrid };