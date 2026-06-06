import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
/* ===== PRODUCTS — portfolio of onboardable apps & initiatives ===== */

function Products({ nav, setProduct, currentId, workspace }) {
  const [filter, setFilter] = useState("all");
  const all = S.productsForWorkspace(workspace.id);
  const live = all.filter(p => p.phase === "live");
  const onboarding = all.filter(p => p.phase !== "live");

  let list = all;
  if (filter === "apps") list = all.filter(p => p.kind === "App");
  else if (filter === "initiatives") list = all.filter(p => p.kind === "Initiative");
  else if (filter === "onboarding") list = onboarding;
  else if (filter === "live") list = live;

  const members = new Set();
  all.forEach(p => p.team.forEach(m => members.add(m.initials)));

  const FILTERS = [
    { id: "all", label: "All" },
    { id: "live", label: "Live" },
    { id: "onboarding", label: "Onboarding" },
    { id: "apps", label: "Apps" },
    { id: "initiatives", label: "Initiatives" },
  ];

  const open = (p) => {
    if (p.phase === "live") { setProduct(p.id); nav("home"); }
    else nav("onboarding", p.id);
  };

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: 18 }}>
      {/* header */}
      <header className="fade-up" style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 style={{ margin: 0, fontSize: "var(--h1)", fontWeight: 700, letterSpacing: "-0.025em" }}>Products</h1>
          <p style={{ margin: "6px 0 0", color: "var(--text-3)", fontSize: 14 }}>Apps and initiatives across <strong style={{ color: "var(--text-2)", fontWeight: 600 }}>{workspace.name}</strong>. Each product is onboarded independently and moves through the same lifecycle.</p>
        </div>
        <Btn variant="primary" icon="plus" onClick={() => nav("onboarding", "new")} style={{ flexShrink: 0 }}>Add product</Btn>
      </header>

      {/* summary strip */}
      <div className="fade-up" style={{ animationDelay: ".04s", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <SummaryStat n={all.length} label="Products" icon="pkg" />
        <SummaryStat n={live.length} label="Live" icon="checkCircle" color="var(--ok)" />
        <SummaryStat n={onboarding.length} label="Onboarding" icon="sparkle" color="var(--accent)" />
        <SummaryStat n={members.size} label="People" icon="users" />
      </div>

      {/* phase distribution legend */}
      <div className="fade-up" style={{ animationDelay: ".06s", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 6, padding: 4, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 999 }}>
          {FILTERS.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} className="hov" style={{ padding: "6px 13px", borderRadius: 999, fontSize: 12.5, fontWeight: 600,
              color: filter === f.id ? "var(--accent-fg)" : "var(--text-3)", background: filter === f.id ? "var(--accent)" : "transparent" }}>{f.label}</button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          {S.PHASES.map(ph => (
            <span key={ph.key} style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12, color: "var(--text-3)" }}>
              <span style={{ width: 8, height: 8, borderRadius: 99, background: ph.color }} />{ph.label}
            </span>
          ))}
        </div>
      </div>

      {/* product grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {list.map((p, i) => (
          <ProductCard key={p.id} p={p} delay={i * 0.04} onOpen={() => open(p)} isCurrent={p.id === currentId} nav={nav} />
        ))}
        {filter === "all" && (
          <button onClick={() => nav("onboarding", "new")} className="hov fade-up" style={{ animationDelay: `${list.length * 0.04}s`, minHeight: 220, borderRadius: "var(--r-lg)",
            border: "1px dashed var(--line-2)", background: "transparent", color: "var(--text-3)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, padding: 24 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent-line)"; e.currentTarget.style.background = "color-mix(in oklch, var(--accent) 5%, transparent)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--line-2)"; e.currentTarget.style.background = "transparent"; }}>
            <span style={{ width: 44, height: 44, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)", display: "grid", placeItems: "center", color: "var(--accent)" }}><Icon name="plus" size={22} /></span>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 14.5, fontWeight: 650, color: "var(--text-2)" }}>Onboard a new product</div>
              <div style={{ fontSize: 12.5, color: "var(--text-4)", marginTop: 3 }}>An app or an initiative — connect its tools and map its surface</div>
            </div>
          </button>
        )}
      </div>
      <div style={{ height: 8 }} />
    </div>
  );
}

function SummaryStat({ n, label, icon, color }) {
  return (
    <Card pad={false} style={{ padding: "15px 17px", display: "flex", alignItems: "center", gap: 13 }}>
      <span style={{ width: 38, height: 38, borderRadius: 10, display: "grid", placeItems: "center", flexShrink: 0,
        background: color ? `color-mix(in oklch, ${color} 14%, transparent)` : "var(--surface-hi)", color: color || "var(--text-3)" }}><Icon name={icon} size={19} /></span>
      <div>
        <div className="tnum" style={{ fontSize: 22, fontWeight: 700, lineHeight: 1 }}>{n}</div>
        <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 3 }}>{label}</div>
      </div>
    </Card>
  );
}

function ProductCard({ p, delay, onOpen, isCurrent, nav }) {
  const curPhase = S.phaseIndexOf(p);
  const live = p.phase === "live";
  const stepLabel = live ? p.note : `Step ${p.step} of ${S.OB_STEPS.length} · ${p.note}`;

  return (
    <Card className="fade-up" onClick={onOpen} style={{ animationDelay: `${delay}s`, display: "flex", flexDirection: "column", gap: 0, padding: 0, overflow: "hidden" }}>
      <div style={{ padding: "18px 20px 16px" }}>
        {/* top row */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 13, marginBottom: 14 }}>
          <ProductAvatar product={p} size={44} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
              <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1.2 }}>{p.name}</span>
              <span style={{ flexShrink: 0, marginTop: 1 }}><PhasePill phase={p.phase} size="sm" /></span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 7 }}>
              <KindBadge kind={p.kind} />
              {isCurrent && <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--accent)", background: "var(--accent-soft)", padding: "2px 7px", borderRadius: 5 }}>Current</span>}
            </div>
            <p style={{ margin: "9px 0 0", fontSize: 13, color: "var(--text-3)", lineHeight: 1.45 }}>{p.tagline}</p>
          </div>
        </div>

        {/* phase tracker */}
        <div style={{ padding: "2px 4px 0" }}>
          <PhaseTrack current={curPhase} dot={24} />
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
            <Icon name={live ? "checkCircle" : "clock"} size={13} style={{ color: live ? "var(--ok)" : "var(--text-4)", flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>{stepLabel}</span>
          </div>
        </div>
      </div>

      {/* footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "13px 20px", borderTop: "1px solid var(--line)", background: "var(--surface-2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11, minWidth: 0 }}>
          <TeamStack members={p.team} size={26} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12, color: "var(--text-3)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              <span style={{ color: "var(--text-2)", fontWeight: 600 }}>{p.lead.name}</span> +{p.team.length - 1}
            </div>
            <div className="mono" style={{ fontSize: 10.5, color: "var(--text-4)", marginTop: 1 }}>{p.integrations}/{p.intTotal} tools · {p.changed}</div>
          </div>
        </div>
        <Btn size="sm" variant={live ? "ghost" : "primary"} iconRight="arrowRight" onClick={(e) => { e.stopPropagation(); onOpen(); }} style={{ flexShrink: 0 }}>
          {live ? "Enter" : "Resume setup"}
        </Btn>
      </div>
    </Card>
  );
}

export { Products };
