const EmptyState = ({ title, description }) => (
  <div className="panel flex min-h-52 flex-col items-center justify-center text-center">
    <h3 className="text-xl font-semibold">{title}</h3>
    <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
  </div>
);

export default EmptyState;
