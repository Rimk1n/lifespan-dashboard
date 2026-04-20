import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { differenceInYears, differenceInMonths, differenceInDays, differenceInWeeks, differenceInSeconds, addYears } from 'date-fns';

export interface Goal {
  id: string;
  title: string;
  deadline: string;
  completed: boolean;
  createdAt: string;
}

export interface Profile {
  id: string;
  name: string;
  birthDate: string;
  lifeExpectancy: number;
}

interface LifeState {
  profiles: Profile[];
  activeProfileId: string | null;
  goals: Goal[];
  theme: 'calm' | 'intense';
  currentTime: Date;
  
  addProfile: (name: string, birthDate: string, lifeExpectancy: number) => void;
  updateProfile: (id: string, name: string, birthDate: string, lifeExpectancy: number) => void;
  deleteProfile: (id: string) => void;
  setActiveProfile: (id: string) => void;
  
  addGoal: (title: string, deadline: string) => void;
  toggleGoal: (id: string) => void;
  deleteGoal: (id: string) => void;
  setTheme: (theme: 'calm' | 'intense') => void;
  updateCurrentTime: () => void;
  
  getAge: () => { years: number; months: number; days: number };
  getRemainingTime: () => { years: number; weeks: number; days: number };
  getLifePercentage: () => number;
  getTotalWeeks: () => number;
  getLivedWeeks: () => number;
}

const MOTIVATIONAL_PHRASES = [
  "Время ограничено — используй его с умом",
  "Каждая секунда — это возможность",
  "Сегодня — единственный день, который у тебя есть",
  "Не откладывай на потом то, что можешь сделать сейчас",
  "Твоя жизнь — это твой выбор",
  "Действуй, пока есть время",
  "Мечты не ждут — начни сегодня",
  "Время — самый ценный ресурс",
  "Создавай воспоминания, а не оправдания",
  "Живи так, чтобы не жалеть о прожитом",
];

export const getRandomPhrase = () => MOTIVATIONAL_PHRASES[Math.floor(Math.random() * MOTIVATIONAL_PHRASES.length)];

export const useLifeStore = create<LifeState>()(
  persist(
    (set, get) => ({
      profiles: [],
      activeProfileId: null,
      goals: [],
      theme: 'intense',
      currentTime: new Date(),

      addProfile: (name, birthDate, lifeExpectancy) => set((state) => {
        const newProfile: Profile = {
          id: Date.now().toString(),
          name,
          birthDate,
          lifeExpectancy,
        };
        return {
          profiles: [...state.profiles, newProfile],
          activeProfileId: newProfile.id,
        };
      }),
      
      updateProfile: (id, name, birthDate, lifeExpectancy) => set((state) => ({
        profiles: state.profiles.map(p => 
          p.id === id ? { ...p, name, birthDate, lifeExpectancy } : p
        ),
      })),
      
      deleteProfile: (id) => set((state) => {
        const newProfiles = state.profiles.filter(p => p.id !== id);
        const newActiveId = state.activeProfileId === id 
          ? (newProfiles.length > 0 ? newProfiles[0].id : null)
          : state.activeProfileId;
        return {
          profiles: newProfiles,
          activeProfileId: newActiveId,
        };
      }),
      
      setActiveProfile: (id) => set({ activeProfileId: id }),
      
      addGoal: (title, deadline) => set((state) => ({
        goals: [...state.goals, {
          id: Date.now().toString(),
          title,
          deadline,
          completed: false,
          createdAt: new Date().toISOString(),
        }]
      })),
      
      toggleGoal: (id) => set((state) => ({
        goals: state.goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g)
      })),
      
      deleteGoal: (id) => set((state) => ({
        goals: state.goals.filter(g => g.id !== id)
      })),
      
      setTheme: (theme) => set({ theme }),
      
      updateCurrentTime: () => set({ currentTime: new Date() }),

      getAge: () => {
        const { profiles, activeProfileId } = get();
        const profile = profiles.find(p => p.id === activeProfileId);
        if (!profile) return { years: 0, months: 0, days: 0 };
        
        const birth = new Date(profile.birthDate);
        const now = new Date();
        
        return {
          years: differenceInYears(now, birth),
          months: differenceInMonths(now, birth) % 12,
          days: differenceInDays(now, birth) % 30,
        };
      },

      getRemainingTime: () => {
        const { profiles, activeProfileId } = get();
        const profile = profiles.find(p => p.id === activeProfileId);
        if (!profile) return { years: 0, weeks: 0, days: 0 };
        
        const birth = new Date(profile.birthDate);
        const endDate = addYears(birth, profile.lifeExpectancy);
        const now = new Date();
        
        const years = Math.max(0, differenceInYears(endDate, now));
        const weeks = Math.max(0, differenceInWeeks(endDate, now) % 52);
        const days = Math.max(0, differenceInDays(endDate, now) % 365);
        
        return { years, weeks, days };
      },

      getLifePercentage: () => {
        const { profiles, activeProfileId } = get();
        const profile = profiles.find(p => p.id === activeProfileId);
        if (!profile) return 0;
        
        const birth = new Date(profile.birthDate);
        const endDate = addYears(birth, profile.lifeExpectancy);
        const now = new Date();
        
        const totalSeconds = differenceInSeconds(endDate, birth);
        const livedSeconds = differenceInSeconds(now, birth);
        
        if (totalSeconds <= 0) return 100;
        return Math.min(100, Math.max(0, (livedSeconds / totalSeconds) * 100));
      },

      getTotalWeeks: () => {
        const { profiles, activeProfileId } = get();
        const profile = profiles.find(p => p.id === activeProfileId);
        if (!profile) return 0;
        return profile.lifeExpectancy * 52;
      },

      getLivedWeeks: () => {
        const { profiles, activeProfileId } = get();
        const profile = profiles.find(p => p.id === activeProfileId);
        if (!profile) return 0;
        
        const birth = new Date(profile.birthDate);
        const endDate = addYears(birth, profile.lifeExpectancy);
        const now = new Date();
        
        return Math.min(differenceInWeeks(now, birth), differenceInWeeks(endDate, birth));
      },
    }),
    {
      name: 'lifespan-dashboard-storage',
    }
  )
);