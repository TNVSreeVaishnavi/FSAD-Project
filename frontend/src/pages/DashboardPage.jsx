import { useEffect, useState } from "react";
import api from "../api/client";
import StatCard from "../components/ui/StatCard";
import ProgressBar from "../components/ui/ProgressBar";
import EmptyState from "../components/ui/EmptyState";
import MiniAreaChart from "../components/ui/MiniAreaChart";
import MiniBarChart from "../components/ui/MiniBarChart";
import InsightCard from "../components/ui/InsightCard";
import StreakCard from "../components/ui/StreakCard";
import BookCover from "../components/ui/BookCover";
import { percentage } from "../utils/formatters";

const DashboardPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const { data } = await api.get("/dashboard");
        setAnalytics(data.analytics);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <div className="panel">Loading dashboard...</div>;
  }

  if (!analytics) {
    return <EmptyState title="Dashboard unavailable" description="We could not load your analytics right now." />;
  }

  const yearlyBookProgress = analytics.yearlyGoal
    ? percentage(analytics.yearlyGoal.progressBooks, analytics.yearlyGoal.targetBooks)
    : 0;
  const yearlyPageProgress = analytics.yearlyGoal
    ? percentage(analytics.yearlyGoal.progressPages, analytics.yearlyGoal.targetPages)
    : 0;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Books" value={analytics.totalBooks} hint="Everything in your personal collection" />
        <StatCard label="Completed" value={analytics.completedBooks} hint={`${analytics.completionRate}% completion rate`} accent="from-emerald-500 to-teal-400" />
        <StatCard label="Currently Reading" value={analytics.currentlyReading} hint="Books with active progress" accent="from-amber-500 to-orange-400" />
        <StatCard label="Pages Read" value={analytics.pagesRead} hint={`${analytics.totalPages} pages tracked overall`} accent="from-fuchsia-500 to-pink-400" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="panel">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">Monthly Reading Trend</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Pages tracked across the last six months.</p>
            </div>
            <div className="rounded-2xl bg-sky-100 px-4 py-2 text-sm font-medium text-sky-700 dark:bg-sky-950/40 dark:text-sky-300">
              Avg {analytics.readingPace} pages/mo
            </div>
          </div>
          <MiniAreaChart data={analytics.monthlyTrend} valueKey="pages" />
        </div>

        <StreakCard streak={analytics.readingStreak} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="panel">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">Yearly Reading Goals</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Measure books and pages against your current target.</p>
            </div>
          </div>

          {analytics.yearlyGoal ? (
            <div className="space-y-6">
              <ProgressBar value={yearlyBookProgress} label={`Books ${analytics.yearlyGoal.progressBooks}/${analytics.yearlyGoal.targetBooks}`} />
              <ProgressBar value={yearlyPageProgress} label={`Pages ${analytics.yearlyGoal.progressPages}/${analytics.yearlyGoal.targetPages}`} color="bg-emerald-500" />
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">Set a reading goal from the Goals page to start tracking yearly progress.</p>
          )}
        </div>

        <div className="panel">
          <h3 className="text-xl font-semibold">Completed Books by Month</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">A quick view of your finish-line momentum.</p>
          <div className="mt-5">
            <MiniBarChart
              data={analytics.monthlyTrend.map((item) => ({ label: item.label, count: item.books }))}
              valueKey="count"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {analytics.highlights.map((item) => (
          <InsightCard key={item.label} {...item} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="panel">
          <h3 className="text-xl font-semibold">Progress Snapshot</h3>
          <div className="mt-5 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>Average pages per finished book</span>
                <span>{analytics.averagePagesPerBook}</span>
              </div>
              <ProgressBar value={percentage(analytics.averagePagesPerBook, 500)} color="bg-violet-500" />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>Average tracked pages per title</span>
                <span>{analytics.averageCompletionProgress}</span>
              </div>
              <ProgressBar value={percentage(analytics.averageCompletionProgress, 400)} color="bg-amber-500" />
            </div>
            {Object.entries(analytics.statusBreakdown).map(([status, count]) => (
              <div key={status}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="capitalize">{status}</span>
                  <span>{count}</span>
                </div>
                <ProgressBar value={percentage(count, analytics.totalBooks)} color="bg-sky-500" />
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <h3 className="text-xl font-semibold">Top Genres</h3>
          <div className="mt-5 space-y-4">
            {analytics.topGenres.length ? (
              analytics.topGenres.map((genre) => (
                <div key={genre.name} className="flex items-center justify-between rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-800/80">
                  <span>{genre.name}</span>
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-sm text-white dark:bg-sky-500">{genre.count}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">Add a few books to reveal your most-read genres.</p>
            )}
          </div>
        </div>

        <div className="panel">
          <h3 className="text-xl font-semibold">Recent Activity</h3>
          <div className="mt-5 space-y-3">
            {analytics.recentBooks.length ? (
              analytics.recentBooks.map((book) => (
                <div key={book.id} className="rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <BookCover book={book} className="h-14 w-10 rounded-xl object-cover" />
                      <div>
                        <h4 className="font-medium">{book.title}</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{book.author}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs capitalize dark:bg-slate-800">{book.status}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">Your recent updates will appear here once you start adding books.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
