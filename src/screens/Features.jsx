import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
import { ContextPackModal } from "./ContextPack.jsx";
/* ===== FEATURES — list + rich feature card ===== */

const FILTERS = [
  { id: "all", label: "All" },
  { id: "risk", label: "At Risk" },
  { id: "attention", label: "Needs Attention" },
  { id: "needsData", label: "Needs Data" },
  { id: "unowned", label: "Unowned" },
  { id: "healthy", label: "Healthy" },
];

function Features({ nav, product }) {
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [view, setView] = useState("list");
  const mode = useHealthMode();

  const base = S.featuresForProduct(product.id);
  let feats = base;
  if (filter !== "all") feats = base.filter(f => f.status === filter);
  if (filter === "attention") feats = base.filter(f => f.status === "attention");
  if (q) feats = feats.filter(f => f.name.toLowerCase().includes(q.toLowerCase()) || f.category.toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: 18 }}>
      <header className="fade-up" style={{ marginTop: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
              <ProductAvatar product={product} size={30} />
              <h1 style={{ margin: 0, fontSize: "var(--h1)", fontWeight: 700, letterSpacing: "-0.025em" }}>Features</h1>
            </div>
            <p style={{ margin: "8px 0 0", color: "var(--text-3)", fontSize: 14 }}>The product graph for <strong style={{ color: "var(--text-2)", fontWeight: 600 }}>{product.name}</strong> — mapped to routes, code, flags, events, docs &amp; design.</p>
          </div>
          <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
            <Btn variant="ghost" icon="sparkle" onClick={() => nav("assistant")}>Ask about features</Btn>
            <Btn variant="primary" icon="plus" onClick={() => nav("workshop")}>New feature</Btn>
          </div>
        </div>
      </header>

      {/* toolbar */}
      <div className="fade-up" style={{ animationDelay: ".05s", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 6, padding: 4, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 999 }}>
          {FILTERS.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} className="hov" style={{
              padding: "6px 13px", borderRadius: 999, fontSize: 12.5, fontWeight: 600,
              color: filter === f.id ? "var(--accent-fg)" : "var(--text-3)",
              background: filter === f.id ? "var(--accent)" : "transparent",
            }}>{f.label}</button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 13px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--r-md)", width: 230 }}>
          <Icon name="search" size={15} style={{ color: "var(--text-4)" }} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search features…" style={{ border: "none", background: "none", outline: "none", color: "var(--text)", flex: 1, fontSize: 13 }} />
        </div>
        <div style={{ display: "flex", gap: 2, padding: 3, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--r-md)" }}>
          {[["list", "list"], ["grid", "grid"], ["map", "branch"]].map(([v, ic]) => (
            <button key={v} onClick={() => setView(v)} className="hov" title={v} style={{ padding: 7, borderRadius: 7, color: view === v ? "var(--text)" : "var(--text-4)", background: view === v ? "var(--surface-hi)" : "transparent" }}><Icon name={ic} size={16} /></button>
          ))}
        </div>
      </div>

      {/* discovery banner */}
      <div className="fade-up hov" style={{ animationDelay: ".08s", display: "flex", alignItems: "center", gap: 14, padding: "13px 16px", borderRadius: "var(--r-lg)",
        background: "color-mix(in oklch, var(--accent) 7%, var(--surface))", border: "1px solid var(--accent-line)" }}>
        <span style={{ color: "var(--accent)" }}><Icon name="sparkle" size={20} /></span>
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: 13.5, fontWeight: 600 }}>Discovery found {S.DISCOVERY.length} new feature candidates</span>
          <span style={{ color: "var(--text-3)", fontSize: 13.5 }}> — {S.DISCOVERY.map(d => d.name).join(", ")}</span>
        </div>
        <Btn size="sm" variant="solid" onClick={() => nav("discovery")}>Review queue</Btn>
      </div>

      {/* list */}
      {view !== "map" ? (
        <div style={{ display: view === "grid" ? "grid" : "block", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {view === "list" && (
            <div style={{ display: "grid", gridTemplateColumns: "minmax(220px,2fr) 110px 1fr 130px 90px", gap: 12, padding: "0 16px 8px", fontSize: 11, color: "var(--text-4)", fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase" }}>
              <span>Feature</span><span>Status</span><span>Health</span><span>Owner</span><span style={{ textAlign: "right" }}>Signals</span>
            </div>
          )}
          {feats.map((f, i) => view === "grid"
            ? <FeatureGridCard key={f.id} f={f} onClick={() => nav("feature", f.id)} delay={i * 0.03} />
            : <FeatureRow key={f.id} f={f} onClick={() => nav("feature", f.id)} delay={i * 0.03} />)}
        </div>
      ) : <ProductMap feats={feats} nav={nav} />}
    </div>
  );
}

function FeatureRow({ f, onClick, delay }) {
  const sigCount = Object.values(f.signals).reduce((a, b) => a + b.length, 0);
  const oh = overallHealth(f.health);
  return (
    <Card pad={false} onClick={onClick} className="fade-up" style={{ animationDelay: `${delay}s`, padding: "14px 16px", marginBottom: 10 }}>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(220px,2fr) 110px 1fr 130px 90px", gap: 12, alignItems: "center" }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ fontSize: 14.5, fontWeight: 650, whiteSpace: "nowrap" }}>{f.name}</span>
            <span className="mono" style={{ fontSize: 10.5, color: "var(--text-4)", padding: "1px 6px", borderRadius: 5, border: "1px solid var(--line)", flexShrink: 0 }}>{f.category}</span>
          </div>
          <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.blurb}</div>
        </div>
        <div><StatusPill status={f.status} size="sm" /></div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, height: 6, borderRadius: 99, background: "var(--track)", overflow: "hidden", maxWidth: 90 }}>
            <div style={{ height: "100%", width: `${oh}%`, background: healthColor(oh), borderRadius: 99 }} />
          </div>
          <span className="tnum" style={{ fontSize: 12.5, fontWeight: 700, color: healthColor(oh) }}>{oh}</span>
        </div>
        <div><Owner initials={f.ownerInitials} name={f.owner || "—"} size={20} /></div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8 }}>
          <Trend dir={f.trend} pct={f.trendPct} />
          <span className="mono" style={{ fontSize: 11.5, color: "var(--text-4)" }}>{sigCount}</span>
          <Icon name="chevronRight" size={15} style={{ color: "var(--text-4)" }} />
        </div>
      </div>
    </Card>
  );
}

