import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
/* ===== ONBOARDING — set up one product's brain (Connect → Map → Measure → Live) ===== */

const OB_TEAMS = ["Performance Lab", "Scouting Science", "Officiating Tech", "Sports Science", "New team…"];
const OB_HUES = [248, 152, 295, 52, 200, 16];

function Onboarding({ nav, productId, setProduct }) {
  const existing = productId && productId !== "new" ? S.productById(productId) : null;
  const fresh = !existing;

  const [name, setName] = useState(existing ? existing.name : "");
  const [kind, setKind] = useState(existing ? existing.kind : "App");
  const [hue, setHue] = useState(existing ? existing.hue : 248);
  const [step, setStep] = useState(existing ? Math.min(existing.step, S.OB_STEPS.length - 1) : 0);

  const steps = S.OB_STEPS;
  const icon = kind === "Initiative" ? "target" : "pkg";
  const product = { name: name || "New product", kind, hue, icon };
  const displayName = name || (fresh ? "New product" : existing.name);

  // phase index from current step
  const phaseIdx = S.PHASES.findIndex(p => p.key === steps[step].phase);
  const isLast = step === steps.length - 1;

  return (
    <div style={{ display: "flex", height: "100%" }}>
      {/* progress rail */}
      <aside style={{ width: 300, flexShrink: 0, borderRight: "1px solid var(--line)", padding: "var(--gap)", display: "flex", flexDirection: "column", background: "var(--bg-2)", overflowY: "auto" }}>
        <button onClick={() => nav("products")} className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "var(--text-3)", fontSize: 12.5, fontWeight: 600, marginBottom: 18, alignSelf: "flex-start", whiteSpace: "nowrap" }}>
          <Icon name="arrowRight" size={14} style={{ transform: "rotate(180deg)" }} /> All products
        </button>

        {/* product being set up */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <ProductAvatar product={product} size={44} />
          <div style={{ minWidth: 0 }}>
            <div className="mono" style={{ fontSize: 10.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-4)" }}>{fresh ? "Onboarding" : "Resuming setup"}</div>
            <div style={{ fontSize: 15.5, fontWeight: 700, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 200 }}>{displayName}</div>
          </div>
        </div>

        {/* phase tracker */}
        <div style={{ padding: "14px 14px 16px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--r-lg)", marginBottom: 20 }}>
          <PhaseTrack current={phaseIdx} showLabels dot={26} />
        </div>

        {/* step list */}
        <div className="mono" style={{ fontSize: 10.5, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-4)", marginBottom: 9, paddingLeft: 2 }}>Setup steps</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {steps.map((s, i) => {
            const phase = S.PHASES.find(p => p.key === s.phase);
            const done = i < step, active = i === step;
            return (
              <button key={s.key} onClick={() => setStep(i)} className="hov" style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 11px", borderRadius: "var(--r-md)", textAlign: "left",
                background: active ? "var(--surface)" : "transparent", border: active ? "1px solid var(--line)" : "1px solid transparent" }}>
                <span style={{ width: 24, height: 24, borderRadius: 99, display: "grid", placeItems: "center", flexShrink: 0,
                  background: done ? phase.color : active ? `color-mix(in oklch, ${phase.color} 16%, transparent)` : "var(--surface-hi)",
                  color: done ? "white" : active ? phase.color : "var(--text-4)" }}>
                  {done ? <Icon name="check" size={13} sw={2.6} /> : <Icon name={s.icon} size={13} />}
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: active ? "var(--text)" : done ? "var(--text-2)" : "var(--text-3)", whiteSpace: "nowrap" }}>{s.label}</div>
                </div>
                <span style={{ fontSize: 10.5, fontWeight: 600, color: phase.color, opacity: active || done ? 1 : 0.45 }}>{phase.label}</span>
              </button>
            );
          })}
        </div>

        <div style={{ flex: 1, minHeight: 16 }} />

        {/* what happens at Live */}
        <div style={{ display: "flex", gap: 10, padding: "12px 13px", borderRadius: "var(--r-md)", background: "color-mix(in oklch, var(--ok) 8%, var(--surface))", border: "1px solid color-mix(in oklch, var(--ok) 22%, transparent)" }}>
          <Icon name="checkCircle" size={16} style={{ color: "var(--ok)", flexShrink: 0, marginTop: 1 }} />
          <div style={{ fontSize: 11.5, color: "var(--text-3)", lineHeight: 1.45 }}>At <strong style={{ color: "var(--text-2)" }}>Live</strong>, {displayName}'s graph is active and the assistant starts drafting and auditing its work.</div>
        </div>
      </aside>

      {/* step content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "calc(var(--gap) * 1.6) var(--gap)" }}>
          {step === 0 && <StepProduct key="pr" name={name} setName={setName} kind={kind} setKind={setKind} hue={hue} setHue={setHue} fresh={fresh} />}
          {step === 1 && <StepTeam key="tm" existing={existing} />}
          {step === 2 && <StepConnect key="cn" />}
          {step === 3 && <StepSurface key="sf" name={displayName} kind={kind} />}
          {step === 4 && <StepDiscover key="dc" nav={nav} name={displayName} />}
          {step === 5 && <StepMeasure key="ms" name={displayName} />}

          {/* footer nav */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 30, paddingTop: 22, borderTop: "1px solid var(--line)" }}>
            <Btn variant="ghost" onClick={() => setStep(s => Math.max(0, s - 1))} style={{ visibility: step ? "visible" : "hidden" }}><Icon name="arrowRight" size={16} style={{ transform: "rotate(180deg)" }} />Back</Btn>
            {!isLast
              ? <Btn variant="primary" iconRight="arrowRight" onClick={() => setStep(s => s + 1)}>Continue</Btn>
              : <Btn variant="primary" icon="checkCircle" onClick={() => nav("products")}>Launch {displayName}</Btn>}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepHead({ eyebrow, title, sub }) {
  return (
    <div className="fade-up" style={{ marginBottom: 26 }}>
      <div className="mono" style={{ fontSize: 11.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 8 }}>{eyebrow}</div>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: "-0.025em" }}>{title}</h1>
      <p style={{ margin: "8px 0 0", color: "var(--text-3)", fontSize: 14.5, lineHeight: 1.5 }}>{sub}</p>
    </div>
  );
}

