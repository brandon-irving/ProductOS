import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
/* ===== EVENTS — first-party event ingestion + explorer ===== */

const EV_FILTERS = [
  { id: "all", label: "All" },
  { id: "mapped", label: "Mapped" },
  { id: "unmapped", label: "Unmapped" },
  { id: "unknown", label: "Unknown" },
];

const EV_STATUS = {
  mapped:   { label: "Mapped",   color: "var(--ok)" },
  unmapped: { label: "Unmapped", color: "var(--violet)" },
  unknown:  { label: "Unknown",  color: "var(--risk)" },
};

function Events({ nav, product }) {
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);     // expanded def name
  const [sdk, setSdk] = useState(false);      // install modal

  const defs = S.eventDefsForProduct(product.id);
  const mapped = defs.filter(d => d.status === "mapped");
  const unmapped = defs.filter(d => d.status === "unmapped");
  const warnings = defs.filter(d => d.warn && d.warn.length);

  let list = defs;
  if (filter !== "all") list = list.filter(d => d.status === filter);
  if (q) list = list.filter(d => d.name.toLowerCase().includes(q.toLowerCase()));

  const featOf = (id) => S.FEATURES.find(f => f.id === id);

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: 18 }}>
      {/* header */}
      <header className="fade-up" style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <ProductAvatar product={product} size={30} />
            <h1 style={{ margin: 0, fontSize: "var(--h1)", fontWeight: 700, letterSpacing: "-0.025em" }}>Events</h1>
          </div>
          <p style={{ margin: "8px 0 0", color: "var(--text-3)", fontSize: 14 }}>First-party analytics ingested straight from <strong style={{ color: "var(--text-2)", fontWeight: 600 }}>{product.name}</strong> — the source of truth that drives feature health.</p>
        </div>
        <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
          <Btn variant="ghost" icon="branch" onClick={() => nav("discovery")}>Discover features</Btn>
          <Btn variant="primary" icon="zap" onClick={() => setSdk(true)}>Install SDK</Btn>
        </div>
      </header>

      {/* ingestion stat row */}
      <div className="fade-up" style={{ animationDelay: ".04s", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <EvStat icon="bolt" label="Events · 24h" value="2.16M" sub="prod + staging" tone="var(--text)" />
        <EvStat icon="check" label="Mapped to features" value={`${mapped.length}/${defs.length}`} sub="of tracked events" tone="var(--ok)" />
        <EvStat icon="branch" label="Unmapped" value={String(unmapped.length)} sub="discovery candidates" tone="var(--violet)" onClick={() => setFilter("unmapped")} />
        <EvStat icon="alert" label="Validation warnings" value={String(warnings.length)} sub="schema gaps" tone="var(--warn)" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 18, alignItems: "start" }}>
        {/* LEFT — event definitions (tracking plan) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 6, padding: 4, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 999 }}>
              {EV_FILTERS.map(f => (
                <button key={f.id} onClick={() => setFilter(f.id)} className="hov" style={{ padding: "6px 13px", borderRadius: 999, fontSize: 12.5, fontWeight: 600,
                  color: filter === f.id ? "var(--accent-fg)" : "var(--text-3)", background: filter === f.id ? "var(--accent)" : "transparent" }}>{f.label}</button>
              ))}
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 13px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--r-md)", width: 200 }}>
              <Icon name="search" size={15} style={{ color: "var(--text-4)" }} />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search events…" style={{ border: "none", background: "none", outline: "none", color: "var(--text)", flex: 1, fontSize: 13, fontFamily: "var(--font-mono)" }} />
            </div>
          </div>

          <Card pad={false} className="fade-up" style={{ animationDelay: ".06s", overflow: "hidden" }}>
            {/* column header */}
            <div style={{ display: "grid", gridTemplateColumns: "minmax(180px,1.6fr) 1fr 90px 30px", gap: 12, padding: "11px 16px", borderBottom: "1px solid var(--line)", fontSize: 10.5, color: "var(--text-4)", fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase" }}>
              <span>Event</span><span>Mapped feature</span><span style={{ textAlign: "right" }}>Volume</span><span />
            </div>
            {list.map((d, i) => {
              const ex = open === d.name;
              const f = featOf(d.featureId);
              return (
                <div key={d.name} style={{ borderTop: i ? "1px solid var(--line)" : "none" }}>
                  <button onClick={() => setOpen(ex ? null : d.name)} className="hov" style={{ width: "100%", display: "grid", gridTemplateColumns: "minmax(180px,1.6fr) 1fr 90px 30px", gap: 12, alignItems: "center", padding: "12px 16px", textAlign: "left" }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--surface-2)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <div style={{ minWidth: 0, display: "flex", alignItems: "center", gap: 9 }}>
                      <span style={{ width: 7, height: 7, borderRadius: 99, background: EV_STATUS[d.status].color, flexShrink: 0 }} />
                      <span className="mono" style={{ fontSize: 12.5, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.name}</span>
                      {d.warn && d.warn.length > 0 && <Icon name="alert" size={13} style={{ color: "var(--warn)", flexShrink: 0 }} />}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      {f ? <span className="hov" onClick={(e) => { e.stopPropagation(); nav("feature", f.id); }} style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-2)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", display: "inline-block", maxWidth: "100%" }}>{f.name}</span>
                        : <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 600, color: EV_STATUS[d.status].color }}><span style={{ width: 5, height: 5, borderRadius: 99, background: EV_STATUS[d.status].color }} />{EV_STATUS[d.status].label}</span>}
                    </div>
                    <span className="mono tnum" style={{ fontSize: 12, color: "var(--text-3)", textAlign: "right" }}>{d.vol}</span>
                    <Icon name="chevronDown" size={15} style={{ color: "var(--text-4)", transform: ex ? "rotate(180deg)" : "none", transition: "transform .15s ease" }} />
                  </button>
                  {ex && (
                    <div className="fade-in" style={{ padding: "4px 16px 18px 32px", display: "flex", flexDirection: "column", gap: 14 }}>
                      <p style={{ margin: 0, fontSize: 13, color: "var(--text-3)", lineHeight: 1.5 }}>{d.desc}</p>
                      {d.warn && d.warn.map((w, j) => (
                        <div key={j} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 12px", borderRadius: "var(--r-md)", background: "color-mix(in oklch, var(--warn) 10%, transparent)", border: "1px solid color-mix(in oklch, var(--warn) 26%, transparent)" }}>
                          <Icon name="alert" size={15} style={{ color: "var(--warn)", flexShrink: 0 }} />
                          <span style={{ fontSize: 12.5, color: "var(--text-2)" }}>{w}</span>
                        </div>
                      ))}
                      {/* properties + coverage */}
                      {d.props.length > 0 && (
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--text-4)", marginBottom: 10 }}>Properties</div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                            {d.props.map(p => (
                              <div key={p.n} style={{ display: "grid", gridTemplateColumns: "minmax(110px,1fr) 70px 1fr 46px", gap: 12, alignItems: "center" }}>
                                <span className="mono" style={{ fontSize: 12, color: "var(--text-2)" }}>{p.n}</span>
                                <span className="mono" style={{ fontSize: 11, color: "var(--text-4)" }}>{p.t}{p.req && <span style={{ color: "var(--risk)" }}> *</span>}</span>
                                <div style={{ height: 5, borderRadius: 99, background: "var(--track)", overflow: "hidden" }}>
                                  <div style={{ height: "100%", width: `${p.cov}%`, borderRadius: 99, background: p.cov >= 98 ? "var(--ok)" : p.req ? "var(--warn)" : "var(--info)" }} />
                                </div>
                                <span className="mono tnum" style={{ fontSize: 11.5, color: p.cov >= 98 ? "var(--text-3)" : "var(--warn)", textAlign: "right" }}>{p.cov}%</span>
                              </div>
                            ))}
                          </div>
                          <div style={{ fontSize: 11, color: "var(--text-4)", marginTop: 9 }}><span className="mono" style={{ color: "var(--risk)" }}>*</span> required · bar shows property coverage across received events</div>
                        </div>
                      )}
                      {/* actions */}
                      <div style={{ display: "flex", gap: 8 }}>
                        {d.status === "mapped"
                          ? <Btn size="sm" variant="ghost" iconRight="arrowUpRight" onClick={() => nav("feature", d.featureId)}>Open feature</Btn>
                          : <MapAction nav={nav} />}
                        {d.warn && d.warn.length > 0 && <Btn size="sm" variant="solid" icon="sparkle" onClick={() => nav("drafts")}>Draft a fix</Btn>}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            {list.length === 0 && <div style={{ padding: 28, textAlign: "center", color: "var(--text-4)", fontSize: 13 }}>No events match.</div>}
          </Card>

          {/* auto-captured props reference */}
          <Card className="fade-up" style={{ animationDelay: ".1s" }}>
            <SectionTitle sub="Attached to every event by the ProductOS SDK — no instrumentation needed">Auto-captured context</SectionTitle>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
              {S.AUTO_PROPS.map(p => <span key={p} className="mono" style={{ fontSize: 11.5, padding: "4px 9px", borderRadius: 6, background: "var(--surface-2)", border: "1px solid var(--line)", color: "var(--text-3)" }}>{p}</span>)}
            </div>
          </Card>
        </div>

        {/* RIGHT — live stream */}
        <Card pad={false} className="fade-up" style={{ animationDelay: ".08s", position: "sticky", top: "var(--gap)", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "14px 16px", borderBottom: "1px solid var(--line)" }}>
            <span style={{ width: 8, height: 8, borderRadius: 99, background: "var(--ok)", animation: "pulse 1.4s infinite", flexShrink: 0 }} />
            <h2 style={{ margin: 0, fontSize: 14.5, fontWeight: 650, flex: 1 }}>Live stream</h2>
            <span className="mono" style={{ fontSize: 10.5, color: "var(--text-4)" }}>POST /v1/capture</span>
          </div>
          <div style={{ maxHeight: 520, overflowY: "auto" }}>
            {S.EVENT_FEED.map((e, i) => {
              const f = featOf(e.featureId);
              const flagcol = e.flag === "warn" ? "var(--warn)" : e.flag === "unmapped" ? "var(--violet)" : e.flag === "unknown" ? "var(--risk)" : "var(--ok)";
              return (
                <div key={i} className="hov" onClick={() => f && nav("feature", f.id)} style={{ padding: "11px 16px", borderTop: i ? "1px solid var(--line)" : "none", cursor: f ? "pointer" : "default" }}
                  onMouseEnter={ev => { if (f) ev.currentTarget.style.background = "var(--surface-2)"; }} onMouseLeave={ev => ev.currentTarget.style.background = "transparent"}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 99, background: flagcol }} />
                    <span className="mono" style={{ fontSize: 12, color: "var(--text)", flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.name}</span>
                    <span className="mono" style={{ fontSize: 10.5, color: "var(--text-4)", flexShrink: 0 }}>{e.time}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 7, paddingLeft: 14, flexWrap: "wrap" }}>
                    {f ? <span style={{ fontSize: 11, color: "var(--text-3)" }}>{f.name}</span>
                      : <span className="mono" style={{ fontSize: 10, color: flagcol, fontWeight: 600 }}>{e.flag}</span>}
                    <span className="mono" style={{ fontSize: 10.5, color: "var(--text-4)" }}>{e.path}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ padding: "10px 16px", borderTop: "1px solid var(--line)", textAlign: "center" }}>
            <span className="mono" style={{ fontSize: 11, color: "var(--text-4)" }}>streaming · {S.EVENT_FEED.length} recent</span>
          </div>
        </Card>
      </div>

      {sdk && <SdkModal onClose={() => setSdk(false)} />}
      <div style={{ height: 8 }} />
    </div>
  );
}

