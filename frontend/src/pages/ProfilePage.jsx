import { useState } from "react";
import api from "../api/client";
import { useAuth } from "../contexts/AuthContext";
import { formatDate } from "../utils/formatters";

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    avatarUrl: user?.avatarUrl || "",
    bio: user?.bio || "",
    password: ""
  });
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { data } = await api.put("/profile", form);
    setUser(data.user);
    setForm((current) => ({ ...current, password: "" }));
    setMessage("Profile updated successfully.");
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
      <div className="panel">
        <div className="flex flex-col items-center text-center">
          <img
            src={form.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "Reader")}&background=0f172a&color=ffffff`}
            alt={user?.name}
            className="h-28 w-28 rounded-full object-cover"
          />
          <h3 className="mt-4 text-2xl font-semibold">{user?.name}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Joined {formatDate(user?.createdAt)}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="panel space-y-4">
        <div>
          <h3 className="text-xl font-semibold">Profile Management</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Update your display info and optionally set a new password.</p>
        </div>

        <input className="input" placeholder="Full name" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} />
        <input className="input" type="email" placeholder="Email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} />
        <input className="input" placeholder="Avatar image URL" value={form.avatarUrl} onChange={(event) => setForm((current) => ({ ...current, avatarUrl: event.target.value }))} />
        <textarea className="input" rows="5" placeholder="Short bio" value={form.bio} onChange={(event) => setForm((current) => ({ ...current, bio: event.target.value }))} />
        <input className="input" type="password" placeholder="New password (optional)" value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} />

        {message ? <div className="rounded-2xl bg-emerald-100 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300">{message}</div> : null}

        <button type="submit" className="button-primary">Save Profile</button>
      </form>
    </div>
  );
};

export default ProfilePage;
