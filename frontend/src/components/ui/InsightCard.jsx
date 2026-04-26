const InsightCard = ({ label, value, detail }) => (
  <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/40">
    <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
    <h4 className="mt-2 text-2xl font-semibold">{value}</h4>
    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{detail}</p>
  </div>
);

export default InsightCard;
