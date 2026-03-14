import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkInVisitor } from "../api/api";

const initialForm = {
  fullName: "", email: "", phone: "",
  hostName: "", purpose: "", badgeNumber: "",
};

export default function CheckIn() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess(null);
    setLoading(true);
    try {
      const res = await checkInVisitor(form);
      setSuccess(res.data);
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || "Check-in failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page} className="page-enter">
      <div style={s.container}>
        <div style={s.header}>
          <h1 style={s.title}>Check In Visitor</h1>
          <p style={s.subtitle}>Register a new visitor to the premises</p>
        </div>

        {success && (
          <div style={s.successBanner}>
            <div style={s.successIcon}>✓</div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: "4px" }}>
                {success.fullName} checked in successfully!
              </div>
              <div style={{ fontSize: "0.8rem", opacity: 0.8 }}>
                Badge: {success.badgeNumber || "Not assigned"} ·
                Host: {success.hostName}
              </div>
            </div>
            <button style={s.successBtn} onClick={() => navigate("/visitors")}>
              View All →
            </button>
          </div>
        )}

        {error && <div style={s.errorBanner}>{error}</div>}

        <form onSubmit={handleSubmit} style={s.form}>
          {/* Row 1 */}
          <div style={s.row}>
            <div style={s.field}>
              <label style={s.label}>Full Name <span style={s.required}>*</span></label>
              <input style={s.input} name="fullName" placeholder="John Doe"
                value={form.fullName} onChange={handleChange} required
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
              />
            </div>
            <div style={s.field}>
              <label style={s.label}>Email</label>
              <input style={s.input} name="email" type="email" placeholder="john@example.com"
                value={form.email} onChange={handleChange}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
              />
            </div>
          </div>

          {/* Row 2 */}
          <div style={s.row}>
            <div style={s.field}>
              <label style={s.label}>Phone</label>
              <input style={s.input} name="phone" placeholder="9876543210"
                value={form.phone} onChange={handleChange}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
              />
            </div>
            <div style={s.field}>
              <label style={s.label}>Badge Number</label>
              <input style={s.input} name="badgeNumber" placeholder="B-001"
                value={form.badgeNumber} onChange={handleChange}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
              />
            </div>
          </div>

          {/* Row 3 */}
          <div style={s.row}>
            <div style={s.field}>
              <label style={s.label}>Host Name <span style={s.required}>*</span></label>
              <input style={s.input} name="hostName" placeholder="Alice Smith"
                value={form.hostName} onChange={handleChange} required
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
              />
            </div>
            <div style={s.field}>
              <label style={s.label}>Purpose <span style={s.required}>*</span></label>
              <input style={s.input} name="purpose" placeholder="Business Meeting"
                value={form.purpose} onChange={handleChange} required
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
              />
            </div>
          </div>

          {/* Actions */}
          <div style={s.actions}>
            <button type="button" style={s.cancelBtn} onClick={() => navigate("/visitors")}>
              Cancel
            </button>
            <button type="submit" style={s.submitBtn} disabled={loading}>
              {loading ? "Checking In..." : "✓ Check In Visitor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const s = {
  page: { maxWidth: "800px", margin: "0 auto", padding: "40px 24px" },
  container: {},
  header: { marginBottom: "32px" },
  title: {
    fontFamily: "var(--font-display)", fontSize: "2rem",
    fontWeight: 800, letterSpacing: "-0.04em", marginBottom: "6px",
  },
  subtitle: { color: "var(--text-muted)", fontSize: "0.9rem" },
  successBanner: {
    display: "flex", alignItems: "center", gap: "16px",
    background: "var(--success-soft)",
    border: "1px solid rgba(34,211,160,0.25)",
    borderRadius: "var(--radius)", padding: "16px 20px",
    marginBottom: "24px", color: "var(--success)",
  },
  successIcon: {
    width: "32px", height: "32px", borderRadius: "50%",
    background: "var(--success)", color: "#000",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 700, flexShrink: 0,
  },
  successBtn: {
    marginLeft: "auto", background: "none", border: "1px solid var(--success)",
    color: "var(--success)", borderRadius: "8px", padding: "8px 16px",
    fontSize: "0.8rem", fontWeight: 600, cursor: "pointer",
    fontFamily: "var(--font-body)",
  },
  errorBanner: {
    background: "var(--danger-soft)", border: "1px solid rgba(244,63,94,0.2)",
    borderRadius: "var(--radius)", padding: "14px 18px",
    marginBottom: "24px", color: "var(--danger)", fontSize: "0.875rem",
  },
  form: {
    background: "var(--bg-card)", border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)", padding: "32px",
    display: "flex", flexDirection: "column", gap: "24px",
  },
  row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
  field: { display: "flex", flexDirection: "column", gap: "8px" },
  label: {
    fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.06em",
    textTransform: "uppercase", color: "var(--text-muted)",
    fontFamily: "var(--font-display)",
  },
  required: { color: "var(--accent)" },
  input: {
    background: "var(--bg-elevated)", border: "1px solid var(--border-light)",
    borderRadius: "var(--radius)", padding: "12px 16px",
    fontSize: "0.9rem", color: "var(--text)", outline: "none",
    transition: "border-color 0.2s", width: "100%",
  },
  actions: {
    display: "flex", gap: "12px", justifyContent: "flex-end",
    paddingTop: "8px", borderTop: "1px solid var(--border)",
  },
  cancelBtn: {
    background: "transparent", color: "var(--text-muted)",
    border: "1px solid var(--border-light)", borderRadius: "var(--radius)",
    padding: "12px 24px", fontSize: "0.875rem", fontWeight: 500,
    cursor: "pointer", fontFamily: "var(--font-body)",
  },
  submitBtn: {
    background: "var(--accent)", color: "#fff", border: "none",
    borderRadius: "var(--radius)", padding: "12px 28px",
    fontSize: "0.9rem", fontWeight: 600, cursor: "pointer",
    fontFamily: "var(--font-display)", letterSpacing: "0.02em",
    boxShadow: "0 4px 20px var(--accent-glow)", transition: "opacity 0.2s",
  },
};