function Field({ label, children, hint }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-2)", display: "block", marginBottom: 7 }}>{label}</label>
      {children}
      {hint && <div style={{ fontSize: 12, color: "var(--text-4)", marginTop: 6 }}>{hint}</div>}
    </div>
  );
}
const inputStyle = { width: "100%", padding: "11px 14px", borderRadius: "var(--r-md)", background: "var(--surface)", border: "1px solid var(--line)", color: "var(--text)", outline: "none", fontSize: 14, fontFamily: "var(--font-ui)" };

/* ---- Step 1 · Product ---- */
function StepProduct({ name, setName, kind, setKind, hue, setHue, fresh }) {
  const icon = kind === "Initiative" ? "target" : "pkg";
  const [team, setTeam] = useState("Performance Lab");
  return (
    <div>
      <StepHead eyebrow="Step 1 · Product" title={fresh ? "What are you onboarding?" : "Product basics"}
        sub="A product can be an app your team ships or an initiative the team works on together. This anchors everything ProductOS builds for it." />
      <div className="fade-up" style={{ animationDelay: ".05s" }}>
        {/* live preview */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: "var(--r-lg)", background: "var(--surface)", border: "1px solid var(--line)", marginBottom: 20 }}>
          <ProductAvatar product={{ hue, icon }} size={46} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name || "New product"}</div>
            <div style={{ marginTop: 4 }}><KindBadge kind={kind} /></div>
          </div>
        </div>

        <Field label="Product name">
          <input style={inputStyle} value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Shot Quality Model, Officiating Review…" autoFocus={fresh} />
        </Field>

        <Field label="Type" hint="Apps are shipped surfaces. Initiatives are cross-cutting bodies of work a team rallies around.">
          <div style={{ display: "flex", gap: 10 }}>
            {[["App", "box", "A shippable app or surface"], ["Initiative", "target", "A focused, cross-team effort"]].map(([k, ic, desc]) => (
              <button key={k} onClick={() => setKind(k)} className="hov" style={{ flex: 1, display: "flex", gap: 11, alignItems: "flex-start", padding: "13px 15px", borderRadius: "var(--r-md)", textAlign: "left",
                border: kind === k ? "1px solid var(--accent-line)" : "1px solid var(--line)", background: kind === k ? "var(--accent-soft)" : "var(--surface)" }}>
                <Icon name={ic} size={18} style={{ color: kind === k ? "var(--accent)" : "var(--text-3)", marginTop: 1, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 650 }}>{k}</div>
                  <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{desc}</div>
                </div>
              </button>
            ))}
          </div>
        </Field>

        <Field label="Color">
          <div style={{ display: "flex", gap: 10 }}>
            {OB_HUES.map(h => (
              <button key={h} onClick={() => setHue(h)} className="hov" style={{ width: 38, height: 38, borderRadius: 10, border: hue === h ? "2px solid var(--text)" : "2px solid transparent",
                background: `linear-gradient(150deg, oklch(0.64 0.15 ${h}), oklch(0.5 0.15 ${h}))`, display: "grid", placeItems: "center" }}>
                {hue === h && <Icon name="check" size={16} sw={2.6} style={{ color: "white" }} />}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Owning team" hint="The team accountable for this product. They inherit it in their workspace.">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {OB_TEAMS.map(t => (
              <button key={t} onClick={() => setTeam(t)} className="hov" style={{ padding: "9px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap",
                border: team === t ? "1px solid var(--accent-line)" : "1px solid var(--line)", background: team === t ? "var(--accent-soft)" : "var(--surface)", color: team === t ? "var(--text)" : "var(--text-3)" }}>{t}</button>
            ))}
          </div>
        </Field>
      </div>
    </div>
  );
}

