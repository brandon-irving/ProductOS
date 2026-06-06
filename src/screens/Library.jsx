import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, SignalChip, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";

/* ===== LIBRARY — master/detail ===== */
const VIS = {
  private: { label: "Private", icon: "lock", color: "var(--text-3)" },
  team: { label: "Team", icon: "users", color: "var(--info)" },
  public: { label: "Public", icon: "globe", color: "var(--ok)" },
};

const LIBRARY_ENTRIES = [
  { id: "l1", type: "Decision", icon: "checkCircle", title: "Edge inference runs on-arena, not in the cloud", meta: "Performance Lab", date: "May 12", visibility: "team",
    sections: [
      { label: "Decision", text: "Court-vision inference runs on edge hardware in each arena. Cloud inference is reserved for non-live, batch reprocessing only." },
      { label: "Rationale", text: "The 800ms broadcast latency budget can't be met over the public internet. On-arena inference is the only path that holds the budget across all 30 venues." },
      { label: "Source", text: "Confluence RFC + Real-Time Court Vision epic, ratified in architecture review." },
    ], tags: [["features", "Real-Time Court Vision"], ["jira", "RND-1502"]] },
  { id: "l2", type: "Context pack", icon: "zap", title: "Optical Tracking Pipeline — full feature context", meta: "Generated for Claude Code", date: "2d ago", visibility: "private",
    sections: [
      { label: "Included", text: "Routes, flags, analytics events, owning team, related Jira, recent PRs, known issues, and design links for the Optical Tracking Pipeline feature." },
      { label: "Use", text: "Paste into a coding agent to ground changes in real product context." },
    ], tags: [["routes", "/tracking/ingest"], ["flags", "edge-infer-v2"], ["events", "frame_ingested"], ["repos", "tracking-pipeline"]] },
  { id: "l3", type: "Story", icon: "doc", title: "Measure Player Load Metrics export", meta: "Pushed to RND-1140", date: "1d ago", visibility: "team",
    sections: [
      { label: "Problem", text: "We can't prove Player Load Metrics changes what sports-science staff do." },
      { label: "Acceptance criteria", text: "load_metric_viewed and load_report_downloaded events fire with player_id, report_id, and format." },
    ], tags: [["jira", "RND-1140"], ["figma", "Load Metrics Redesign"]] },
  { id: "l4", type: "Report", icon: "trend", title: "Weekly feature health — June W1", meta: "Auto-generated", date: "Mon", visibility: "team",
    sections: [{ label: "Summary", text: "2 features improved, 1 declined. 3 features have analytics gaps; Real-Time Court Vision is at risk from a latency regression." }],
    stats: [["Healthy", "2", "var(--ok)"], ["Need data", "3", "var(--warn)"], ["At risk", "1", "var(--risk)"]] },
  { id: "l5", type: "PRD", icon: "layers", title: "Real-Time Court Vision latency — PRD v2", meta: "Performance Lab", date: "May 28", visibility: "team",
    sections: [
      { label: "Goal", text: "Bring live latency back under the 800ms broadcast budget without widening feature scope." },
      { label: "Success metrics", text: "latency_breach −60%, zero arenas over budget, no regression in frame throughput." },
    ], tags: [["features", "Real-Time Court Vision"]] },
  { id: "l6", type: "Research", icon: "search", title: "Why scouts override model rankings", meta: "12 interviews", date: "May 20", visibility: "private",
    sections: [
      { label: "Top finding", text: "Rankings that don't match film and unexplained movement after the combine merge are the two biggest trust killers, cited in 9 of 12 sessions." },
      { label: "Recommendation", text: "Add scout-agreement capture, model-card transparency, and pre-vs-post-merge scaling comparison." },
    ] },
  { id: "l7", type: "Mockup", icon: "figma", title: "Load Metrics Redesign", meta: "Figma · 6 frames", date: "May 15", visibility: "public",
    sections: [{ label: "Frames", text: "Empty state, per-player load view, export confirmation, and the wearable comparison view." }],
    placeholder: "Load Metrics — Figma frames" },
  { id: "l8", type: "Template", icon: "grid", title: "Standard story template", meta: "Team default", date: "Apr 30", visibility: "public",
    sections: [{ label: "Fields", text: "Problem · User & JTBD · Acceptance criteria · Analytics plan · Rollout plan · Technical notes." }] },
];

const LIB_FILTERS = ["All", "Story", "PRD", "Decision", "Report", "Research", "Context pack", "Mockup", "Template"];

