import { useLifeStore } from "./store/lifeStore";
import { memo } from "react";
import {
  InputForm,
  Goals,
  ThemeToggle,
  ProfileSelector,
  DraggableWidget,
} from "./components";
import { Dashboard } from "./components/Dashboard";
import { TimeStats } from "./components/TimeStats";
import { WeeksGrid } from "./components/WeeksGrid";
import { CountryComparison } from "./components/CountryComparison";
import { FocusGoal } from "./components/FocusGoal";
import { Timer } from "./components/Timer";

const DashboardMemo = memo(Dashboard);
const TimerMemo = memo(Timer);
const TimeStatsMemo = memo(TimeStats);
const WeeksGridMemo = memo(WeeksGrid);
const CountryMemo = memo(CountryComparison);
const FocusGoalMemo = memo(FocusGoal);
const GoalsMemo = memo(Goals);

function App() {
  const { profiles } = useLifeStore();
  const hasProfile = profiles.length > 0;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#f8fafc]">
      <div className="max-w-[2400px] mx-auto p-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div>
            <h1
              className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#ff6b35] via-[#ef4444] to-[#a855f7] 
                           bg-clip-text text-transparent"
            >
              Lifespan Dashboard
            </h1>
            <p className="text-[#64748b] mt-1">Осознай ценность времени</p>
          </div>
          <ThemeToggle />
        </div>

        {!hasProfile ? (
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-[#f8fafc] mb-2">
                Добро пожаловать
              </h2>
              <p className="text-[#64748b]">
                Создай профиль, чтобы увидеть, сколько времени у тебя осталось
              </p>
            </div>
            <InputForm />
          </div>
        ) : (
          <div className="relative w-full" style={{ minHeight: "1200px" }}>
            <div className="mb-4 w-full">
              <ProfileSelector />
            </div>

            <DraggableWidget
              title="Статистика"
              defaultWidth={420}
              defaultHeight={320}
              defaultPosition={{ x: 20, y: 20 }}
            >
              <DashboardMemo />
            </DraggableWidget>

            <DraggableWidget
              title="Обратный отсчёт"
              defaultWidth={420}
              defaultHeight={320}
              defaultPosition={{ x: 460, y: 20 }}
            >
              <TimerMemo />
            </DraggableWidget>

            <DraggableWidget
              title="Время сейчас"
              defaultWidth={420}
              defaultHeight={320}
              defaultPosition={{ x: 900, y: 20 }}
            >
              <TimeStatsMemo />
            </DraggableWidget>

            <DraggableWidget
              title="Фокус"
              defaultWidth={420}
              defaultHeight={300}
              defaultPosition={{ x: 20, y: 360 }}
            >
              <FocusGoalMemo />
            </DraggableWidget>

            <DraggableWidget
              title="Жизнь в неделях"
              defaultWidth={680}
              defaultHeight={450}
              defaultPosition={{ x: 460, y: 360 }}
            >
              <WeeksGridMemo />
            </DraggableWidget>

            <DraggableWidget
              title="Сравнение с миром"
              defaultWidth={420}
              defaultHeight={350}
              defaultPosition={{ x: 1160, y: 20 }}
            >
              <CountryMemo />
            </DraggableWidget>
          </div>
        )}

        {hasProfile && (
          <div className="mt-4">
            <GoalsMemo />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;