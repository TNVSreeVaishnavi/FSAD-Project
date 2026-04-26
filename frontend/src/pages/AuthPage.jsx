import { BookOpenText } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const AuthPage = ({ mode = "login" }) => {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isRegister) {
        await register(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
      navigate("/");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/20 bg-white/60 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hidden bg-slate-950 bg-hero-grid p-10 text-white lg:block">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="mb-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500">
              <BookOpenText size={28} />
            </div>
            <h1 className="text-4xl font-semibold leading-tight">Track every chapter, goal, and finished book in one place.</h1>
            <p className="mt-6 max-w-lg text-slate-300">
              ShelfFlow gives you a clean personal dashboard for your collection, current reads, yearly goals, and reading habits.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-sky-500">{isRegister ? "Create account" : "Welcome back"}</p>
          <h2 className="mt-3 text-3xl font-semibold">{isRegister ? "Start your digital bookshelf" : "Sign in to continue"}</h2>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            {isRegister ? "Create an account to start tracking your reading journey." : "Pick up where you left off with your books and goals."}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {isRegister ? (
              <input
                className="input"
                placeholder="Full name"
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                required
              />
            ) : null}
            <input
              className="input"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              required
            />
            <input
              className="input"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              required
            />

            {error ? <div className="rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{error}</div> : null}

            <button type="submit" className="button-primary w-full" disabled={loading}>
              {loading ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            {isRegister ? "Already have an account?" : "Need a new account?"}{" "}
            <Link className="font-semibold text-sky-500" to={isRegister ? "/login" : "/register"} state={location.state}>
              {isRegister ? "Sign in" : "Register"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
