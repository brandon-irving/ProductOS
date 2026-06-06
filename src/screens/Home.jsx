/* ===== HOME — product cockpit ===== */
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
import { Card, SectionTitle, Btn, Kbd, ProductAvatar, HealthRing, StatusPill, overallHealth } from "../primitives.jsx";

export function Home({ nav, product }) {
  const feats = S.featuresForProduct(product.id);
  const dist = {
    healthy: feats.filter(f => f.status === "healthy").length,
    attention: feats.filter(f => ["attention", "risk"].includes(f.status)).length,
    data: feats.filter(f => ["needsData", "review"].includes(f.status)).length,
    unowned: feats.filter(f => f.status === "unowned").length,
    changed: feats.filter(f => f.status === "changed").length,
  };
  const avg = feats.length ? Math.round(feats.reduce((a, f) => a + overallHealth(f.health), 0) / feats.length) : 0;
  const attn = S.ATTENTION.filter(a => a.productId === product.id);
  const drafts = S.DRAFTS.filter(d => d.productId === product.id);
  const brief = S.CHANGES.filter(c => c.productId === product.id);

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: "var(--gap)" }}>
      {/* header */}
      <header className="fade-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 8, gap: 20 }}>
        <div style={{ minWidth: 0, display: "flex", alignItems: "center", gap: 14 }}>
          <ProductAvatar product={product} size={46} />
          <div style={{ minWidth: 0 }}>
            <div className="mono" style={{ fontSize: 12, letterSpacing: ".12em", color: "var(--text-4)", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 8 }}>{product.name}<span style={{ color: "var(--line-2)" }}>·</span>{product.kind}</div>
            <h1 style={{ margin: "4px 0 0", fontSize: "var(--h1)", fontWeight: 700, letterSpacing: "-0.025em", whiteSpace: "nowrap" }}>Good afternoon, Ben</h1>
          </div>
        </div>
        <div style={{ textAlign: "right", color: "var(--text-3)", fontSize: 13, flexShrink: 0 }}>
          <div style={{ fontWeight: 600, color: "var(--text-2)" }}>Wednesday, June 3</div>
          <div className="mono" style={{ fontSize: 11.5, marginTop: 2 }}>graph {product.changed}</div>
        </div>
      </header>

      {/* assistant prompt bar */}
      <div className="fade-up hov" onClick={() => nav("assistant")} style={{ animationDelay: ".04s", display: "flex", alignItems: "center", gap: 12, padding: "13px 16px",
        borderRadius: "var(--r-lg)", background: "var(--surface)", border: "1px solid var(--line)", cursor: "pointer", boxShadow: "var(--shadow-sm)" }}
        onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent-line)"} onMouseLeave={e => e.currentTarget.style.borderColor = "var(--line)"}>
        <span style={{ color: "var(--accent)", display: "grid", placeItems: "center" }}><Icon name="sparkle" size={19} /></span>
        <span style={{ color: "var(--text-3)", flex: 1, fontSize: 14.5 }}>Ask ProductOS about your features, work, flags, or metrics…</span>
        <Kbd>⌘K</Kbd>
      </div>

      {/* health overview */}
      <Card className="fade-up" style={{ animationDelay: ".08s" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 650 }}>Product health</h2>
            <span style={{ color: "var(--text-3)", fontSize: 13 }}>{feats.length} tracked features · {product.name}</span>
          </div>
          <Btn variant="bare" size="sm" iconRight="arrowRight" onClick={() => nav("features")}>View all</Btn>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "auto 1px 1fr", gap: 26, alignItems: "center" }}>
          {/* score */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <HealthRing value={avg} size={66} sw={6} />
            <div>
              <div style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 600 }}>Avg health</div>
              <div style={{ fontSize: 14, marginTop: 2, color: "var(--text-2)" }}>across portfolio</div>
            </div>
          </div>
          <div style={{ width: 1, height: 56, background: "var(--line)" }} />
          {/* distribution */}
          <div>
            <div style={{ display: "flex", height: 10, borderRadius: 99, overflow: "hidden", gap: 2, marginBottom: 12 }}>
              <Seg n={dist.healthy} col="var(--ok)" total={feats.length} />
              <Seg n={dist.changed} col="var(--info)" total={feats.length} />
              <Seg n={dist.data} col="var(--muted-status)" total={feats.length} />
              <Seg n={dist.attention} col="var(--warn)" total={feats.length} />
              <Seg n={dist.unowned} col="var(--violet)" total={feats.length} />
            </div>
            <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
              <Legend col="var(--ok)" label="Healthy" n={dist.healthy} />
              <Legend col="var(--info)" label="Recently changed" n={dist.changed} />
              <Legend col="var(--muted-status)" label="Needs data" n={dist.data} />
              <Legend col="var(--warn)" label="Needs attention" n={dist.attention} />
              <Legend col="var(--violet)" label="Unowned" n={dist.unowned} />
            </div>
          </div>
        </div>
      </Card>

      {/* two-column */}
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "var(--gap)", alignItems: "start" }}>
        {/* left */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap)" }}>
          {/* needs attention */}
          <div className="fade-up" style={{ animationDelay: ".12s" }}>
            <SectionTitle right={<span style={{ fontSize: 12, color: attn.length ? "var(--risk)" : "var(--ok)", fontWeight: 600, whiteSpace: "nowrap" }}>{attn.length} items</span>}>Needs your attention</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {attn.length === 0 && (
                <Card pad={false} style={{ padding: "20px", display: "flex", alignItems: "center", gap: 13 }}>
                  <span style={{ width: 32, height: 32, borderRadius: 8, display: "grid", placeItems: "center", flexShrink: 0, color: "var(--ok)", background: "color-mix(in oklch, var(--ok) 14%, transparent)" }}><Icon name="checkCircle" size={17} /></span>
                  <div style={{ fontSize: 13.5, color: "var(--text-2)" }}>All clear in {product.name} — nothing needs your attention right now.</div>
                </Card>
              )}
              {attn.map((a, i) => (
                <Card key={i} pad={false} onClick={() => nav("feature", a.featureId)} style={{ padding: "13px 15px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                    <span style={{ width: 32, height: 32, borderRadius: 8, display: "grid", placeItems: "center", flexShrink: 0,
                      color: `var(--${a.kind === "muted" ? "muted-status" : a.kind})`,
                      background: `color-mix(in oklch, var(--${a.kind === "muted" ? "muted-status" : a.kind}) 14%, transparent)` }}>
                      <Icon name={a.icon} size={17} />
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{a.feature}</div>
                      <div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.text}</div>
                    </div>
                    <span className="mono" style={{ fontSize: 11, color: "var(--text-4)", flexShrink: 0 }}>{a.time}</span>
                    <Icon name="chevronRight" size={16} style={{ color: "var(--text-4)" }} />
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* daily brief / recent changes */}
          <div className="fade-up" style={{ animationDelay: ".16s" }}>
            <SectionTitle sub="Since yesterday across connected tools" right={<Btn variant="bare" size="sm" iconRight="arrowRight" onClick={() => nav("assistant")}>Full brief</Btn>}>Daily product brief</SectionTitle>
            <Card pad={false} style={{ overflow: "hidden" }}>
              {brief.length === 0 && <div style={{ padding: "16px", fontSize: 13, color: "var(--text-3)" }}>No changes since yesterday.</div>}
              {brief.map((c, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 13, padding: "13px 16px", borderTop: i ? "1px solid var(--line)" : "none" }}>
                  <Icon name={c.icon} size={16} style={{ color: "var(--text-3)", flexShrink: 0 }} />
                  <div style={{ fontSize: 13.5, color: "var(--text-2)" }}>
                    {c.text} <span className="mono" style={{ color: "var(--text)", fontSize: 12.5 }}>{c.em}</span>
                    <span style={{ color: "var(--text-4)" }}> — {c.sub}</span>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>

        {/* right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap)" }}>
          {/* drafts */}
          <div className="fade-up" style={{ animationDelay: ".14s" }}>
            <SectionTitle right={<Btn variant="bare" size="sm" iconRight="arrowRight" onClick={() => nav("drafts")}>Queue · {drafts.length}</Btn>}>Drafts awaiting approval</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {drafts.length === 0 && (
                <Card pad={false} style={{ padding: "16px", fontSize: 13, color: "var(--text-3)" }}>No drafts awaiting approval.</Card>
              )}
              {drafts.map((d, i) => (
                <Card key={i} pad={false} style={{ padding: "13px 15px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 9 }}>
                    <span className="mono" style={{ fontSize: 10.5, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-4)" }}>{d.type}</span>
                    <StatusPill status="needsData" size="sm" />
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 3 }}>{d.title}</div>
                  <div style={{ fontSize: 12.5, color: "var(--text-3)", marginBottom: 12 }}>{d.target}</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Btn size="sm" variant="primary" icon="check" style={{ flex: 1 }}>Approve</Btn>
                    <Btn size="sm" variant="ghost" onClick={() => nav("drafts")}>Review</Btn>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* scheduled */}
          <div className="fade-up" style={{ animationDelay: ".18s" }}>
            <SectionTitle right={<Btn variant="bare" size="sm" icon="plus">New</Btn>}>Scheduled automations</SectionTitle>
            <Card pad={false}>
              {[
                { name: "Daily standup digest", when: "Weekdays · 8:30 AM", icon: "calendar" },
                { name: "Weekly feature health", when: "Mondays · 9:00 AM", icon: "trend" },
                { name: "Analytics coverage audit", when: "Fridays · 4:00 PM", icon: "analytics" },
              ].map((a, i) => (
                <div key={i} className="hov" style={{ display: "flex", alignItems: "center", gap: 11, padding: "12px 15px", borderTop: i ? "1px solid var(--line)" : "none", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--surface-2)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <Icon name={a.icon} size={16} style={{ color: "var(--text-3)" }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{a.name}</div>
                    <div className="mono" style={{ fontSize: 11, color: "var(--text-4)", marginTop: 1 }}>{a.when}</div>
                  </div>
                  <span style={{ width: 7, height: 7, borderRadius: 99, background: "var(--ok)" }} />
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>

      <div style={{ height: 8 }} />
    </div>
  );
}

function Seg({ n, col, total }) {
  if (!n) return null;
  return <div title={n} style={{ width: `${(n / total) * 100}%`, background: col, borderRadius: 2 }} />;
}
function Legend({ col, label, n }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12.5, color: "var(--text-3)" }}>
      <span style={{ width: 8, height: 8, borderRadius: 2, background: col }} />
      {label} <span className="tnum" style={{ color: "var(--text-2)", fontWeight: 700 }}>{n}</span>
    </span>
  );
}

export default Home;
