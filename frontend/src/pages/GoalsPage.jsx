import { useEffect, useState } from "react";
import api from "../api/client";
import ProgressBar from "../components/ui/ProgressBar";
import { percentage } from "../utils/formatters";

const GoalsPage = () => {
  const [goals, setGoals] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [form, setForm] = useState({
    year: new Date().getFullYear(),
    targetBooks: 12,
    targetPages: 3000
  });

  const loadData = async () => {
    const [{ data: goalData }, { data: dashboardData }] = await Promise.all([
      api.get("/goals"),
      api.get("/dashboard")
    ]);
    setGoals(goalData.goals);
    setAnalytics(dashboardData.analytics);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    await api.post("/goals", form);
    loadData();
  };

  const currentGoal = analytics?.yearlyGoal;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={handleSubmit} className="panel space-y-4">
          <div>
            <h3 className="text-xl font-semibold">Reading Goals</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Set or update annual goals for books and total pages.</p>
          </div>

          <input className="input" type="number" value={form.year} onChange={(event) => setForm((current) => ({ ...current, year: Number(event.target.value) }))} />
          <input className="input" type="number" min="1" value={form.targetBooks} onChange={(event) => setForm((current) => ({ ...current, targetBooks: Number(event.target.value) }))} placeholder="Target books" />
          <input className="input" type="number" min="1" value={form.targetPages} onChange={(event) => setForm((current) => ({ ...current, targetPages: Number(event.target.value) }))} placeholder="Target pages" />
          <button type="submit" className="button-primary w-full">Save Goal</button>
        </form>

        <div className="panel">
          <h3 className="text-xl font-semibold">Current Year Progress</h3>
          {currentGoal ? (
            <div className="mt-5 space-y-6">
              <ProgressBar
                value={percentage(currentGoal.progressBooks, currentGoal.targetBooks)}
                label={`Books ${currentGoal.progressBooks}/${currentGoal.targetBooks}`}
              />
              <ProgressBar
                value={percentage(currentGoal.progressPages, currentGoal.targetPages)}
                label={`Pages ${currentGoal.progressPages}/${currentGoal.targetPages}`}
                color="bg-emerald-500"
              />
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">No goal exists for this year yet. Use the form to create one.</p>
          )}
        </div>
      </div>

      <div className="panel">
        <h3 className="text-xl font-semibold">Goal History</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {goals.map((goal) => (
            <div key={goal.id} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400">{goal.year}</p>
              <h4 className="mt-2 text-lg font-semibold">{goal.targetBooks} books</h4>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{goal.targetPages} pages target</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GoalsPage;