function Library({ nav }) {
  const [entries, setEntries] = useState(LIBRARY_ENTRIES);
  const [sel, setSel] = useState(LIBRARY_ENTRIES[0].id);
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");

  let list = entries;
  if (filter !== "All") list = list.filter(e => e.type === filter);
  if (q) list = list.filter(e => e.title.toLowerCase().includes(q.toLowerCase()));
  const entry = entries.find(e => e.id === sel);

  const setVis = (id, v) => setEntries(arr => arr.map(e => e.id === id ? { ...e, visibility: v } : e));
  const del = (id) => {
    setEntries(arr => {
      const next = arr.filter(e => e.id !== id);
      if (id === sel) setSel(next[0] ? next[0].id : null);
      return next;
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* header + compact filters */}
      <div style={{ padding: "var(--gap) var(--gap) 0", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, marginTop: 4 }}>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>Library</h1>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--r-md)", width: 230 }}>
              <Icon name="search" size={15} style={{ color: "var(--text-4)" }} />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search library…" style={{ border: "none", background: "none", outline: "none", color: "var(--text)", flex: 1, fontSize: 13 }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, overflowX: "auto", padding: "12px 0 11px" }}>
            {LIB_FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)} className="hov" style={{ padding: "5px 12px", borderRadius: 999, fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0,
                color: filter === f ? "var(--accent-fg)" : "var(--text-3)", background: filter === f ? "var(--accent)" : "var(--surface)", border: filter === f ? "1px solid transparent" : "1px solid var(--line)" }}>{f}</button>
            ))}
          </div>
        </div>
      </div>

      {/* master / detail */}
      <div style={{ flex: 1, display: "flex", minHeight: 0, maxWidth: 1240, margin: "0 auto", width: "100%" }}>
        {/* list */}
        <div style={{ width: 380, flexShrink: 0, borderRight: "1px solid var(--line)", overflowY: "auto", padding: "12px 12px 24px" }}>
          {list.length === 0 && <div style={{ padding: 30, textAlign: "center", color: "var(--text-4)", fontSize: 13 }}>No entries match.</div>}
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {list.map(e => {
              const act = e.id === sel;
              return (
                <button key={e.id} onClick={() => setSel(e.id)} className="hov" style={{ display: "flex", gap: 11, padding: "12px 12px", borderRadius: "var(--r-md)", textAlign: "left", alignItems: "flex-start",
                  background: act ? "var(--surface)" : "transparent", border: act ? "1px solid var(--line)" : "1px solid transparent" }}
                  onMouseEnter={ev => { if (!act) ev.currentTarget.style.background = "var(--surface-2)"; }} onMouseLeave={ev => { if (!act) ev.currentTarget.style.background = "transparent"; }}>
                  <span style={{ width: 32, height: 32, borderRadius: 8, background: act ? "var(--accent-soft)" : "var(--surface-hi)", color: act ? "var(--accent)" : "var(--text-3)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name={e.icon} size={16} /></span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.3, color: act ? "var(--text)" : "var(--text-2)" }}>{e.title}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 4 }}>
                      <span className="mono" style={{ fontSize: 10, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--text-4)" }}>{e.type}</span>
                      <span style={{ color: "var(--text-4)", fontSize: 11 }}>·</span>
                      <span style={{ fontSize: 11.5, color: "var(--text-4)" }}>{e.date}</span>
                      <Icon name={VIS[e.visibility].icon} size={11} style={{ color: VIS[e.visibility].color, marginLeft: "auto" }} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* detail */}
        <div style={{ flex: 1, overflowY: "auto", minWidth: 0 }}>
          {!entry ? (
            <div style={{ height: "100%", display: "grid", placeItems: "center", color: "var(--text-4)", fontSize: 13.5 }}>Select an entry to view it.</div>
          ) : <LibraryDetail key={entry.id} entry={entry} setVis={setVis} del={del} nav={nav} />}
        </div>
      </div>
    </div>
  );
}

function LibraryDetail({ entry, setVis, del, nav }) {
  return (
    <div className="fade-up" style={{ maxWidth: 680, margin: "0 auto", padding: "calc(var(--gap) * 1.3) var(--gap)" }}>
      <div className="mono" style={{ fontSize: 10.5, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-4)", marginBottom: 8 }}>{entry.type}</div>
      <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2 }}>{entry.title}</h1>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 12, fontSize: 12.5, color: "var(--text-3)", flexWrap: "wrap" }}>
        <span>{entry.meta}</span><span style={{ color: "var(--text-4)" }}>·</span><span>{entry.date}</span>
      </div>

      {/* visibility + actions bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, margin: "18px 0", padding: "12px 14px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--r-md)", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-3)" }}>Visibility</span>
          <div style={{ display: "flex", gap: 3, padding: 3, background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "var(--r-md)" }}>
            {Object.entries(VIS).map(([k, v]) => (
              <button key={k} onClick={() => setVis(entry.id, k)} className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 11px", borderRadius: 7, fontSize: 12, fontWeight: 600,
                color: entry.visibility === k ? "var(--accent-fg)" : "var(--text-3)", background: entry.visibility === k ? "var(--accent)" : "transparent" }}>
                <Icon name={v.icon} size={13} />{v.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn size="sm" variant="ghost" icon="arrowUpRight">Open</Btn>
          <button onClick={() => del(entry.id)} className="hov ring" title="Delete" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 11px", borderRadius: "var(--r-md)", border: "1px solid var(--line)", color: "var(--risk)", fontSize: 12.5, fontWeight: 600 }}
            onMouseEnter={e => { e.currentTarget.style.background = "color-mix(in oklch, var(--risk) 12%, transparent)"; e.currentTarget.style.borderColor = "color-mix(in oklch, var(--risk) 30%, transparent)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "var(--line)"; }}>
            <Icon name="trash" size={14} /> Delete
          </button>
        </div>
      </div>

      {/* body */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {entry.sections.map((s, i) => (
          <div key={i}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 7 }}>{s.label}</div>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "var(--text-2)" }}>{s.text}</p>
          </div>
        ))}
        {entry.stats && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {entry.stats.map(([l, n, c]) => (
              <div key={l} style={{ padding: "16px", borderRadius: "var(--r-md)", background: "var(--surface)", border: "1px solid var(--line)", textAlign: "center" }}>
                <div className="tnum" style={{ fontSize: 26, fontWeight: 700, color: c }}>{n}</div>
                <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        )}
        {entry.placeholder && <div className="ph" style={{ height: 200 }}>{entry.placeholder}</div>}
        {entry.tags && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 9 }}>Linked signals</div>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
              {entry.tags.map(([k, v], i) => <SignalChip key={i} kind={k} value={v} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export { Library, LibraryDetail };
