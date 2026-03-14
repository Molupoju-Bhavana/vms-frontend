import React from "react";
import { checkOutVisitor, deleteVisitor } from "../api/api";

const styles = {
  wrapper: { overflowX: "auto" },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "0.875rem",
  },
  th: {
    padding: "12px 16px",
    textAlign: "left",
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: "0.75rem",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    borderBottom: "1px solid var(--border)",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "14px 16px",
    borderBottom: "1px solid var(--border)",
    color: "var(--text)",
    verticalAlign: "middle",
  },
  badge: (status) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "0.75rem",
    fontWeight: 600,
    background: status === "CHECKED_IN" ? "var(--success-soft)" : "var(--bg-elevated)",
    color: status === "CHECKED_IN" ? "var(--success)" : "var(--text-muted)",
    border: `1px solid ${status === "CHECKED_IN" ? "rgba(34,211,160,0.2)" : "var(--border)"}`,
  }),
  dot: (status) => ({
    width: "6px", height: "6px",
    borderRadius: "50%",
    background: status === "CHECKED_IN" ? "var(--success)" : "var(--text-dim)",
    ...(status === "CHECKED_IN" ? { boxShadow: "0 0 6px var(--success)" } : {}),
  }),
  btn: {
    padding: "6px 14px",
    borderRadius: "6px",
    fontSize: "0.75rem",
    fontWeight: 600,
    cursor: "pointer",
    border: "none",
    transition: "all 0.2s",
    fontFamily: "var(--font-body)",
  },
  emptyRow: {
    textAlign: "center",
    padding: "48px",
    color: "var(--text-muted)",
    fontSize: "0.9rem",
  },
};

export default function VisitorTable({ visitors, onRefresh, role }) {
  const handleCheckOut = async (id) => {
    try {
      await checkOutVisitor(id);
      onRefresh();
    } catch (err) {
      alert("Checkout failed: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this visitor record?")) return;
    try {
      await deleteVisitor(id);
      onRefresh();
    } catch (err) {
      alert("Delete failed: " + (err.response?.data?.message || err.message));
    }
  };

  const formatDate = (dt) => {
    if (!dt) return "—";
    return new Date(dt).toLocaleString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  };

  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            {["#", "Name", "Host", "Purpose", "Badge", "Check In", "Check Out", "Status", "Actions"].map((h) => (
              <th key={h} style={styles.th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visitors.length === 0 ? (
            <tr>
              <td colSpan={9} style={styles.emptyRow}>
                No visitors found
              </td>
            </tr>
          ) : (
            visitors.map((v, i) => (
              <tr
                key={v.id}
                style={{ transition: "background 0.15s" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-elevated)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <td style={{ ...styles.td, color: "var(--text-muted)" }}>{i + 1}</td>
                <td style={styles.td}>
                  <div style={{ fontWeight: 500 }}>{v.fullName}</div>
                  {v.email && <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{v.email}</div>}
                </td>
                <td style={styles.td}>{v.hostName}</td>
                <td style={{ ...styles.td, maxWidth: "160px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v.purpose}</td>
                <td style={{ ...styles.td, color: "var(--text-muted)", fontFamily: "monospace" }}>{v.badgeNumber || "—"}</td>
                <td style={{ ...styles.td, fontSize: "0.8rem", color: "var(--text-muted)" }}>{formatDate(v.checkInTime)}</td>
                <td style={{ ...styles.td, fontSize: "0.8rem", color: "var(--text-muted)" }}>{formatDate(v.checkOutTime)}</td>
                <td style={styles.td}>
                  <span style={styles.badge(v.status)}>
                    <span style={styles.dot(v.status)} />
                    {v.status === "CHECKED_IN" ? "Active" : "Left"}
                  </span>
                </td>
                <td style={styles.td}>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {v.status === "CHECKED_IN" && (
                      <button
                        style={{ ...styles.btn, background: "var(--success-soft)", color: "var(--success)" }}
                        onClick={() => handleCheckOut(v.id)}
                      >
                        Check Out
                      </button>
                    )}
                    {role === "ROLE_ADMIN" && (
                      <button
                        style={{ ...styles.btn, background: "var(--danger-soft)", color: "var(--danger)" }}
                        onClick={() => handleDelete(v.id)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}