/* ---- Step 2 · Team ---- */
function StepTeam({ existing }) {
  const initial = existing ? existing.team : [S.PEOPLE.BI, S.PEOPLE.PN];
  const [members, setMembers] = useState(initial);
  const pool = Object.values(S.PEOPLE).filter(p => !members.some(m => m.initials === p.initials));
  const [vis, setVis] = useState("Team");
  return (
    <div>
      <StepHead eyebrow="Step 2 · Team" title="Who works on this?" sub="Add the people building this product. Members get access to its graph, drafts, and reports." />
      <div className="fade-up" style={{ animationDelay: ".05s" }}>
        <Field label="Members">
          <Card pad={false}>
            {members.map((m, i) => (
              <div key={m.initials} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 15px", borderTop: i ? "1px solid var(--line)" : "none" }}>
                <Owner initials={m.initials} name="" size={32} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600 }}>{m.name} {i === 0 && <span style={{ fontSize: 11, color: "var(--accent)", fontWeight: 600 }}>· Lead</span>}</div>
                  <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{m.role}</div>
                </div>
                <button onClick={() => setMembers(arr => arr.filter(x => x.initials !== m.initials))} className="hov" title="Remove" style={{ width: 28, height: 28, borderRadius: 7, display: "grid", placeItems: "center", color: "var(--text-4)" }}><Icon name="x" size={15} /></button>
              </div>
            ))}
          </Card>
        </Field>
        {pool.length > 0 && (
          <Field label="Add from your workspace">
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {pool.map(p => (
                <button key={p.initials} onClick={() => setMembers(arr => [...arr, p])} className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px 6px 7px", borderRadius: 999, border: "1px dashed var(--line-2)", background: "var(--surface)", color: "var(--text-2)", fontSize: 12.5, fontWeight: 600 }}>
                  <Owner initials={p.initials} name="" size={22} /> {p.name} <Icon name="plus" size={13} style={{ color: "var(--text-4)" }} />
                </button>
              ))}
            </div>
          </Field>
        )}
        <Field label="Default artifact visibility">
          <div style={{ display: "flex", gap: 8 }}>
            {["Private", "Team", "Workspace"].map(v => (
              <button key={v} onClick={() => setVis(v)} className="hov" style={{ flex: 1, padding: "11px", borderRadius: "var(--r-md)", fontSize: 13, fontWeight: 600,
                border: vis === v ? "1px solid var(--accent-line)" : "1px solid var(--line)", background: vis === v ? "var(--accent-soft)" : "var(--surface)", color: vis === v ? "var(--text)" : "var(--text-3)" }}>{v}</button>
            ))}
          </div>
        </Field>
      </div>
    </div>
  );
}

