const MiniAreaChart = ({ data = [], color = "#0ea5e9", valueKey = "pages" }) => {
  if (!data.length) {
    return <div className="h-48 rounded-3xl bg-slate-100 dark:bg-slate-800/70" />;
  }

  const width = 360;
  const height = 180;
  const padding = 20;
  const maxValue = Math.max(...data.map((item) => Number(item[valueKey]) || 0), 1);
  const stepX = (width - padding * 2) / Math.max(data.length - 1, 1);

  const points = data.map((item, index) => {
    const x = padding + index * stepX;
    const y = height - padding - ((Number(item[valueKey]) || 0) / maxValue) * (height - padding * 2);
    return [x, y];
  });

  const linePath = points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
  const areaPath = `${linePath} L ${padding + stepX * (data.length - 1)} ${height - padding} L ${padding} ${height - padding} Z`;

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-48 w-full overflow-visible">
        <defs>
          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#areaGradient)" />
        <path d={linePath} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {points.map(([x, y], index) => (
          <circle key={data[index].label} cx={x} cy={y} r="4.5" fill="white" stroke={color} strokeWidth="3" />
        ))}
      </svg>

      <div className="grid grid-cols-6 gap-2 text-center text-xs text-slate-500 dark:text-slate-400">
        {data.map((item) => (
          <span key={item.label}>{item.label}</span>
        ))}
      </div>
    </div>
  );
};

export default MiniAreaChart;
