import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
/* ===== CONTEXT PACK — structured export for AI coding agents ===== */

function ContextPackModal({ featureId, onClose, nav }) {
  const f = S.FEATURES.find(x => x.id === featureId) || S.FEATURES[0];
  const oh = overallHealth(f.health);
  const [dest, setDest] = useState("Claude Code");
  const [saved, setSaved] = useState(false);

  // required analytics properties, pulled from the tracking plan
  const defs = S.EVENT_DEFS.filter(d => d.featureId === f.id);
  const reqProps = defs.map(d => ({ name: d.name, props: d.props.filter(p => p.req) })).filter(d => d.props.length);
  const agentRules = (S.STANDARD_GROUPS.find(g => g.id === "agent") || { rules: [] }).rules;

  const checklist = [
    "Confirm events fire in development before merge",
    "Confirm required properties are present on every event",
    "Confirm ProductOS feature health updates after deploy",
    "Update this context pack if behavior changes",
  ];

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "color-mix(in oklch, var(--bg) 55%, transparent)", backdropFilter: "blur(5px)", display: "grid", placeItems: "center", padding: 24 }}>
      <div onClick={e => e.stopPropagation()} className="fade-up" style={{ width: "min(760px, 100%)", maxHeight: "90vh", display: "flex", flexDirection: "column", background: "var(--surface)", border: "1px solid var(--line-2)", borderRadius: "var(--r-xl)", boxShadow: "var(--shadow)", overflow: "hidden" }}>
        {/* header */}
        <div style={{ display: "flex", alignItems: "center", gap: 13, padding: "18px 22px", borderBottom: "1px solid var(--line)", flexShrink: 0 }}>
          <span style={{ width: 38, height: 38, borderRadius: 9, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name="zap" size={20} /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 650, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Context pack · {f.name}</h2>
            <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>Structured feature context an AI coding agent can safely build from</div>
          </div>
          <button onClick={onClose} className="hov" style={{ width: 32, height: 32, borderRadius: 8, display: "grid", placeItems: "center", color: "var(--text-3)", flexShrink: 0 }}><Icon name="x" size={17} /></button>
        </div>

        {/* doc body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "22px 24px", background: "var(--bg-2)" }}>
          <div style={{ maxWidth: 640, margin: "0 auto", display: "flex", flexDirection: "column", gap: 20 }}>
            {/* title block */}
            <div>
              <div className="mono" style={{ fontSize: 11, color: "var(--text-4)", letterSpacing: ".05em" }}># Context Pack</div>
              <h1 style={{ margin: "4px 0 0", fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>{f.name}</h1>
              <p style={{ margin: "10px 0 0", fontSize: 14.5, color: "var(--text-2)", lineHeight: 1.6 }}>{f.summary}</p>
            </div>

            {/* meta grid */}
            <CpSection icon="owner" title="Ownership & status">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <CpKV k="Owner" v={f.owner || "Unowned"} />
                <CpKV k="Product" v={f.product} />
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 12, color: "var(--text-4)", fontWeight: 600, width: 64 }}>Status</span><StatusPill status={f.status} size="sm" /></div>
                <CpKV k="Confidence" v={`${f.confidence}%`} />
              </div>
            </CpSection>

            {/* health */}
            <CpSection icon="trend" title={`Health · ${oh}`}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "7px 22px" }}>
                {S.DIMS.map(d => (
                  <div key={d} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 12, color: "var(--text-3)", width: 78 }}>{d}</span>
                    <div style={{ flex: 1, height: 5, borderRadius: 99, background: "var(--track)", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${f.health[d] == null ? 0 : f.health[d]}%`, background: healthColor(f.health[d]), borderRadius: 99 }} />
                    </div>
                    <span className="mono tnum" style={{ fontSize: 11.5, color: healthColor(f.health[d]), width: 26, textAlign: "right" }}>{f.health[d] == null ? "—" : f.health[d]}</span>
                  </div>
                ))}
              </div>
            </CpSection>

            {/* routes + events */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
              <CpSection icon="route" title="Routes">
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  {f.signals.routes.length ? f.signals.routes.map(r => <span key={r} className="mono" style={{ fontSize: 12, color: "var(--text-2)" }}>{r}</span>) : <span style={{ fontSize: 12.5, color: "var(--text-4)", fontStyle: "italic" }}>none mapped</span>}
                </div>
              </CpSection>
              <CpSection icon="analytics" title="Events">
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  {f.signals.events.length ? f.signals.events.map(e => <span key={e} className="mono" style={{ fontSize: 12, color: "var(--text-2)" }}>{e}</span>) : <span style={{ fontSize: 12.5, color: "var(--text-4)", fontStyle: "italic" }}>none mapped</span>}
                </div>
              </CpSection>
            </div>

            {/* required analytics properties */}
            {reqProps.length > 0 && (
              <CpSection icon="check" title="Required analytics properties">
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {reqProps.map(d => (
                    <div key={d.name}>
                      <span className="mono" style={{ fontSize: 12, color: "var(--text)" }}>{d.name}</span>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 5 }}>
                        {d.props.map(p => <span key={p.n} className="mono" style={{ fontSize: 11, padding: "2px 8px", borderRadius: 6, background: "var(--surface-2)", border: "1px solid var(--line)", color: "var(--text-3)" }}>{p.n}: {p.t}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </CpSection>
            )}

            {/* known issues */}
            {f.suggestions.length > 0 && (
              <CpSection icon="alert" title="Known issues & next actions">
                <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6 }}>
                  {f.suggestions.map((s, i) => <li key={i} style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.5 }}>{s}</li>)}
                </ul>
              </CpSection>
            )}

            {/* agent standards */}
            <CpSection icon="sparkle" title="Agent standards" accent>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {agentRules.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
                    <Icon name="check" size={14} sw={2.4} style={{ color: "var(--accent)", marginTop: 3, flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.45 }}>{r.text}</span>
                  </div>
                ))}
              </div>
            </CpSection>

            {/* validation checklist */}
            <CpSection icon="checkCircle" title="Validation checklist">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {checklist.map((c, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ width: 16, height: 16, borderRadius: 4, border: "1.5px solid var(--line-2)", flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: "var(--text-2)" }}>{c}</span>
                  </div>
                ))}
              </div>
            </CpSection>
          </div>
        </div>

        {/* footer */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 22px", borderTop: "1px solid var(--line)", flexShrink: 0, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, color: "var(--text-4)", fontWeight: 600 }}>For</span>
          <div style={{ display: "flex", gap: 4, padding: 3, background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "var(--r-md)" }}>
            {["Claude Code", "Cursor", "Codex"].map(d => (
              <button key={d} onClick={() => setDest(d)} className="hov" style={{ padding: "5px 11px", borderRadius: 7, fontSize: 12, fontWeight: 600,
                color: dest === d ? "var(--accent-fg)" : "var(--text-3)", background: dest === d ? "var(--accent)" : "transparent" }}>{d}</button>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <Btn variant="ghost" icon="library" onClick={() => { setSaved(true); }}>{saved ? "Saved" : "Save to Library"}</Btn>
          <Btn variant="ghost" icon="doc">Export .md</Btn>
          <Btn variant="primary" icon="check">Copy for {dest}</Btn>
        </div>
      </div>
    </div>
  );
}

function CpSection({ icon, title, accent, children }) {
  return (
    <div style={{ borderRadius: "var(--r-lg)", border: accent ? "1px solid var(--accent-line)" : "1px solid var(--line)", background: accent ? "color-mix(in oklch, var(--accent) 6%, var(--surface))" : "var(--surface)", padding: "15px 17px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <Icon name={icon} size={15} style={{ color: accent ? "var(--accent)" : "var(--text-3)" }} />
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: accent ? "var(--accent)" : "var(--text-3)" }}>{title}</span>
      </div>
      {children}
    </div>
  );
}

function CpKV({ k, v }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 12, color: "var(--text-4)", fontWeight: 600, width: 64, flexShrink: 0 }}>{k}</span>
      <span style={{ fontSize: 13, color: "var(--text-2)", fontWeight: 600 }}>{v}</span>
    </div>
  );
}

export { ContextPackModal };
