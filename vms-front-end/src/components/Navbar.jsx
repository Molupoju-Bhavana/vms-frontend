import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const styles = {
  nav: {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    height: "72px",
    background: "rgba(10,10,15,0.85)",
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid var(--border)",
    display: "flex", alignItems: "center",
    padding: "0 32px",
    justifyContent: "space-between",
  },
  logo: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: "1.2rem",
    letterSpacing: "-0.02em",
    display: "flex", alignItems: "center", gap: "10px",
  },
  logoDot: {
    width: "8px", height: "8px",
    borderRadius: "50%",
    background: "var(--accent)",
    boxShadow: "0 0 12px var(--accent)",
  },
  links: {
    display: "flex", alignItems: "center", gap: "4px",
  },
  link: {
    padding: "8px 16px",
    borderRadius: "8px",
    fontSize: "0.875rem",
    fontWeight: 500,
    cursor: "pointer",
    border: "none",
    background: "transparent",
    color: "var(--text-muted)",
    transition: "all 0.2s",
    fontFamily: "var(--font-body)",
  },
  linkActive: {
    background: "var(--accent-soft)",
    color: "var(--accent)",
  },
  logout: {
    padding: "8px 20px",
    borderRadius: "8px",
    fontSize: "0.875rem",
    fontWeight: 500,
    cursor: "pointer",
    border: "1px solid var(--border-light)",
    background: "transparent",
    color: "var(--text-muted)",
    transition: "all 0.2s",
    fontFamily: "var(--font-body)",
  },
};

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const username = localStorage.getItem("username") || "User";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const navLinks = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Visitors", path: "/visitors" },
    { label: "Check In", path: "/checkin" },
  ];

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <span style={styles.logoDot} />
        VMS
      </div>

      <div style={styles.links}>
        {navLinks.map((link) => (
          <button
            key={link.path}
            onClick={() => navigate(link.path)}
            style={{
              ...styles.link,
              ...(location.pathname === link.path ? styles.linkActive : {}),
            }}
            onMouseEnter={(e) => {
              if (location.pathname !== link.path) {
                e.target.style.color = "var(--text)";
                e.target.style.background = "var(--bg-elevated)";
              }
            }}
            onMouseLeave={(e) => {
              if (location.pathname !== link.path) {
                e.target.style.color = "var(--text-muted)";
                e.target.style.background = "transparent";
              }
            }}
          >
            {link.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          {username}
        </span>
        <button
          style={styles.logout}
          onClick={handleLogout}
          onMouseEnter={(e) => {
            e.target.style.borderColor = "var(--danger)";
            e.target.style.color = "var(--danger)";
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = "var(--border-light)";
            e.target.style.color = "var(--text-muted)";
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}