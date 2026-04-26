import { Flame, TimerReset } from "lucide-react";

const StreakCard = ({ streak }) => (
  <div className="panel bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 text-white">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-white/80">Reading Streak</p>
        <h3 className="mt-3 text-4xl font-semibold">{streak.current} days</h3>
        <p className="mt-2 text-sm text-white/85">Best streak: {streak.best} days</p>
      </div>
      <div className="rounded-3xl bg-white/15 p-3">
        <Flame size={28} />
      </div>
    </div>

    <div className="mt-6 grid grid-cols-7 gap-2">
      {streak.last7Days.map((day) => (
        <div key={day.label} className="rounded-2xl bg-white/12 p-3 text-center">
          <p className="text-xs text-white/75">{day.label}</p>
          <p className="mt-2 text-lg font-semibold">{day.minutes}</p>
          <p className="text-[11px] text-white/75">min</p>
        </div>
      ))}
    </div>

    <div className="mt-5 flex items-center gap-2 text-sm text-white/85">
      <TimerReset size={16} />
      {streak.thisWeekMinutes} focused minutes over the past week
    </div>
  </div>
);

export default StreakCard;
