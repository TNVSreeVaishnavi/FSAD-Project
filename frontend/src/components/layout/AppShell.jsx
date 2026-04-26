import { BookOpen, LayoutDashboard, LogOut, Menu, Target, User } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import ThemeToggle from "../ui/ThemeToggle";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/books", label: "My Books", icon: BookOpen },
  { to: "/goals", label: "Goals", icon: Target },
  { to: "/profile", label: "Profile", icon: User }
];

const AppShell = ({ children }) => {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-7xl gap-6 px-4 py-4 md:px-6">
        <aside className={`${menuOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-4 left-4 z-40 w-72 rounded-[2rem] border border-white/20 bg-slate-950/95 p-5 text-white shadow-2xl transition-transform md:static md:translate-x-0`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-sky-300">Library</p>
              <h1 className="mt-2 text-2xl font-semibold">ShelfFlow</h1>
            </div>
            <button type="button" className="rounded-2xl border border-white/10 p-2 md:hidden" onClick={() => setMenuOpen(false)}>
              <Menu size={18} />
            </button>
          </div>

          <div className="mt-8 rounded-3xl bg-white/10 p-4">
            <p className="text-sm text-slate-300">Welcome back</p>
            <h2 className="mt-1 text-xl font-semibold">{user?.name}</h2>
            <p className="mt-2 text-sm text-slate-300">{user?.email}</p>
          </div>

          <nav className="mt-8 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                      isActive
                        ? "bg-sky-500 text-white shadow-glow"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <button type="button" onClick={logout} className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 transition hover:bg-white/10">
            <LogOut size={16} />
            Logout
          </button>

          <p className="mt-8 text-xs text-slate-400">Currently viewing: {pathname === "/" ? "Dashboard" : pathname.slice(1)}</p>
        </aside>

        <div className="flex-1">
          <header className="mb-6 flex items-center justify-between gap-4 rounded-[2rem] border border-white/40 bg-white/70 px-5 py-4 shadow-lg shadow-slate-200/50 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-black/20">
            <div className="flex items-center gap-3">
              <button type="button" className="rounded-2xl border border-slate-200 p-2 dark:border-slate-700 md:hidden" onClick={() => setMenuOpen(true)}>
                <Menu size={18} />
              </button>
              <div>
                <h2 className="text-xl font-semibold">Personal Book Library</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Organize titles, track progress, and stay on top of reading goals.</p>
              </div>
            </div>
            <ThemeToggle />
          </header>

          {children}
        </div>
      </div>
    </div>
  );
};

export default AppShell;
