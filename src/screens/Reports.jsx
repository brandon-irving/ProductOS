import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, SignalChip, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";

/* ===== REPORTS ===== */
const REPORT_DEFS = [
  { id: "health", name: "Weekly feature health", icon: "trend", desc: "Which features improved, declined, or lack data", last: "Generated Mon · 9:00 AM", status: "ok", metric: "+2 healthy" },
  { id: "sprint", name: "Sprint readiness", icon: "checkCircle", desc: "Stories missing acceptance criteria, designs, or analytics", last: "Generated 2h ago", status: "warn", metric: "3 not ready" },
  { id: "release", name: "Release readiness", icon: "pkg", desc: "Flags off, PRs unmerged, docs & events missing", last: "On demand", status: "risk", metric: "1 at risk" },
  { id: "coverage", name: "Analytics coverage audit", icon: "analytics", desc: "Routes without events; flags without success metrics", last: "Generated Fri · 4:00 PM", status: "warn", metric: "3 gaps" },
  { id: "flags", name: "Feature flag audit", icon: "flag", desc: "Stale, fully-rolled-out, or unmeasured flags", last: "On demand", status: "ok", metric: "2 stale" },
  { id: "risk", name: "Product risk report", icon: "shield", desc: "Reliability, ownership, and delivery risk by feature", last: "Generated 1d ago", status: "ok", metric: "1 risk" },
];

function Reports({ nav }) {
  const [gen, setGen] = useState(null); // null | reportDef

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: 18 }}>
      <header className="fade-up" style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 style={{ margin: 0, fontSize: "var(--h1)", fontWeight: 700, letterSpacing: "-0.025em" }}>Reports</h1>
          <p style={{ margin: "6px 0 0", color: "var(--text-3)", fontSize: 14 }}>Generated &amp; scheduled views across your product graph.</p>
        </div>
        <Btn variant="primary" icon="plus" onClick={() => setGen(REPORT_DEFS[0])} style={{ flexShrink: 0 }}>Generate report</Btn>
      </header>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {REPORT_DEFS.map((r, i) => (
          <Card key={i} onClick={() => setGen(r)} className="fade-up" style={{ animationDelay: `${i * 0.03}s` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <span style={{ width: 38, height: 38, borderRadius: 9, background: "var(--surface-hi)", color: "var(--text-2)", display: "grid", placeItems: "center" }}><Icon name={r.icon} size={19} /></span>
              <span style={{ fontSize: 12, fontWeight: 700, color: `var(--${r.status === "ok" ? "ok" : r.status})` }}>{r.metric}</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 650, marginBottom: 4 }}>{r.name}</div>
            <p style={{ margin: "0 0 12px", fontSize: 13, color: "var(--text-3)", lineHeight: 1.45 }}>{r.desc}</p>
            <div className="mono" style={{ fontSize: 11, color: "var(--text-4)" }}>{r.last}</div>
          </Card>
        ))}
      </div>
      {gen && <GenerateReportModal nav={nav} def={gen} onClose={() => setGen(null)} />}
    </div>
  );
}

