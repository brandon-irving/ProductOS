import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
/* ===== STANDARDS — best practices humans + agents follow, with audit ===== */

function Standards({ nav, product }) {
  const groups = S.STANDARD_GROUPS;
  const [cat, setCat] = useState("all");
  const [audit, setAudit] = useState(false);
  const [open, setOpen] = useState(null); // "groupId:idx" expanded violations

  const allRules = groups.flatMap(g => g.rules);
  const required = allRules.filter(r => r.sev === "required").length;
  const violations = allRules.filter(r => r.failIds.length > 0).length;
  const affected = new Set(groups.flatMap(g => g.rules.flatMap(r => r.failIds)));
  const passing = allRules.length - violations;

  const shown = cat === "all" ? groups : groups.filter(g => g.id === cat);
  const featOf = (id) => S.FEATURES.find(f => f.id === id);

  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: 18 }}>
      {/* header */}
      <header className="fade-up" style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 style={{ margin: 0, fontSize: "var(--h1)", fontWeight: 700, letterSpacing: "-0.025em" }}>Standards</h1>
          <p style={{ margin: "6px 0 0", color: "var(--text-3)", fontSize: 14, maxWidth: 640, lineHeight: 1.5 }}>The rules ProductOS holds your product graph to — and that AI agents must follow before changing a feature. Used in workshops, audits, context packs, and assistant answers.</p>
        </div>
        <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
          <Btn variant="ghost" icon="plus">Add standard</Btn>
          <Btn variant={audit ? "primary" : "solid"} icon="shield" onClick={() => setAudit(a => !a)}>{audit ? "Auditing" : "Run audit"}</Btn>
        </div>
      </header>

      {/* stat row */}
      <div className="fade-up" style={{ animationDelay: ".04s", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <StdStat label="Standards" value={String(allRules.length)} sub={`${required} required`} tone="var(--text)" />
        <StdStat label="Passing" value={String(passing)} sub="across the graph" tone="var(--ok)" />
        <StdStat label="Violations" value={String(violations)} sub="rules failing" tone="var(--warn)" onClick={() => setAudit(true)} />
        <StdStat label="Features affected" value={String(affected.size)} sub="need follow-up" tone="var(--risk)" />
      </div>

      {/* audit callout */}
      {audit && (
        <div className="fade-in" style={{ display: "flex", alignItems: "center", gap: 13, padding: "14px 16px", borderRadius: "var(--r-lg)", background: "color-mix(in oklch, var(--warn) 9%, var(--surface))", border: "1px solid color-mix(in oklch, var(--warn) 28%, transparent)" }}>
          <span style={{ color: "var(--warn)", flexShrink: 0 }}><Icon name="shield" size={20} /></span>
          <div style={{ flex: 1, fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.45 }}>Audit found <strong style={{ color: "var(--text)" }}>{violations} violations</strong> across {affected.size} features in {product.name}. Expand any failing rule to see the features and draft fixes.</div>
          <Btn size="sm" variant="solid" icon="sparkle" onClick={() => nav("drafts")}>Draft fixes</Btn>
        </div>
      )}

      {/* category tabs */}
      <div className="fade-up" style={{ animationDelay: ".06s", display: "flex", gap: 6, flexWrap: "wrap" }}>
        <CatChip id="all" label="All" icon="grid" cat={cat} setCat={setCat} />
        {groups.map(g => <CatChip key={g.id} id={g.id} label={g.name} icon={g.icon} cat={cat} setCat={setCat} accent={g.id === "agent"} />)}
      </div>

      {/* groups */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {shown.map((g, gi) => {
          const isAgent = g.id === "agent";
          const gViol = g.rules.filter(r => r.failIds.length > 0).length;
          return (
            <Card key={g.id} className="fade-up" pad={false} style={{ animationDelay: `${0.08 + gi * 0.03}s`,
              border: isAgent ? "1px solid var(--accent-line)" : "1px solid var(--line)",
              background: isAgent ? "color-mix(in oklch, var(--accent) 5%, var(--surface))" : "var(--surface)" }}>
              {/* group header */}
              <div style={{ display: "flex", alignItems: "center", gap: 13, padding: "16px 20px", borderBottom: "1px solid var(--line)" }}>
                <span style={{ width: 38, height: 38, borderRadius: 9, display: "grid", placeItems: "center", flexShrink: 0,
                  background: isAgent ? "var(--accent-soft)" : "var(--surface-hi)", color: isAgent ? "var(--accent)" : "var(--text-2)" }}><Icon name={g.icon} size={19} /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <h2 style={{ margin: 0, fontSize: 16, fontWeight: 650 }}>{g.name}</h2>
                    {isAgent && <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--accent)", background: "var(--accent-soft)", border: "1px solid var(--accent-line)", padding: "2px 8px", borderRadius: 999 }}>for AI agents</span>}
                  </div>
                  <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 2 }}>{g.blurb}</div>
                </div>
                {audit && (
                  <span style={{ flexShrink: 0, fontSize: 12, fontWeight: 700, color: gViol ? "var(--warn)" : "var(--ok)" }}>{gViol ? `${gViol} failing` : "All pass"}</span>
                )}
              </div>
              {/* rules */}
              <div>
                {g.rules.map((r, ri) => {
                  const failing = r.failIds.length > 0;
                  const key = g.id + ":" + ri;
                  const ex = open === key;
                  return (
                    <div key={ri} style={{ borderTop: ri ? "1px solid var(--line)" : "none" }}>
                      <div onClick={() => failing && audit && setOpen(ex ? null : key)} style={{ display: "flex", alignItems: "center", gap: 13, padding: "13px 20px", cursor: failing && audit ? "pointer" : "default" }}>
                        {/* status dot */}
                        {audit
                          ? <span style={{ width: 18, height: 18, borderRadius: 99, display: "grid", placeItems: "center", flexShrink: 0, background: failing ? "color-mix(in oklch, var(--warn) 16%, transparent)" : "color-mix(in oklch, var(--ok) 16%, transparent)" }}>
                              <Icon name={failing ? "alert" : "check"} size={11} sw={2.6} style={{ color: failing ? "var(--warn)" : "var(--ok)" }} />
                            </span>
                          : <Icon name="checkCircle" size={17} style={{ color: "var(--text-4)", flexShrink: 0 }} />}
                        <span style={{ flex: 1, fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.4 }}>{r.text}</span>
                        <SevBadge sev={r.sev} />
                        {audit && failing && (
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600, color: "var(--warn)", flexShrink: 0 }}>
                            {r.failIds.length} {r.failIds.length === 1 ? "feature" : "features"}
                            <Icon name="chevronDown" size={14} style={{ transform: ex ? "rotate(180deg)" : "none", transition: "transform .15s ease" }} />
                          </span>
                        )}
                      </div>
                      {ex && (
                        <div className="fade-in" style={{ padding: "0 20px 16px 51px", display: "flex", gap: 8, flexWrap: "wrap" }}>
                          {r.failIds.map(fid => {
                            const f = featOf(fid);
                            if (!f) return null;
                            return (
                              <button key={fid} onClick={() => nav("feature", fid)} className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 11px", borderRadius: "var(--r-md)", background: "var(--surface-2)", border: "1px solid var(--line)", fontSize: 12.5, fontWeight: 600 }}
                                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--line-2)"} onMouseLeave={e => e.currentTarget.style.borderColor = "var(--line)"}>
                                <span style={{ width: 7, height: 7, borderRadius: 99, background: S.STATUS[f.status].color }} />
                                {f.name}
                                <Icon name="arrowUpRight" size={13} style={{ color: "var(--text-4)" }} />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>

      {/* agent handoff note */}
      <Card pad={false} className="fade-up" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, background: "color-mix(in oklch, var(--accent) 7%, var(--surface))", border: "1px solid var(--accent-line)" }}>
        <Icon name="zap" size={18} style={{ color: "var(--accent)", flexShrink: 0 }} />
        <div style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.45, flex: 1 }}>Every context pack you export bundles the <strong>Agent standards</strong> above, so coding agents like Claude Code work inside your guardrails.</div>
        <Btn size="sm" variant="solid" iconRight="arrowRight" onClick={() => nav("features")}>Export a context pack</Btn>
      </Card>

      <div style={{ height: 8 }} />
    </div>
  );
}

function StdStat({ label, value, sub, tone, onClick }) {
  return (
    <Card pad={false} onClick={onClick} style={{ padding: "15px 17px" }}>
      <div className="tnum" style={{ fontSize: 25, fontWeight: 700, letterSpacing: "-0.02em", color: tone }}>{value}</div>
      <div style={{ fontSize: 12.5, color: "var(--text-2)", fontWeight: 600, marginTop: 4 }}>{label}</div>
      <div style={{ fontSize: 11.5, color: "var(--text-4)", marginTop: 1 }}>{sub}</div>
    </Card>
  );
}

function CatChip({ id, label, icon, cat, setCat, accent }) {
  const on = cat === id;
  return (
    <button onClick={() => setCat(id)} className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "7px 13px", borderRadius: 999, fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap",
      color: on ? "var(--accent-fg)" : "var(--text-3)", background: on ? "var(--accent)" : "var(--surface)", border: on ? "1px solid transparent" : "1px solid var(--line)" }}>
      <Icon name={icon} size={14} style={{ color: on ? "var(--accent-fg)" : accent ? "var(--accent)" : "var(--text-4)" }} />{label}
    </button>
  );
}

function SevBadge({ sev }) {
  const req = sev === "required";
  const col = req ? "var(--info)" : "var(--text-4)";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "2px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600, flexShrink: 0,
      color: req ? col : "var(--text-3)", background: req ? "color-mix(in oklch, var(--info) 12%, transparent)" : "var(--surface-2)",
      border: req ? "1px solid color-mix(in oklch, var(--info) 26%, transparent)" : "1px solid var(--line)" }}>
      {req ? "Required" : "Recommended"}
    </span>
  );
}

export { Standards };
