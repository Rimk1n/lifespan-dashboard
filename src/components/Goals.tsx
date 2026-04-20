import { useState } from 'react';
import { useLifeStore } from '../store/lifeStore';
import { motion, AnimatePresence } from 'framer-motion';
import { differenceInDays, differenceInWeeks, differenceInMonths, differenceInYears, parseISO } from 'date-fns';

function GoalItem({ title, deadline, completed, onToggle, onDelete }: {
  title: string;
  deadline: string;
  completed: boolean;
  onToggle: () => void;
  onDelete: () => void;
}) {
  const daysLeft = differenceInDays(parseISO(deadline), new Date());
  
  const getTimeLeft = () => {
    if (daysLeft < 0) return 'Просрочено';
    if (daysLeft === 0) return 'Сегодня';
    if (daysLeft < 7) return `${daysLeft} дн`;
    if (daysLeft < 30) return `${differenceInWeeks(parseISO(deadline), new Date())} нед`;
    if (daysLeft < 365) return `${differenceInMonths(parseISO(deadline), new Date())} мес`;
    return `${differenceInYears(parseISO(deadline), new Date())} лет`;
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`flex items-center gap-3 p-4 rounded-xl border transition-all
                  ${completed 
                    ? 'bg-[#12121a] border-[#2e2e3a] opacity-60' 
                    : 'bg-[#1a1a24] border-[#2e2e3a] hover:border-[#ff6b35]/50'}`}
    >
      <button
        onClick={onToggle}
        className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center
                    transition-all ${completed 
                      ? 'bg-green-500 border-green-500' 
                      : 'border-[#64748b] hover:border-[#ff6b35]'}`}
      >
        {completed && (
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>
      
      <div className="flex-1 min-w-0">
        <p className={`font-medium truncate ${completed ? 'line-through text-[#64748b]' : 'text-[#f8fafc]'}`}>
          {title}
        </p>
        <p className={`text-xs ${daysLeft < 0 ? 'text-red-400' : daysLeft < 7 ? 'text-[#ff6b35]' : 'text-[#64748b]'}`}>
          {getTimeLeft()}
        </p>
      </div>
      
      <button
        onClick={onDelete}
        className="text-[#64748b] hover:text-red-400 transition-colors p-1"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </motion.div>
  );
}

export function Goals() {
  const { goals, addGoal, toggleGoal, deleteGoal, profiles, activeProfileId } = useLifeStore();
  const activeProfile = profiles.find(p => p.id === activeProfileId);
  const birthDate = activeProfile?.birthDate;
  const lifeExpectancy = activeProfile?.lifeExpectancy ?? 80;
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDeadline, setNewGoalDeadline] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoalTitle && newGoalDeadline) {
      addGoal(newGoalTitle, newGoalDeadline);
      setNewGoalTitle('');
      setNewGoalDeadline('');
      setShowForm(false);
    }
  };

  const maxDeadline = birthDate 
    ? new Date(new Date(birthDate).getTime() + lifeExpectancy * 365.25 * 24 * 60 * 60 * 1000)
        .toISOString().split('T')[0]
    : '';

  const incompleteGoals = goals.filter(g => !g.completed);
  const completedGoals = goals.filter(g => g.completed);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-[#1a1a24] rounded-2xl p-6 border border-[#2e2e3a]"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-[#f8fafc]">Цели и задачи</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="text-[#ff6b35] hover:text-[#ff8c5a] text-sm font-medium transition-colors"
        >
          {showForm ? 'Отмена' : '+ Добавить'}
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAddGoal}
            className="mb-4 space-y-3 overflow-hidden"
          >
            <input
              type="text"
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              placeholder="Название цели"
              className="w-full px-4 py-2 bg-[#12121a] border border-[#2e2e3a] rounded-lg 
                         text-[#f8fafc] placeholder-[#64748b] focus:outline-none 
                         focus:border-[#ff6b35]"
            />
            <input
              type="date"
              value={newGoalDeadline}
              onChange={(e) => setNewGoalDeadline(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              max={maxDeadline}
              className="w-full px-4 py-2 bg-[#12121a] border border-[#2e2e3a] rounded-lg 
                         text-[#f8fafc] focus:outline-none focus:border-[#ff6b35]"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-2 bg-[#ff6b35] rounded-lg font-medium text-white
                         hover:bg-[#ff8c5a] transition-colors"
            >
              Добавить цель
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-2 max-h-[300px] overflow-y-auto">
        <AnimatePresence>
          {incompleteGoals.map(goal => (
            <GoalItem
              key={goal.id}
              {...goal}
              onToggle={() => toggleGoal(goal.id)}
              onDelete={() => deleteGoal(goal.id)}
            />
          ))}
        </AnimatePresence>
        
        {completedGoals.length > 0 && (
          <>
            <div className="text-xs text-[#64748b] mt-4 mb-2">Выполнено ({completedGoals.length})</div>
            <AnimatePresence>
              {completedGoals.map(goal => (
                <GoalItem
                  key={goal.id}
                  {...goal}
                  onToggle={() => toggleGoal(goal.id)}
                  onDelete={() => deleteGoal(goal.id)}
                />
              ))}
            </AnimatePresence>
          </>
        )}

        {goals.length === 0 && (
          <p className="text-center text-[#64748b] py-8">
            Добавь свои цели, чтобы отслеживать их
          </p>
        )}
      </div>
    </motion.div>
  );
}
