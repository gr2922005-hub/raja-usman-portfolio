"use client";

import { useEffect, useState } from "react";
import type { Work } from "@/lib/works";

export default function AdminClient({ initialWorks }: { initialWorks: Work[] }) {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [works, setWorks] = useState<Work[]>(initialWorks);
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("/api/auth")
      .then((r) => r.json())
      .then((d) => {
        if (d.authed) setAuthed(true);
      })
      .catch(() => {});
  }, []);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const r = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (r.ok) setAuthed(true);
    else setError("Wrong password — try again.");
  };

  const logout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthed(false);
  };

  const save = async (next: Work[]) => {
    setWorks(next);
    setStatus("Saving…");
    try {
      const r = await fetch("/api/works", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      setStatus(r.ok ? "Saved ✓" : "Save failed");
    } catch {
      setStatus("Save failed");
    }
    setTimeout(() => setStatus(""), 2500);
  };

  const update = (id: string, patch: Partial<Work>) => {
    save(works.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  };

  const remove = (id: string) => {
    if (!confirm("Delete this work? This cannot be undone in the panel.")) return;
    save(works.filter((w) => w.id !== id));
  };

  const move = (index: number, dir: -1 | 1) => {
    const next = [...works];
    const j = index + dir;
    if (j < 0 || j >= next.length) return;
    [next[index], next[j]] = [next[j], next[index]];
    save(next.map((w, i) => ({ ...w, order: i + 1 })));
  };

  if (!authed) {
    return (
      <div className="admin-page" style={{ maxWidth: 460, paddingTop: 160 }}>
        <div className="section-label">Owner access</div>
        <h2 className="section-title" style={{ fontSize: 36 }}>
          Sign in
        </h2>
        <form onSubmit={login} className="admin-card">
          <div className="field">
            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter owner password"
                autoFocus
              />
            </label>
          </div>
          {error && <div className="err">{error}</div>}
          <button className="btn btn-primary" type="submit">
            Unlock panel
          </button>
        </form>
        <a href="/" style={{ color: "var(--muted)", fontSize: 13 }}>
          ← Back to portfolio
        </a>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-head">
        <div>
          <div className="section-label" style={{ marginBottom: 8 }}>
            Portfolio manager
          </div>
          <h2 className="section-title" style={{ fontSize: 32, marginBottom: 0 }}>
            Works
          </h2>
        </div>
        <div className="admin-actions">
          {status && (
            <span className={status === "Save failed" ? "err" : "ok"} role="status" aria-live="polite">
              {status}
            </span>
          )}
          <button className="btn btn-ghost btn-sm" onClick={logout}>
            Sign out
          </button>
          <a className="btn btn-primary btn-sm" href="/" target="_blank">
            View site ↗
          </a>
        </div>
      </div>

      {works.map((w, i) => (
        <div className="admin-card" key={w.id}>
          <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
            <img className="admin-thumb" src={w.poster} alt="" />
            <div style={{ flex: 1, display: "grid", gap: 12 }}>
              <div className="admin-row">
                <div className="field">
                  <label>
                    Title
                    <input
                      defaultValue={w.title}
                      onBlur={(e) => update(w.id, { title: e.target.value })}
                    />
                  </label>
                </div>
                <div className="field">
                  <label>
                    Category
                    <input
                      defaultValue={w.category}
                      onBlur={(e) => update(w.id, { category: e.target.value })}
                    />
                  </label>
                </div>
              </div>
              <div className="field">
                <label>
                  Description
                  <textarea
                    rows={2}
                    defaultValue={w.description}
                    onBlur={(e) => update(w.id, { description: e.target.value })}
                  />
                </label>
              </div>
              <div className="field">
                <label>
                  Video path or URL
                  <input
                    defaultValue={w.video}
                    onBlur={(e) => update(w.id, { video: e.target.value })}
                  />
                </label>
              </div>
              <div className="admin-actions">
                <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, color: "var(--muted)" }}>
                  <input
                    type="checkbox"
                    checked={w.featured}
                    onChange={(e) => update(w.id, { featured: e.target.checked })}
                  />
                  Featured
                </label>
                <button className="btn btn-ghost btn-sm" onClick={() => move(i, -1)}>
                  ↑ Up
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => move(i, 1)}>
                  ↓ Down
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => remove(w.id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        className="btn btn-primary"
        onClick={() =>
          save([
            ...works,
            {
              id: `work-${Date.now()}`,
              title: "New work",
              category: "Category",
              description: "Add a description…",
              video: "/videos/",
              poster: "/posters/",
              orientation: "landscape",
              featured: false,
              order: works.length + 1,
            },
          ])
        }
      >
        + Add new work
      </button>
      <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 16, lineHeight: 1.7 }}>
        Video files: upload an .mp4 into <code>public/videos/</code> and a poster
        image into <code>public/posters/</code>, then paste the paths here. Edits
        save automatically when you click away from a field.
      </p>
    </div>
  );
}
