const MiniBarChart = ({ data = [], valueKey = "count", color = "bg-emerald-500" }) => {
  const maxValue = Math.max(...data.map((item) => Number(item[valueKey]) || 0), 1);

  return (
    <div className="space-y-4">
      <div className="flex h-48 items-end gap-3">
        {data.map((item) => {
          const value = Number(item[valueKey]) || 0;
          const height = `${Math.max(10, (value / maxValue) * 100)}%`;

          return (
            <div key={item.label} className="flex flex-1 flex-col items-center gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">{value}</span>
              <div className="flex h-full w-full items-end rounded-3xl bg-slate-100 p-1 dark:bg-slate-800/70">
                <div className={`w-full rounded-[1rem] ${color}`} style={{ height }} />
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MiniBarChart;