function GenerateReportModal({ nav, def, onClose }) {
  const [type, setType] = useState(def.id);
  const [scope, setScope] = useState("Performance Lab");
  const [range, setRange] = useState("Last 7 days");
  const [dest, setDest] = useState("Library");
  const [schedule, setSchedule] = useState(false);
  const [phase, setPhase] = useState("config"); // config | running | done
  const cur = REPORT_DEFS.find(r => r.id === type) || REPORT_DEFS[0];

  const run = () => {
    setPhase("running");
    setTimeout(() => setPhase("done"), 1400);
  };

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "color-mix(in oklch, var(--bg) 55%, transparent)", backdropFilter: "blur(4px)", display: "grid", placeItems: "center", padding: 24 }}>
      <div onClick={e => e.stopPropagation()} className="fade-up" style={{ width: "min(640px, 100%)", maxHeight: "88vh", overflowY: "auto", background: "var(--surface)", border: "1px solid var(--line-2)", borderRadius: "var(--r-xl)", boxShadow: "var(--shadow)" }}>
        {/* header */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 22px", borderBottom: "1px solid var(--line)" }}>
          <span style={{ width: 36, height: 36, borderRadius: 9, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name={phase === "done" ? "checkCircle" : "reports"} size={19} /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 650, whiteSpace: "nowrap" }}>{phase === "done" ? "Report ready" : "Generate report"}</h2>
            <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{phase === "done" ? `${cur.name} · ${range}` : "Configure and run a report across your graph"}</div>
          </div>
          <button onClick={onClose} className="hov" style={{ width: 32, height: 32, borderRadius: 8, display: "grid", placeItems: "center", color: "var(--text-3)" }}><Icon name="x" size={17} /></button>
        </div>

        {phase === "config" && (
          <div style={{ padding: 22 }}>
            <FieldLbl>Report type</FieldLbl>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, marginBottom: 20 }}>
              {REPORT_DEFS.map(r => (
                <button key={r.id} onClick={() => setType(r.id)} className="hov" style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 13px", borderRadius: "var(--r-md)", textAlign: "left",
                  border: type === r.id ? "1px solid var(--accent-line)" : "1px solid var(--line)", background: type === r.id ? "var(--accent-soft)" : "var(--surface-2)" }}>
                  <Icon name={r.icon} size={17} style={{ color: type === r.id ? "var(--accent)" : "var(--text-3)", flexShrink: 0 }} />
                  <span style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1.2 }}>{r.name}</span>
                </button>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
              <div>
                <FieldLbl>Scope</FieldLbl>
                <Segmented options={["Performance Lab", "All teams"]} value={scope} onChange={setScope} />
              </div>
              <div>
                <FieldLbl>Time range</FieldLbl>
                <Segmented options={["Last 7 days", "Last 30 days", "Quarter"]} value={range} onChange={setRange} />
              </div>
            </div>
            <FieldLbl>Destination</FieldLbl>
            <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
              {[["Library", "library"], ["Slack", "send"], ["Confluence", "doc"]].map(([d, ic]) => (
                <button key={d} onClick={() => setDest(d)} className="hov" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "10px", borderRadius: "var(--r-md)", fontSize: 13, fontWeight: 600,
                  border: dest === d ? "1px solid var(--accent-line)" : "1px solid var(--line)", background: dest === d ? "var(--accent-soft)" : "var(--surface-2)", color: dest === d ? "var(--text)" : "var(--text-3)" }}>
                  <Icon name={ic} size={15} />{d}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", borderRadius: "var(--r-md)", background: "var(--surface-2)", border: "1px solid var(--line)" }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>Run on a schedule</div>
                <div style={{ fontSize: 12, color: "var(--text-3)" }}>Turn this into a recurring automation</div>
              </div>
              <Toggle on={schedule} />
            </div>
          </div>
        )}

        {phase === "running" && (
          <div style={{ padding: "56px 22px", textAlign: "center" }}>
            <div style={{ width: 40, height: 40, margin: "0 auto 18px", border: "3px solid var(--track)", borderTopColor: "var(--accent)", borderRadius: 99, animation: "spin .8s linear infinite" }} />
            <div style={{ fontSize: 14.5, fontWeight: 600 }}>Querying your product graph…</div>
            <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 4 }}>Reading features, flags, events &amp; delivery signals</div>
          </div>
        )}

        {phase === "done" && (
          <div style={{ padding: 22 }}>
            <Card pad={false} style={{ padding: "16px 18px", marginBottom: 14 }}>
              <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
                <Icon name="sparkle" size={16} style={{ color: "var(--accent)", marginTop: 2, flexShrink: 0 }} />
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--text)" }}>Across <strong>{scope}</strong> over the {range.toLowerCase()}: 2 features improved, 1 declined. <strong style={{ color: "var(--warn)" }}>3 features</strong> have analytics gaps and <strong style={{ color: "var(--risk)" }}>Real-Time Court Vision</strong> is at risk from a latency regression.</p>
              </div>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 6 }}>
              {[["Healthy", "2", "var(--ok)"], ["Need data", "3", "var(--warn)"], ["At risk", "1", "var(--risk)"]].map(([l, n, c]) => (
                <div key={l} style={{ padding: "14px", borderRadius: "var(--r-md)", background: "var(--surface-2)", border: "1px solid var(--line)", textAlign: "center" }}>
                  <div className="tnum" style={{ fontSize: 24, fontWeight: 700, color: c }}>{n}</div>
                  <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* footer */}
        <div style={{ display: "flex", justifyContent: phase === "done" ? "flex-end" : "space-between", alignItems: "center", gap: 10, padding: "16px 22px", borderTop: "1px solid var(--line)" }}>
          {phase === "config" && <>
            <span style={{ fontSize: 12, color: "var(--text-4)" }}>Saved to {dest}{schedule ? " · scheduled" : ""}</span>
            <div style={{ display: "flex", gap: 9 }}><Btn variant="ghost" onClick={onClose}>Cancel</Btn><Btn variant="primary" icon="sparkle" onClick={run}>Generate</Btn></div>
          </>}
          {phase === "running" && <span style={{ fontSize: 12, color: "var(--text-4)" }}>This usually takes a few seconds…</span>}
          {phase === "done" && <div style={{ display: "flex", gap: 9 }}><Btn variant="ghost" onClick={onClose}>Close</Btn><Btn variant="primary" icon="library" onClick={() => nav("library")}>Open in Library</Btn></div>}
        </div>
      </div>
    </div>
  );
}

function FieldLbl({ children }) {
  return <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--text-4)", marginBottom: 9 }}>{children}</div>;
}
function Segmented({ options, value, onChange }) {
  return (
    <div style={{ display: "flex", gap: 3, padding: 3, background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "var(--r-md)" }}>
      {options.map(o => (
        <button key={o} onClick={() => onChange(o)} className="hov" style={{ flex: 1, padding: "7px 8px", borderRadius: 7, fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap",
          color: value === o ? "var(--accent-fg)" : "var(--text-3)", background: value === o ? "var(--accent)" : "transparent" }}>{o}</button>
      ))}
    </div>
  );
}
export { Reports, GenerateReportModal, FieldLbl, Segmented };
