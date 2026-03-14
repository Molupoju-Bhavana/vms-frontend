import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllVisitors } from "../api/api";

const StatCard = ({ label, value, color, bg, sub }) => (
  <div style={{
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)",
    padding: "24px 28px",
    display: "flex", flexDirection: "column", gap: "8px",
    position: "relative", overflow: "hidden",
  }}>
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, height: "3px",
      background: color,
    }} />
    <span style={{
      fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em",
      textTransform: "uppercase", color: "var(--text-muted)",
      fontFamily: "var(--font-display)",
    }}>{label}</span>
    <span style={{
      fontSize: "2.4rem", fontWeight: 800,
      fontFamily: "var(--font-display)", color,
      lineHeight: 1,
    }}>{value}</span>
    {sub && <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{sub}</span>}
  </div>
);

export default function Dashboard() {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  useEffect(() => {
    getAllVisitors()
      .then((res) => setVisitors(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const checkedIn = visitors.filter((v) => v.status === "CHECKED_IN").length;
  const checkedOut = visitors.filter((v) => v.status === "CHECKED_OUT").length;

  const today = new Date().toDateString();
  const todayVisitors = visitors.filter(
    (v) => v.checkInTime && new Date(v.checkInTime).toDateString() === today
  ).length;

  return (
    <div style={s.page} className="page-enter">
      {/* Header */}
      <div style={s.header}>
        <div>
          <h1 style={s.title}>Dashboard</h1>
          <p style={s.subtitle}>Welcome back, <strong>{username}</strong></p>
        </div>
        <button style={s.cta} onClick={() => navigate("/checkin")}>
          + New Check-In
        </button>
      </div>

      {/* Stats */}
      <div style={s.statsGrid}>
        <StatCard label="Total Visitors" value={loading ? "—" : visitors.length} color="var(--accent)" sub="All time records" />
        <StatCard label="Active Now" value={loading ? "—" : checkedIn} color="var(--success)" sub="Currently checked in" />
        <StatCard label="Checked Out" value={loading ? "—" : checkedOut} color="var(--warning)" sub="Completed visits" />
        <StatCard label="Today" value={loading ? "—" : todayVisitors} color="var(--danger)" sub="Visitors today" />
      </div>

      {/* Recent visitors */}
      <div style={s.section}>
        <div style={s.sectionHeader}>
          <h2 style={s.sectionTitle}>Recent Activity</h2>
          <button style={s.viewAll} onClick={() => navigate("/visitors")}>
            View all →
          </button>
        </div>

        <div style={s.recentList}>
          {loading ? (
            <div style={s.empty}>Loading...</div>
          ) : visitors.length === 0 ? (
            <div style={s.empty}>No visitors yet. <span style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => navigate("/checkin")}>Add the first one →</span></div>
          ) : (
            visitors.slice(0, 5).map((v) => (
              <div key={v.id} style={s.recentItem}>
                <div style={s.avatar}>
                  {v.fullName?.charAt(0).toUpperCase()}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>{v.fullName}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    Visiting {v.hostName} · {v.purpose}
                  </div>
                </div>
                <span style={{
                  padding: "4px 10px", borderRadius: "20px", fontSize: "0.72rem", fontWeight: 600,
                  background: v.status === "CHECKED_IN" ? "var(--success-soft)" : "var(--bg-elevated)",
                  color: v.status === "CHECKED_IN" ? "var(--success)" : "var(--text-muted)",
                }}>
                  {v.status === "CHECKED_IN" ? "Active" : "Left"}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { maxWidth: "1100px", margin: "0 auto", padding: "40px 24px" },
  header: {
    display: "flex", alignItems: "flex-start",
    justifyContent: "space-between", flexWrap: "wrap",
    gap: "16px", marginBottom: "40px",
  },
  title: {
    fontFamily: "var(--font-display)", fontSize: "2rem",
    fontWeight: 800, letterSpacing: "-0.04em", marginBottom: "4px",
  },
  subtitle: { color: "var(--text-muted)", fontSize: "0.9rem" },
  cta: {
    background: "var(--accent)", color: "#fff", border: "none",
    borderRadius: "var(--radius)", padding: "12px 24px",
    fontSize: "0.875rem", fontWeight: 600, cursor: "pointer",
    fontFamily: "var(--font-display)", letterSpacing: "0.02em",
    boxShadow: "0 4px 20px var(--accent-glow)", transition: "opacity 0.2s",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px", marginBottom: "40px",
  },
  section: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)",
    overflow: "hidden",
  },
  sectionHeader: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "20px 24px", borderBottom: "1px solid var(--border)",
  },
  sectionTitle: {
    fontFamily: "var(--font-display)", fontWeight: 700,
    fontSize: "1rem", letterSpacing: "-0.02em",
  },
  viewAll: {
    background: "none", border: "none", color: "var(--accent)",
    fontSize: "0.85rem", fontWeight: 500, cursor: "pointer",
    fontFamily: "var(--font-body)",
  },
  recentList: { padding: "8px 0" },
  recentItem: {
    display: "flex", alignItems: "center", gap: "14px",
    padding: "12px 24px", transition: "background 0.15s",
  },
  avatar: {
    width: "36px", height: "36px", borderRadius: "10px",
    background: "var(--accent-soft)",
    border: "1px solid rgba(108,99,255,0.2)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "var(--font-display)", fontWeight: 700,
    fontSize: "0.9rem", color: "var(--accent)", flexShrink: 0,
  },
  empty: {
    padding: "40px 24px", textAlign: "center",
    color: "var(--text-muted)", fontSize: "0.9rem",
  },
};