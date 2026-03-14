import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("token")) navigate("/dashboard");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await login(form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username);
      localStorage.setItem("role", res.data.role);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      {/* Background grid */}
      <div style={s.grid} />
      {/* Glow orb */}
      <div style={s.orb} />

      <div style={s.card} className="page-enter">
        <div style={s.header}>
          <div style={s.logoMark}>
            <span style={s.logoInner} />
          </div>
          <h1 style={s.title}>Visitor Management</h1>
          <p style={s.subtitle}>Sign in to your workspace</p>
        </div>

        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.field}>
            <label style={s.label}>Username</label>
            <input
              style={s.input}
              type="text"
              placeholder="Enter username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
              autoFocus
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
            />
          </div>

          <div style={s.field}>
            <label style={s.label}>Password</label>
            <input
              style={s.input}
              type="password"
              placeholder="Enter password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
            />
          </div>

          {error && <div style={s.error}>{error}</div>}

          <button type="submit" disabled={loading} style={s.btn}>
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "center" }}>
                <span style={s.spinner} />
                Signing in...
              </span>
            ) : "Sign In"}
          </button>
        </form>

        <p style={s.hint}>
          Default: <code style={s.code}>admin</code> / <code style={s.code}>admin123</code>
        </p>
      </div>
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--bg)",
    position: "relative",
    overflow: "hidden",
  },
  grid: {
    position: "absolute", inset: 0,
    backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
    backgroundSize: "48px 48px",
    opacity: 0.4,
  },
  orb: {
    position: "absolute",
    width: "600px", height: "600px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)",
    top: "50%", left: "50%",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
  },
  card: {
    position: "relative",
    width: "100%", maxWidth: "420px",
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)",
    padding: "40px",
    boxShadow: "var(--shadow), var(--shadow-accent)",
  },
  header: { textAlign: "center", marginBottom: "32px" },
  logoMark: {
    width: "52px", height: "52px",
    borderRadius: "14px",
    background: "var(--accent-soft)",
    border: "1px solid rgba(108,99,255,0.3)",
    display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 16px",
  },
  logoInner: {
    display: "block",
    width: "20px", height: "20px",
    borderRadius: "50%",
    background: "var(--accent)",
    boxShadow: "0 0 20px var(--accent)",
  },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: "1.5rem",
    fontWeight: 700,
    letterSpacing: "-0.03em",
    marginBottom: "6px",
  },
  subtitle: { color: "var(--text-muted)", fontSize: "0.875rem" },
  form: { display: "flex", flexDirection: "column", gap: "20px" },
  field: { display: "flex", flexDirection: "column", gap: "8px" },
  label: {
    fontSize: "0.8rem",
    fontWeight: 600,
    color: "var(--text-muted)",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    fontFamily: "var(--font-display)",
  },
  input: {
    background: "var(--bg-elevated)",
    border: "1px solid var(--border-light)",
    borderRadius: "var(--radius)",
    padding: "12px 16px",
    fontSize: "0.9rem",
    color: "var(--text)",
    outline: "none",
    transition: "border-color 0.2s",
    width: "100%",
  },
  error: {
    background: "var(--danger-soft)",
    border: "1px solid rgba(244,63,94,0.2)",
    borderRadius: "8px",
    padding: "10px 14px",
    fontSize: "0.85rem",
    color: "var(--danger)",
  },
  btn: {
    background: "var(--accent)",
    color: "#fff",
    border: "none",
    borderRadius: "var(--radius)",
    padding: "13px",
    fontSize: "0.9rem",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "var(--font-display)",
    letterSpacing: "0.02em",
    transition: "opacity 0.2s, transform 0.1s",
    boxShadow: "0 4px 20px var(--accent-glow)",
  },
  spinner: {
    display: "inline-block",
    width: "14px", height: "14px",
    border: "2px solid rgba(255,255,255,0.3)",
    borderTopColor: "#fff",
    borderRadius: "50%",
    animation: "spin 0.7s linear infinite",
  },
  hint: {
    marginTop: "24px",
    textAlign: "center",
    fontSize: "0.78rem",
    color: "var(--text-dim)",
  },
  code: {
    background: "var(--bg-elevated)",
    border: "1px solid var(--border)",
    padding: "2px 6px",
    borderRadius: "4px",
    fontFamily: "monospace",
    color: "var(--text-muted)",
  },
};