function FeatureGridCard({ f, onClick, delay }) {
  const oh = overallHealth(f.health);
  return (
    <Card onClick={onClick} className="fade-up" style={{ animationDelay: `${delay}s` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 650 }}>{f.name}</div>
          <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 2 }}>{f.category} · {f.product}</div>
        </div>
        <HealthRing value={oh} size={40} sw={4} />
      </div>
      <p style={{ margin: "0 0 14px", fontSize: 13, color: "var(--text-3)", lineHeight: 1.45 }}>{f.blurb}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <StatusPill status={f.status} size="sm" />
        <Owner initials={f.ownerInitials} name={f.owner ? "" : ""} size={22} />
      </div>
    </Card>
  );
}

/* ===== RICH FEATURE CARD (detail) ===== */
function FeatureDetail({ id, nav }) {
  const f = S.FEATURES.find(x => x.id === id) || S.FEATURES[0];
  const oh = overallHealth(f.health);
  const mode = useHealthMode();
  const [pack, setPack] = useState(false);

  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: 18 }}>
      {/* breadcrumb */}
      <button onClick={() => nav("features")} className="hov fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "var(--text-3)", fontSize: 13, fontWeight: 600, marginTop: 8, alignSelf: "flex-start" }}>
        <Icon name="arrowRight" size={15} style={{ transform: "rotate(180deg)" }} /> Features
      </button>

      {/* header */}
      <header className="fade-up" style={{ animationDelay: ".03s", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, letterSpacing: "-0.025em", whiteSpace: "nowrap" }}>{f.name}</h1>
            <StatusPill status={f.status} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 12, flexWrap: "wrap", fontSize: 13, color: "var(--text-3)" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon name="grid" size={14} />{f.category}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon name="pkg" size={14} />{f.product}</span>
            <Owner initials={f.ownerInitials} name={f.owner || "Unowned"} size={20} />
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon name="sparkle" size={14} style={{ color: "var(--accent)" }} /><span className="tnum">{f.confidence}%</span> confidence</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon name="clock" size={14} />changed {f.changed}</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 9, flexShrink: 0 }}>
          <Btn variant="ghost" icon="zap" onClick={() => setPack(true)}>Context pack</Btn>
          <Btn variant="primary" icon="plus" onClick={() => nav("workshop", "story")}>New story</Btn>
        </div>
      </header>

      {/* assistant summary */}
      <div className="fade-up" style={{ animationDelay: ".06s", display: "flex", gap: 13, padding: "16px 18px", borderRadius: "var(--r-lg)",
        background: "color-mix(in oklch, var(--accent) 7%, var(--surface))", border: "1px solid var(--accent-line)" }}>
        <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: 1 }}><Icon name="sparkle" size={19} /></span>
        <div>
          <div className="mono" style={{ fontSize: 10.5, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 5, fontWeight: 600 }}>Assistant read</div>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: "var(--text)" }}>{f.summary}</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18, alignItems: "start" }}>
        {/* health profile */}
        <Card className="fade-up" style={{ animationDelay: ".09s" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 650 }}>Health profile</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <HealthRing value={oh} size={44} sw={5} />
              <Trend dir={f.trend} pct={f.trendPct} />
            </div>
          </div>
          <HealthViz health={f.health} mode={mode} />
        </Card>

        {/* assistant suggestions */}
        <Card className="fade-up" style={{ animationDelay: ".12s" }}>
          <h2 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 650 }}>Suggestions</h2>
          {f.suggestions.length ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {f.suggestions.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ color: "var(--accent)", marginTop: 2, flexShrink: 0 }}><Icon name="sparkle" size={14} /></span>
                  <span style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.4, flex: 1 }}>{s}</span>
                </div>
              ))}
              <Btn variant="solid" size="sm" icon="plus" style={{ marginTop: 6, alignSelf: "flex-start" }} onClick={() => nav("workshop", "story")}>Draft work from these</Btn>
            </div>
          ) : <p style={{ margin: 0, fontSize: 13.5, color: "var(--text-3)" }}>No action needed. This feature is healthy and well-instrumented.</p>}
        </Card>
      </div>

      {/* connected signals */}
      <Card className="fade-up" style={{ animationDelay: ".15s" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 650 }}>Connected signals</h2>
          <span style={{ fontSize: 12.5, color: "var(--text-3)" }}>Evidence linking intent to implementation</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 28px" }}>
          {Object.entries(f.signals).map(([kind, vals]) => (
            <div key={kind}>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 9 }}>
                <Icon name={S.SIGNAL_META[kind].icon} size={14} style={{ color: "var(--text-3)" }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-2)" }}>{S.SIGNAL_META[kind].label}</span>
                <span className="tnum" style={{ fontSize: 11, color: "var(--text-4)" }}>{vals.length}</span>
              </div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {vals.length ? vals.map((v, i) => <SignalChip key={i} kind={kind} value={v} />)
                  : <span style={{ fontSize: 12.5, color: "var(--text-4)", fontStyle: "italic" }}>none — gap</span>}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div style={{ height: 8 }} />
      {pack && <ContextPackModal featureId={f.id} nav={nav} onClose={() => setPack(false)} />}
    </div>
  );
}

