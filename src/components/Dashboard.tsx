import { useLifeStore, getRandomPhrase } from '../store/lifeStore';
import { memo, useState } from 'react';

const DashboardComponent = memo(function Dashboard() {
  const { getAge, getRemainingTime, getLifePercentage } = useLifeStore();
  const [phrase] = useState(() => getRandomPhrase());

  const age = getAge();
  const remaining = getRemainingTime();
  const percentage = getLifePercentage();

  return (
    <div className="h-full overflow-auto">
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Прожито" value={`${percentage.toFixed(1)}%`} color="from-[#a855f7] to-[#ec4899]" />
        <StatCard label="Возраст" value={`${age.years} лет`} subValue={`${age.months} мес`} />
        <StatCard label="Осталось" value={`${remaining.years} лет`} subValue={`${remaining.weeks} нед`} />
        <StatCard label="Недель" value={`${remaining.weeks + remaining.years * 52}`} subValue="осталось" />
      </div>
      
      <div className="mt-3 p-3 bg-[#12121a] rounded-xl border border-[#2e2e3a]">
        <p className="text-sm text-[#94a3b8] italic">"{phrase}"</p>
      </div>
    </div>
  );
});

const StatCard = memo(function StatCard({ 
  label, 
  value, 
  subValue, 
  color 
}: { 
  label: string; 
  value: string; 
  subValue?: string;
  color?: string;
}) {
  return (
    <div className="bg-[#1a1a24] rounded-xl p-3 border border-[#2e2e3a]">
      <div className="text-xs text-[#64748b] mb-1">{label}</div>
      <div className={`text-xl font-bold text-[#f8fafc] ${color ? 'bg-gradient-to-r ' + color + ' bg-clip-text text-transparent' : ''}`}>
        {value}
      </div>
      {subValue && <div className="text-xs text-[#64748b]">{subValue}</div>}
    </div>
  );
});

export { DashboardComponent as Dashboard };