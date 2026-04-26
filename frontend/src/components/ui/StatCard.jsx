const StatCard = ({ label, value, hint, accent = "from-sky-500 to-cyan-400" }) => (
  <div className="panel overflow-hidden">
    <div className={`mb-4 h-2 w-full rounded-full bg-gradient-to-r ${accent}`} />
    <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
    <h3 className="mt-2 text-3xl font-semibold">{value}</h3>
    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{hint}</p>
  </div>
);

export default StatCard;
