export const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(
        new Date(value)
      )
    : "N/A";

export const percentage = (current, total) => {
  if (!total) return 0;
  return Math.min(100, Math.round((current / total) * 100));
};
