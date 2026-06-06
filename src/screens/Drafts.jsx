import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
/* ===== DRAFTS — AI-generated artifacts awaiting review/approval ===== */

const DRAFT_FILTERS = [
  { id: "all", label: "All" },
  { id: "review", label: "Awaiting review" },
  { id: "draft", label: "Drafts" },
  { id: "approved", label: "Approved" },
  { id: "rejected", label: "Rejected" },
];

function Drafts({ nav, product }) {
  const [items, setItems] = useState(() => S.draftsForProduct(product.id));
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState(items[0] ? items[0].id : null);

  const setStatus = (id, status) => setItems(arr => arr.map(d => d.id === id ? { ...d, status } : d));
  const list = filter === "all" ? items : items.filter(d => d.status === filter);
  const entry = items.find(d => d.id === sel);
  const counts = { review: items.filter(d => d.status === "review").length };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* header */}
      <div style={{ padding: "var(--gap) var(--gap) 0", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginTop: 4 }}>
            <div style={{ minWidth: 0 }}>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>Drafts</h1>
              <p style={{ margin: "5px 0 0", color: "var(--text-3)", fontSize: 13.5 }}>AI-generated artifacts never become official records until a human approves them.</p>
            </div>
            <Btn variant="primary" icon="sparkle" onClick={() => nav("assistant")} style={{ flexShrink: 0 }}>Draft with assistant</Btn>
          </div>
          <div style={{ display: "flex", gap: 6, padding: "14px 0 12px", overflowX: "auto" }}>
            {DRAFT_FILTERS.map(f => {
              const on = filter === f.id;
              const badge = f.id === "review" && counts.review ? counts.review : null;
              return (
                <button key={f.id} onClick={() => setFilter(f.id)} className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "6px 13px", borderRadius: 999, fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0,
                  color: on ? "var(--accent-fg)" : "var(--text-3)", background: on ? "var(--accent)" : "var(--surface)", border: on ? "1px solid transparent" : "1px solid var(--line)" }}>
                  {f.label}{badge && <span style={{ minWidth: 17, height: 17, padding: "0 5px", borderRadius: 99, fontSize: 10.5, fontWeight: 700, display: "grid", placeItems: "center", background: on ? "var(--accent-fg)" : "var(--warn)", color: on ? "var(--accent)" : "white" }}>{badge}</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* master / detail */}
      <div style={{ flex: 1, display: "flex", minHeight: 0, maxWidth: 1240, margin: "0 auto", width: "100%" }}>
        {/* list */}
        <div style={{ width: 400, flexShrink: 0, borderRight: "1px solid var(--line)", overflowY: "auto", padding: "12px 12px 24px" }}>
          {list.length === 0 && <div style={{ padding: 30, textAlign: "center", color: "var(--text-4)", fontSize: 13 }}>Nothing here.</div>}
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {list.map(d => {
              const act = d.id === sel;
              const st = S.DRAFT_STATUS[d.status];
              const f = S.FEATURES.find(x => x.id === d.featureId);
              return (
                <button key={d.id} onClick={() => setSel(d.id)} className="hov" style={{ display: "flex", gap: 12, padding: "13px 13px", borderRadius: "var(--r-md)", textAlign: "left", alignItems: "flex-start",
                  background: act ? "var(--surface)" : "transparent", border: act ? "1px solid var(--line)" : "1px solid transparent" }}
                  onMouseEnter={e => { if (!act) e.currentTarget.style.background = "var(--surface-2)"; }} onMouseLeave={e => { if (!act) e.currentTarget.style.background = "transparent"; }}>
                  <span style={{ width: 34, height: 34, borderRadius: 8, background: act ? "var(--accent-soft)" : "var(--surface-hi)", color: act ? "var(--accent)" : "var(--text-3)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name={S.DRAFT_TYPE_ICON[d.type] || "doc"} size={16} /></span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.35, color: act ? "var(--text)" : "var(--text-2)" }}>{d.title}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, color: st.color }}><span style={{ width: 6, height: 6, borderRadius: 99, background: st.color }} />{st.label}</span>
                      <span style={{ color: "var(--text-4)", fontSize: 11 }}>·</span>
                      <span className="mono" style={{ fontSize: 10.5, color: "var(--text-4)" }}>{d.type}</span>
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
            <div style={{ height: "100%", display: "grid", placeItems: "center", color: "var(--text-4)", fontSize: 13.5 }}>Select a draft.</div>
          ) : <DraftDetail key={entry.id} d={entry} nav={nav} setStatus={setStatus} />}
        </div>
      </div>
    </div>
  );
}

function DraftDetail({ d, nav, setStatus }) {
  const st = S.DRAFT_STATUS[d.status];
  const f = S.FEATURES.find(x => x.id === d.featureId);
  const decided = d.status === "approved" || d.status === "rejected";
  return (
    <div className="fade-up" style={{ maxWidth: 680, margin: "0 auto", padding: "calc(var(--gap) * 1.3) var(--gap)" }}>
      {/* type + status */}
      <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 14 }}>
        <span style={{ width: 38, height: 38, borderRadius: 9, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name={S.DRAFT_TYPE_ICON[d.type] || "doc"} size={19} /></span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="mono" style={{ fontSize: 10.5, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-4)" }}>{d.type}</div>
        </div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 11px", borderRadius: 999, fontSize: 12, fontWeight: 600, color: st.color, background: `color-mix(in oklch, ${st.color} 13%, transparent)`, border: `1px solid color-mix(in oklch, ${st.color} 28%, transparent)` }}>
          <span style={{ width: 6, height: 6, borderRadius: 99, background: st.color }} />{st.label}
        </span>
      </div>

      <h1 style={{ margin: 0, fontSize: 23, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.25 }}>{d.title}</h1>

      {/* meta */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 13, fontSize: 12.5, color: "var(--text-3)", flexWrap: "wrap" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon name="sparkle" size={14} style={{ color: "var(--accent)" }} />{d.by}</span>
        <span>·</span><span>{d.created}</span>
        {f && <><span>·</span><button onClick={() => nav("feature", f.id)} className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--text-2)", fontWeight: 600 }}><Icon name="features" size={14} />{f.name}</button></>}
      </div>

      <p style={{ margin: "18px 0 0", fontSize: 14.5, color: "var(--text-2)", lineHeight: 1.6 }}>{d.summary}</p>

      {/* body */}
      <div style={{ marginTop: 18, padding: "18px 20px", borderRadius: "var(--r-lg)", background: "var(--bg-2)", border: "1px solid var(--line)" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--text-4)", marginBottom: 12 }}>Generated content</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          {d.body.map((b, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ width: 5, height: 5, borderRadius: 99, background: "var(--accent)", marginTop: 9, flexShrink: 0 }} />
              <span style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.55 }}>{b}</span>
            </div>
          ))}
        </div>
      </div>

      {/* grounding note */}
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 14, padding: "11px 14px", borderRadius: "var(--r-md)", background: "color-mix(in oklch, var(--accent) 6%, var(--surface))", border: "1px solid var(--accent-line)" }}>
        <Icon name="shield" size={15} style={{ color: "var(--accent)", flexShrink: 0 }} />
        <span style={{ fontSize: 12.5, color: "var(--text-3)", lineHeight: 1.4 }}>Grounded in the product graph — events, health, and standards for {f ? f.name : "this feature"}. No external facts invented.</span>
      </div>

      {/* actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 20, flexWrap: "wrap" }}>
        {!decided ? (
          <>
            <Btn variant="primary" icon="check" onClick={() => setStatus(d.id, "approved")}>Approve</Btn>
            <Btn variant="ghost" icon="features" onClick={() => nav("workshop", "story")}>Edit in workshop</Btn>
            <Btn variant="ghost" icon="library">Save to Library</Btn>
            <div style={{ flex: 1 }} />
            <button onClick={() => setStatus(d.id, "rejected")} className="hov ring" title="Reject" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 14px", borderRadius: "var(--r-md)", border: "1px solid var(--line)", color: "var(--risk)", fontSize: 13.5, fontWeight: 600 }}
              onMouseEnter={e => { e.currentTarget.style.background = "color-mix(in oklch, var(--risk) 12%, transparent)"; e.currentTarget.style.borderColor = "color-mix(in oklch, var(--risk) 30%, transparent)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "var(--line)"; }}>
              <Icon name="x" size={15} /> Reject
            </button>
          </>
        ) : (
          <>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600, color: st.color }}>
              <Icon name={d.status === "approved" ? "checkCircle" : "x"} size={17} />{d.status === "approved" ? "Approved" : "Rejected"}
            </span>
            <div style={{ flex: 1 }} />
            {d.status === "approved" && <Btn variant="ghost" icon="library" onClick={() => nav("library")}>Open in Library</Btn>}
            <Btn variant="bare" onClick={() => setStatus(d.id, "review")} style={{ color: "var(--text-3)" }}>Reopen</Btn>
          </>
        )}
      </div>
    </div>
  );
}

export { Drafts };
