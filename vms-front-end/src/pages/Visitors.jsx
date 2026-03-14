import React, { useEffect, useState } from "react";
import { getAllVisitors, getVisitorsByStatus, searchVisitors } from "../api/api";
import VisitorTable from "../components/VisitorTable";

export default function Visitors() {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const role = localStorage.getItem("role");

  const fetchVisitors = async () => {
    setLoading(true);
    try {
      let res;
      if (search.trim()) {
        res = await searchVisitors(search.trim());
      } else if (filter === "ALL") {
        res = await getAllVisitors();
      } else {
        res = await getVisitorsByStatus(filter);
      }
      setVisitors(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchVisitors(); }, [filter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchVisitors();
  };

  return (
    <div style={s.page} className="page-enter">
      <div style={s.header}>
        <div>
          <h1 style={s.title}>Visitors</h1>
          <p style={s.subtitle}>{visitors.length} record{visitors.length !== 1 ? "s" : ""} found</p>
        </div>
      </div>

      {/* Toolbar */}
      <div style={s.toolbar}>
        <form onSubmit={handleSearch} style={s.searchForm}>
          <input
            style={s.searchInput}
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border-light)")}
          />
          <button type="submit" style={s.searchBtn}>Search</button>
          {search && (
            <button type="button" style={s.clearBtn} onClick={() => { setSearch(""); setFilter("ALL"); }}>
              Clear
            </button>
          )}
        </form>

        <div style={s.filters}>
          {["ALL", "CHECKED_IN", "CHECKED_OUT"].map((f) => (
            <button
              key={f}
              onClick={() => { setFilter(f); setSearch(""); }}
              style={{
                ...s.filterBtn,
                ...(filter === f && !search ? s.filterBtnActive : {}),
              }}
            >
              {f === "ALL" ? "All" : f === "CHECKED_IN" ? "Active" : "Checked Out"}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={s.tableCard}>
        {loading ? (
          <div style={s.loading}>Loading visitors...</div>
        ) : (
          <VisitorTable visitors={visitors} onRefresh={fetchVisitors} role={role} />
        )}
      </div>
    </div>
  );
}

const s = {
  page: { maxWidth: "1200px", margin: "0 auto", padding: "40px 24px" },
  header: { marginBottom: "28px" },
  title: {
    fontFamily: "var(--font-display)", fontSize: "2rem",
    fontWeight: 800, letterSpacing: "-0.04em", marginBottom: "4px",
  },
  subtitle: { color: "var(--text-muted)", fontSize: "0.875rem" },
  toolbar: {
    display: "flex", alignItems: "center",
    justifyContent: "space-between", flexWrap: "wrap",
    gap: "12px", marginBottom: "20px",
  },
  searchForm: { display: "flex", gap: "8px", flex: 1, maxWidth: "420px" },
  searchInput: {
    flex: 1, background: "var(--bg-card)",
    border: "1px solid var(--border-light)",
    borderRadius: "var(--radius)", padding: "10px 16px",
    fontSize: "0.875rem", color: "var(--text)", outline: "none",
    transition: "border-color 0.2s",
  },
  searchBtn: {
    background: "var(--accent)", color: "#fff", border: "none",
    borderRadius: "var(--radius)", padding: "10px 20px",
    fontSize: "0.875rem", fontWeight: 600, cursor: "pointer",
    fontFamily: "var(--font-body)",
  },
  clearBtn: {
    background: "var(--bg-elevated)", color: "var(--text-muted)",
    border: "1px solid var(--border)", borderRadius: "var(--radius)",
    padding: "10px 16px", fontSize: "0.875rem", cursor: "pointer",
    fontFamily: "var(--font-body)",
  },
  filters: { display: "flex", gap: "6px" },
  filterBtn: {
    padding: "8px 16px", borderRadius: "8px", fontSize: "0.8rem",
    fontWeight: 500, cursor: "pointer", border: "1px solid var(--border)",
    background: "transparent", color: "var(--text-muted)",
    transition: "all 0.2s", fontFamily: "var(--font-body)",
  },
  filterBtnActive: {
    background: "var(--accent-soft)", color: "var(--accent)",
    borderColor: "rgba(108,99,255,0.3)",
  },
  tableCard: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)",
    overflow: "hidden",
  },
  loading: {
    padding: "48px", textAlign: "center",
    color: "var(--text-muted)", fontSize: "0.9rem",
  },
};