function EvLbl({ children }) {
  return <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--text-4)", marginBottom: 9 }}>{children}</div>;
}

function EvStat({ icon, label, value, sub, tone, onClick }) {
  return (
    <Card pad={false} onClick={onClick} style={{ padding: "15px 17px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <Icon name={icon} size={15} style={{ color: tone }} />
        <span style={{ fontSize: 11.5, color: "var(--text-3)", fontWeight: 600 }}>{label}</span>
      </div>
      <div className="tnum" style={{ fontSize: 25, fontWeight: 700, letterSpacing: "-0.02em", color: tone }}>{value}</div>
      <div style={{ fontSize: 11.5, color: "var(--text-4)", marginTop: 2 }}>{sub}</div>
    </Card>
  );
}

/* inline "map this event to a feature" control for unmapped events */
function MapAction({ nav }) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(null);
  if (picked) return <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12.5, fontWeight: 600, color: "var(--ok)" }}><Icon name="checkCircle" size={15} />Mapped to {picked}</span>;
  return (
    <div style={{ position: "relative" }}>
      <Btn size="sm" variant="primary" icon="link" onClick={() => setOpen(o => !o)}>Map to feature</Btn>
      {open && (
        <div className="fade-in" style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 30, width: 240, background: "var(--surface)", border: "1px solid var(--line-2)", borderRadius: "var(--r-md)", boxShadow: "var(--shadow)", padding: 6 }}>
          {S.FEATURES.filter(f => f.productId === "player-tracking").map(f => (
            <button key={f.id} onClick={() => { setPicked(f.name); setOpen(false); }} className="hov" style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, padding: "8px 9px", borderRadius: 7, textAlign: "left", fontSize: 12.5, fontWeight: 600 }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--surface-2)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: S.STATUS[f.status].color, flexShrink: 0 }} />{f.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* SDK install modal */
function SdkModal({ onClose }) {
  const endpoints = ["POST /v1/capture", "POST /v1/batch", "POST /v1/page", "POST /v1/identify", "POST /v1/error", "POST /v1/rum"];
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "color-mix(in oklch, var(--bg) 55%, transparent)", backdropFilter: "blur(4px)", display: "grid", placeItems: "center", padding: 24 }}>
      <div onClick={e => e.stopPropagation()} className="fade-up" style={{ width: "min(680px, 100%)", maxHeight: "88vh", overflowY: "auto", background: "var(--surface)", border: "1px solid var(--line-2)", borderRadius: "var(--r-xl)", boxShadow: "var(--shadow)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 22px", borderBottom: "1px solid var(--line)" }}>
          <span style={{ width: 36, height: 36, borderRadius: 9, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name="zap" size={19} /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 650 }}>Install the web SDK</h2>
            <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>Send first-party events to ProductOS in minutes</div>
          </div>
          <button onClick={onClose} className="hov" style={{ width: 32, height: 32, borderRadius: 8, display: "grid", placeItems: "center", color: "var(--text-3)" }}><Icon name="x" size={17} /></button>
        </div>
        <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 9 }}>
              <EvLbl>1 · Install &amp; initialize</EvLbl>
              <span className="mono" style={{ fontSize: 11, color: "var(--text-4)" }}>npm i @productos/web</span>
            </div>
            <pre className="mono" style={{ margin: 0, padding: "16px 18px", borderRadius: "var(--r-md)", background: "var(--bg-2)", border: "1px solid var(--line)", color: "var(--text-2)", fontSize: 12.5, lineHeight: 1.65, overflowX: "auto" }}>{S.SDK_SNIPPET}</pre>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <div>
              <EvLbl>SDK methods</EvLbl>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {S.SDK_METHODS.map(m => <span key={m} className="mono" style={{ fontSize: 11.5, padding: "4px 9px", borderRadius: 6, background: "var(--surface-2)", border: "1px solid var(--line)", color: "var(--text-2)" }}>{m}</span>)}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-4)", marginTop: 10, lineHeight: 1.5 }}>Auto session + anonymous IDs, batching, retry, opt-out, and debug mode are built in.</div>
            </div>
            <div>
              <EvLbl>Ingestion endpoints</EvLbl>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {endpoints.map(e => <span key={e} className="mono" style={{ fontSize: 11.5, color: "var(--text-3)" }}>{e}</span>)}
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "16px 22px", borderTop: "1px solid var(--line)" }}>
          <span style={{ fontSize: 12, color: "var(--text-4)" }}>Manage keys in Settings → API keys</span>
          <div style={{ display: "flex", gap: 9 }}><Btn variant="ghost" onClick={onClose}>Close</Btn><Btn variant="primary" icon="check">Copy snippet</Btn></div>
        </div>
      </div>
    </div>
  );
}

export { Events };