/* ---- Step 3 · Connect tools ---- */
function StepConnect() {
  const [items, setItems] = useState(S.INTEGRATIONS);
  const toggle = (id) => setItems(arr => arr.map(x => x.id === id ? { ...x, status: x.status === "available" ? "connected" : x.status } : x));
  const connected = items.filter(i => i.status === "connected").length;
  return (
    <div>
      <StepHead eyebrow="Step 3 · Connect tools" title="Connect this product's tools" sub="ProductOS reads from each tool to build one shared, searchable understanding of this product. Connect what you have — it works incrementally." />
      <div className="fade-up" style={{ animationDelay: ".04s", display: "flex", alignItems: "center", gap: 10, marginBottom: 16, fontSize: 13, color: "var(--text-3)" }}>
        <span className="tnum" style={{ fontWeight: 700, color: "var(--text)" }}>{connected}</span> of {items.length} connected
        <div style={{ flex: 1, height: 5, borderRadius: 99, background: "var(--track)", overflow: "hidden", maxWidth: 200 }}>
          <div style={{ height: "100%", width: `${(connected / items.length) * 100}%`, background: "var(--accent)", borderRadius: 99, transition: "width .3s ease" }} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
        {items.map((it, i) => (
          <div key={it.id} className="fade-up hov" style={{ animationDelay: `${0.05 + i * 0.025}s`, display: "flex", alignItems: "center", gap: 13, padding: "14px 15px", borderRadius: "var(--r-lg)",
            background: "var(--surface)", border: it.status === "connected" ? "1px solid var(--accent-line)" : "1px solid var(--line)" }}>
            <span style={{ width: 38, height: 38, borderRadius: 9, display: "grid", placeItems: "center", flexShrink: 0, background: "var(--surface-hi)", color: "var(--text-2)" }}><Icon name={it.icon} size={19} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 650, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.name}</div>
              <div style={{ fontSize: 12, color: "var(--text-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.purpose}</div>
            </div>
            {it.status === "connected" ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 600, color: "var(--ok)", whiteSpace: "nowrap", flexShrink: 0 }}><Icon name="checkCircle" size={14} />{it.meta}</span>
            ) : it.status === "syncing" ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 600, color: "var(--info)", whiteSpace: "nowrap", flexShrink: 0 }}><span style={{ width: 7, height: 7, borderRadius: 99, background: "var(--info)", animation: "pulse 1.4s infinite" }} />{it.meta}</span>
            ) : (
              <Btn size="sm" variant="solid" onClick={() => toggle(it.id)}>Connect</Btn>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Step 4 · Product surface ---- */
function StepSurface({ name, kind }) {
  const routes = ["/tracking/live", "/tracking/ingest", "/metrics/load", "/draft/rankings", "/api/v2/tracking"];
  return (
    <div>
      <StepHead eyebrow="Step 4 · Product surface" title="Map where it lives"
        sub={kind === "Initiative"
          ? `Tell ProductOS which routes, repos, and systems ${name} touches. This anchors feature discovery — no hardcoding.`
          : `Tell ProductOS where ${name} lives. This anchors feature discovery across your connected systems.`} />
      <Card className="fade-up" style={{ animationDelay: ".05s", marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Icon name="route" size={18} style={{ color: "var(--accent)" }} />
            <span style={{ fontWeight: 650, fontSize: 15 }}>{name}</span>
          </div>
          <span className="mono" style={{ fontSize: 11.5, color: "var(--text-4)" }}>3 environments</span>
        </div>
        <Field label="Main routes">
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
            {routes.map(r => <span key={r} className="mono" style={{ fontSize: 12.5, padding: "5px 10px", borderRadius: 7, background: "var(--surface-2)", border: "1px solid var(--line)", color: "var(--text-2)" }}>{r}</span>)}
            <button className="hov" style={{ fontSize: 12.5, padding: "5px 11px", borderRadius: 7, border: "1px dashed var(--line-2)", color: "var(--text-3)", display: "inline-flex", alignItems: "center", gap: 5 }}><Icon name="plus" size={13} /> add</button>
          </div>
        </Field>
        <Field label="Repositories">
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
            {["tracking-pipeline", "edge-infer", "metrics-service", "draft-model"].map(r => (
              <span key={r} className="mono" style={{ fontSize: 12.5, padding: "5px 10px", borderRadius: 7, background: "var(--surface-2)", border: "1px solid var(--line)", color: "var(--text-2)", display: "inline-flex", alignItems: "center", gap: 6 }}><Icon name="github" size={13} style={{ color: "var(--text-4)" }} />{r}</span>
            ))}
            <button className="hov" style={{ fontSize: 12.5, padding: "5px 11px", borderRadius: 7, border: "1px dashed var(--line-2)", color: "var(--text-3)", display: "inline-flex", alignItems: "center", gap: 5 }}><Icon name="plus" size={13} /> add</button>
          </div>
        </Field>
      </Card>
    </div>
  );
}

/* ---- Step 5 · Feature discovery ---- */
function StepDiscover({ nav, name }) {
  return (
    <div>
      <StepHead eyebrow="Step 5 · Feature discovery" title={`We found 18 possible features in ${name}`} sub="ProductOS scanned the connected systems. Approve, merge, or rename — you don't need a perfect setup on day one." />
      <div className="fade-up" style={{ animationDelay: ".05s" }}>
        {[
          { label: "High confidence", color: "var(--ok)", items: ["Optical Tracking Pipeline", "Player Load Metrics", "Tracking Data API", "Prospect Rankings Model"] },
          { label: "Medium confidence", color: "var(--warn)", items: ["Real-Time Court Vision", "Combine Data Ingest", "Scout Report Hub"] },
          { label: "Needs review", color: "var(--violet)", items: ["Lineup Optimizer", "Referee Heatmaps", "Fatigue Index"] },
        ].map((grp, gi) => (
          <div key={gi} style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 11 }}>
              <span style={{ width: 8, height: 8, borderRadius: 99, background: grp.color }} />
              <span style={{ fontSize: 12.5, fontWeight: 700, color: "var(--text-2)" }}>{grp.label}</span>
              <span className="tnum" style={{ fontSize: 11.5, color: "var(--text-4)" }}>{grp.items.length}</span>
            </div>
            <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
              {grp.items.map(it => (
                <div key={it} className="hov" style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 13px", borderRadius: "var(--r-md)", background: "var(--surface)", border: "1px solid var(--line)" }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600 }}>{it}</span>
                  <Icon name="check" size={15} style={{ color: "var(--ok)" }} />
                </div>
              ))}
            </div>
          </div>
        ))}
        <Btn variant="ghost" icon="sparkle" onClick={() => nav("discovery")}>Open full discovery queue</Btn>
      </div>
    </div>
  );
}

/* ---- Step 6 · Measurement ---- */
function StepMeasure({ name }) {
  const groups = [
    { label: "Usage", color: "var(--info)", events: ["load_metric_viewed", "load_dashboard_opened"] },
    { label: "Success", color: "var(--ok)", events: ["load_report_downloaded", "load_metric_exported"] },
    { label: "Failure", color: "var(--risk)", events: ["load_compute_failed", "load_metric_stale"] },
  ];
  return (
    <div>
      <StepHead eyebrow="Step 6 · Measurement" title="Define what success means" sub={`For each feature in ${name}, map the events that signal usage, success, and failure. This is where analytics become useful — not just connected.`} />
      <Card className="fade-up" style={{ animationDelay: ".05s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
          <Icon name="sparkle" size={16} style={{ color: "var(--accent)", flexShrink: 0 }} />
          <span style={{ fontSize: 14, fontWeight: 650, whiteSpace: "nowrap" }}>Player Load Metrics</span>
          <span style={{ fontSize: 12.5, color: "var(--text-3)" }}>· business metric: weekly active sports-science staff</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {groups.map(g => (
            <div key={g.label}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 9 }}>
                <span style={{ width: 7, height: 7, borderRadius: 99, background: g.color }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-2)" }}>{g.label}</span>
              </div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {g.events.map(ev => (
                  <span key={ev} className="mono" style={{ fontSize: 12, padding: "4px 9px", borderRadius: 6, background: `color-mix(in oklch, ${g.color} 11%, transparent)`, color: g.color, border: `1px solid color-mix(in oklch, ${g.color} 24%, transparent)` }}>{ev}</span>
                ))}
                <button className="hov" style={{ fontSize: 12, padding: "4px 9px", borderRadius: 6, border: "1px dashed var(--line-2)", color: "var(--text-4)", display: "inline-flex", alignItems: "center", gap: 4 }}><Icon name="plus" size={12} />add</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export { Onboarding };
