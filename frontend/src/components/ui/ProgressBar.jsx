const ProgressBar = ({ value, label, color = "bg-sky-500" }) => (
  <div className="space-y-2">
    {label ? <div className="flex items-center justify-between text-sm"><span>{label}</span><span>{value}%</span></div> : null}
    <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800">
      <div className={`h-3 rounded-full ${color} transition-all`} style={{ width: `${value}%` }} />
    </div>
  </div>
);

export default ProgressBar;
