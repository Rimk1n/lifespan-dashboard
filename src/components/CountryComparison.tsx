import { useState, useEffect, useMemo } from 'react';
import { useLifeStore } from '../store/lifeStore';
import { motion } from 'framer-motion';

interface CountryData {
  country: string;
  life_expectancy: number;
}

const FALLBACK_DATA: CountryData[] = [
  { country: 'World Average', life_expectancy: 73.4 },
  { country: 'Kazakhstan', life_expectancy: 74.4 },
  { country: 'USA', life_expectancy: 77.3 },
  { country: 'Germany', life_expectancy: 81.6 },
  { country: 'Japan', life_expectancy: 84.8 },
  { country: 'Russia', life_expectancy: 71.6 },
  { country: 'China', life_expectancy: 78.6 },
  { country: 'India', life_expectancy: 70.1 },
  { country: 'Brazil', life_expectancy: 74.0 },
  { country: 'UK', life_expectancy: 81.3 },
  { country: 'France', life_expectancy: 82.5 },
  { country: 'Canada', life_expectancy: 82.8 },
  { country: 'Australia', life_expectancy: 83.3 },
  { country: 'Spain', life_expectancy: 83.5 },
  { country: 'Italy', life_expectancy: 83.6 },
  { country: 'Sweden', life_expectancy: 83.5 },
  { country: 'Norway', life_expectancy: 83.2 },
  { country: 'Switzerland', life_expectancy: 84.0 },
  { country: 'Singapore', life_expectancy: 84.1 },
  { country: 'South Korea', life_expectancy: 84.1 },
  { country: 'Turkey', life_expectancy: 78.5 },
  { country: 'Poland', life_expectancy: 77.7 },
  { country: 'Ukraine', life_expectancy: 71.3 },
  { country: 'Belarus', life_expectancy: 73.2 },
  { country: 'Uzbekistan', life_expectancy: 73.8 },
];

export function CountryComparison() {
  const { profiles, activeProfileId } = useLifeStore();
  const activeProfile = profiles.find(p => p.id === activeProfileId);
  const lifeExpectancy = activeProfile?.lifeExpectancy ?? 80;
  const birthDate = activeProfile?.birthDate ?? null;
  const [countries, setCountries] = useState<CountryData[]>(FALLBACK_DATA);
  const [selectedCountry, setSelectedCountry] = useState<string>('World Average');
  const [loading, setLoading] = useState(false);

  const userLifeExpectancy = lifeExpectancy;

  const comparison = useMemo(() => {
    const country = countries.find(c => c.country === selectedCountry);
    if (!country) return null;
    
    const diff = userLifeExpectancy - country.life_expectancy;
    const percentage = (userLifeExpectancy / country.life_expectancy) * 100;
    
    return {
      diff,
      percentage,
      countryExpectancy: country.life_expectancy,
      isHigher: diff > 0,
    };
  }, [selectedCountry, userLifeExpectancy, countries]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch('http://localhost:3001/api/stats/life-expectancy');
        if (res.ok) {
          const data = await res.json();
          setCountries(data);
        }
      } catch (err) {
        console.log('Using fallback data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (!birthDate) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-[#1a1a24] rounded-2xl p-6 border border-[#2e2e3a]"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-[#f8fafc]">Сравнение с миром</h3>
        {loading && <span className="text-xs text-[#64748b]">Загрузка...</span>}
      </div>

      <div className="mb-6">
        <label className="block text-sm text-[#64748b] mb-2">Выбери страну для сравнения:</label>
        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="w-full px-4 py-2 bg-[#12121a] border border-[#2e2e3a] rounded-lg 
                     text-[#f8fafc] focus:outline-none focus:border-[#a855f7]"
        >
          {countries.map((c) => (
            <option key={c.country} value={c.country}>
              {c.country} ({c.life_expectancy} лет)
            </option>
          ))}
        </select>
      </div>

      {comparison && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#a855f7]">{userLifeExpectancy}</div>
              <div className="text-xs text-[#64748b]">Твоя ожидаемая</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${comparison.isHigher ? 'text-green-400' : 'text-red-400'}`}>
                {comparison.isHigher ? '+' : ''}{comparison.diff.toFixed(1)}
              </div>
              <div className="text-xs text-[#64748b]">лет</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#ff6b35]">{comparison.countryExpectancy}</div>
              <div className="text-xs text-[#64748b]">{selectedCountry}</div>
            </div>
          </div>

          <div className="relative h-6 bg-[#12121a] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, comparison.percentage)}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`absolute top-0 left-0 h-full rounded-full ${
                comparison.isHigher 
                  ? 'bg-gradient-to-r from-green-500 to-green-400' 
                  : 'bg-gradient-to-r from-red-500 to-red-400'
              }`}
            />
            <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
              {comparison.percentage.toFixed(1)}% от среднего
            </div>
          </div>

          <p className={`text-center text-sm ${
            comparison.isHigher ? 'text-green-400' : 'text-yellow-400'
          }`}>
            {comparison.isHigher 
              ? `Ты планируешь жить дольше среднего ${selectedCountry === 'World Average' ? 'в мире' : `в ${selectedCountry}`} на ${comparison.diff.toFixed(1)} лет`
              : `Ты планируешь жить на ${Math.abs(comparison.diff).toFixed(1)} лет меньше среднего ${selectedCountry === 'World Average' ? 'по миру' : `по ${selectedCountry}`}`
            }
          </p>
        </div>
      )}
    </motion.div>
  );
}