/* ===== PRODUCT MAP (simple graph view) ===== */
function ProductMap({ feats, nav }) {
  return (
    <Card className="fade-up">
      <SectionTitle sub="Feature → routes · flags · events · code · design">Product map</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {feats.map(f => {
          const chips = [
            ...f.signals.routes.slice(0,1).map(v => ["routes", v]),
            ...f.signals.flags.slice(0,1).map(v => ["flags", v]),
            ...f.signals.events.slice(0,1).map(v => ["events", v]),
            ...f.signals.repos.slice(0,1).map(v => ["repos", v]),
          ];
          return (
            <div key={f.id} className="hov" onClick={() => nav("feature", f.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 13px", borderRadius: "var(--r-md)", cursor: "pointer", border: "1px solid var(--line)" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--surface-2)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <span style={{ width: 8, height: 8, borderRadius: 99, background: S.STATUS[f.status].color, flexShrink: 0 }} />
              <span style={{ fontSize: 13.5, fontWeight: 650, width: 170, flexShrink: 0 }}>{f.name}</span>
              <Icon name="chevronRight" size={13} style={{ color: "var(--text-4)", flexShrink: 0 }} />
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap", flex: 1 }}>
                {chips.map(([k, v], i) => <SignalChip key={i} kind={k} value={v} />)}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export { Features, FeatureDetail };
