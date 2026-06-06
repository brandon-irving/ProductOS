import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
/* ===== WORKSHOPS — typed 3-step wizards (Ideate · Build · Confirm) ===== */

const WIZARD_STEPS = ["Ideate", "Build", "Confirm"];

// Per-type configuration. Each step looks the same; content differs by type.
const WORKSHOP_TYPES = {
  story: {
    name: "Story Workshop", icon: "doc", artifact: "User story", feature: "load-metrics",
    blurb: "Idea → researched, connected, team-standardized story",
    idea: "Staff view player load metrics but we have no event confirming they export or act on them — we can't prove Player Load Metrics drives sports-science decisions.",
    framing: "This is a measurement problem. Frame it around proving (and improving) whether load metrics actually change what staff do.",
    signals: ["Usage: load_metric_viewed", "Gap: load_report_downloaded", "Epic: RND-1140"],
    sections: [
      { key: "Problem", filled: true, body: "Staff view player load metrics but we have no event confirming they export or act on them. We can't prove Player Load Metrics drives sports-science decisions." },
      { key: "User & JTBD", filled: true, body: "As a sports scientist, I want an event when I export a load report so usage and downstream impact are measurable." },
      { key: "Acceptance criteria", filled: true, body: "• load_report_downloaded fires on export with player_id, report_id, format\n• Existing load_metric_viewed keeps firing unchanged\n• ProductOS analytics score moves out of Needs Data" },
      { key: "Analytics plan", filled: true, body: "Usage: load_metric_viewed · Success: load_report_downloaded · Metric: weekly active sports-science staff." },
      { key: "Rollout plan", filled: false, body: "" },
      { key: "Technical notes", filled: false, body: "" },
    ],
    cta: "Create Jira ticket", ctaIcon: "jira", target: "RND · Performance Lab", createdId: "RND-1143",
  },
  prd: {
    name: "PRD Workshop", icon: "layers", artifact: "PRD", feature: "court-vision",
    blurb: "Full product requirement docs with linked signals",
    idea: "Harden Real-Time Court Vision to bring end-to-end latency back under the 800ms broadcast budget after the edge-infer-v2 rollout.",
    framing: "Scope this as a reliability initiative across edge inference and the stream gateway. Don't widen feature scope.",
    signals: ["Feature: Real-Time Court Vision", "Risk: latency_breach +14%", "Repo: edge-infer"],
    sections: [
      { key: "Summary", filled: true, body: "Bring live court-vision latency back under the 800ms broadcast budget by stabilizing edge-infer-v2, without changing the broadcast surface." },
      { key: "Goals & non-goals", filled: true, body: "Goals: cut latency_breach, eliminate frame_dropped clusters. Non-goals: adding new tracking surfaces or rewriting the capture stack." },
      { key: "Requirements", filled: true, body: "• Per-arena latency budget enforcement\n• Reason codes on every dropped frame\n• Rollback path to the prior edge-infer build" },
      { key: "Success metrics", filled: true, body: "latency_breach −60%, zero arenas over budget, no regression in frame throughput." },
      { key: "Milestones", filled: false, body: "" },
      { key: "Open questions", filled: false, body: "" },
    ],
    cta: "Create Confluence page", ctaIcon: "doc", target: "Performance Lab space", createdId: "Court Vision Latency PRD",
  },
  experiment: {
    name: "Experiment Workshop", icon: "beaker", artifact: "Experiment plan", feature: "prospect-model",
    blurb: "Hypothesis, flag plan, and success metrics",
    idea: "Reverting the combine-data feature scaling will restore Prospect Rankings Model accuracy that scouts trust.",
    framing: "A model A/B test. Define a single primary metric and guardrails before exposing rankings to scouts.",
    signals: ["Feature: Prospect Rankings Model", "Flag: combine-features-v2", "Event: ranking_overridden"],
    sections: [
      { key: "Hypothesis", filled: true, body: "If we revert post-merge feature scaling, then scout_agreement rises and ranking_overridden falls without hurting model calibration." },
      { key: "Variants", filled: true, body: "Control: current post-combine-merge scaling. Treatment: pre-merge feature scaling." },
      { key: "Primary metric & MDE", filled: true, body: "scout_agreement rate · minimum detectable effect +5% · 90% power." },
      { key: "Flag & exposure plan", filled: true, body: "combine-features-v2 · 50/50 split across scouting regions · exclude finalized boards." },
      { key: "Duration", filled: false, body: "" },
      { key: "Guardrails", filled: false, body: "" },
    ],
    cta: "Create in LaunchDarkly", ctaIcon: "flag", target: "LaunchDarkly · Production", createdId: "prospect-scaling-exp",
  },
  release: {
    name: "Release Plan", icon: "pkg", artifact: "Release checklist", feature: "combine-ingest",
    blurb: "Readiness across work, flags, docs & analytics",
    idea: "Plan the Combine Data Ingest 2026 release covering the new schema and rejected-row handling.",
    framing: "Coordinate readiness across delivery, flags, docs, and analytics before the branch cut.",
    signals: ["Feature: Combine Data Ingest", "Flag: combine-2026-schema", "Epic: RND-1460"],
    sections: [
      { key: "Scope", filled: true, body: "2026 combine schema + rejected-row instrumentation. Excludes medical-flag changes." },
      { key: "Readiness checklist", filled: true, body: "• All epic stories In Review or Done\n• Docs updated for the 2026 schema fields\n• combine_row_rejected success metric confirmed" },
      { key: "Flags", filled: true, body: "combine-2026-schema → 100%. Keep the legacy parser behind a fallback flag for one cycle." },
      { key: "Rollback plan", filled: true, body: "Disable combine-2026-schema; revert to the prior parser. No data migration." },
      { key: "Comms", filled: false, body: "" },
    ],
    cta: "Create release checklist", ctaIcon: "pkg", target: "Jira release · RND 2026.1", createdId: "RND Release 2026.1",
  },
  triage: {
    name: "Bug Triage", icon: "alert", artifact: "Bug ticket", feature: "court-vision",
    blurb: "Cluster incidents & errors into actionable work",
    idea: "Cluster of latency_breach errors spiking on Real-Time Court Vision since the edge-infer-v2 rollout.",
    framing: "Likely a regression from edge-infer-v2 on legacy-capture arenas. Triage by impact and confirm the rollout correlation.",
    signals: ["Sentry: 3.3K events / 24h", "Flag: edge-infer-v2", "Feature: Real-Time Court Vision"],
    sections: [
      { key: "Summary", filled: true, body: "latency_breach up 14% WoW, concentrated on three arenas with older capture hardware." },
      { key: "Impact", filled: true, body: "Live broadcast + bench-tablet latency over the 800ms budget on arenas ARN-03, ARN-08, ARN-19." },
      { key: "Suspected cause", filled: true, body: "Correlates with edge-infer-v2 reaching 100%. Inference path slower on legacy capture nodes." },
      { key: "Severity & owner", filled: true, body: "Sev-2 · Performance Lab · @edge-infer on-call." },
      { key: "Repro steps", filled: false, body: "" },
    ],
    cta: "Create bug ticket", ctaIcon: "jira", target: "RND · Performance Lab", createdId: "RND-1521",
  },
  copy: {
    name: "UX Copy", icon: "assistant", artifact: "Copy set", feature: "load-metrics",
    blurb: "On-brand microcopy reviewed against guidelines",
    idea: "Write the empty-state and export-confirmation copy for the Player Load Metrics dashboard.",
    framing: "Keep it precise and confident, matching the performance-science voice. Avoid hype and unexplained acronyms.",
    signals: ["Surface: /metrics/load", "Feature: Player Load Metrics", "Figma: Load Metrics Redesign"],
    sections: [
      { key: "Context", filled: true, body: "Load dashboard empty state + an export-confirmation toast." },
      { key: "Variants", filled: true, body: "Empty: “No load data yet — it appears once tracking syncs for this game.”\nExport: “Load report exported. We logged it so you can prove the metric gets used.”" },
      { key: "Voice & tone check", filled: true, body: "Passes: precise, confident, plain-language. No prohibited terms. Reading level grade 8." },
      { key: "Final copy", filled: false, body: "" },
    ],
    cta: "Save to Figma & Library", ctaIcon: "figma", target: "Figma · Load Metrics", createdId: "Load Metrics copy",
  },
};

function Workshop({ nav, initialType }) {
  const [typeId, setTypeId] = useState(initialType && WORKSHOP_TYPES[initialType] ? initialType : null);
  const [step, setStep] = useState(0);

  if (!typeId) return <WorkshopLanding nav={nav} onPick={(id) => { setTypeId(id); setStep(0); }} />;
  const cfg = WORKSHOP_TYPES[typeId];
  return <Wizard nav={nav} cfg={cfg} typeId={typeId} step={step} setStep={setStep} onExit={() => setTypeId(null)} onSwitch={(id) => { setTypeId(id); setStep(0); }} />;
}

/* ---- Landing: choose a workshop ---- */
function WorkshopLanding({ nav, onPick }) {
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: 20 }}>
      <header className="fade-up" style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 style={{ margin: 0, fontSize: "var(--h1)", fontWeight: 700, letterSpacing: "-0.025em" }}>Workshops</h1>
          <p style={{ margin: "6px 0 0", color: "var(--text-3)", fontSize: 14 }}>Turn an idea into delivery-ready work. Every workshop follows the same three steps — Ideate, Build, Confirm.</p>
        </div>
        <Btn variant="ghost" icon="settings" onClick={() => nav("settings", "rules")} style={{ flexShrink: 0 }}>Workshop rules</Btn>
      </header>
      <div className="fade-up" style={{ animationDelay: ".05s", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 13 }}>
        {Object.entries(WORKSHOP_TYPES).map(([id, w], i) => (
          <Card key={id} onClick={() => onPick(id)} style={{ animationDelay: `${i * 0.03}s` }} className="fade-up">
            <span style={{ width: 40, height: 40, borderRadius: 10, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", marginBottom: 13 }}><Icon name={w.icon} size={20} /></span>
            <div style={{ fontSize: 15.5, fontWeight: 650, marginBottom: 6 }}>{w.name}</div>
            <p style={{ margin: "0 0 14px", fontSize: 13, color: "var(--text-3)", lineHeight: 1.45 }}>{w.blurb}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, color: "var(--accent)", fontWeight: 600 }}>
              Start <Icon name="arrowRight" size={14} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---- Wizard shell ---- */
function Wizard({ nav, cfg, typeId, step, setStep, onExit, onSwitch }) {
  const [created, setCreated] = useState(false);
  const filled = cfg.sections.filter(s => s.filled).length;
  const readiness = Math.round((filled / cfg.sections.length) * 100);

  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: 18 }}>
      {/* header */}
      <header className="fade-up" style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <button onClick={onExit} className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <Icon name="arrowRight" size={15} style={{ transform: "rotate(180deg)", color: "var(--text-3)" }} />
          <span style={{ width: 30, height: 30, borderRadius: 8, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name={cfg.icon} size={16} /></span>
          <h1 style={{ margin: 0, fontSize: 19, fontWeight: 700, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{cfg.name}</h1>
        </button>
        {/* type switcher */}
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          {Object.entries(WORKSHOP_TYPES).map(([id, w]) => (
            <button key={id} onClick={() => onSwitch(id)} className="hov" title={w.name} style={{ width: 34, height: 34, borderRadius: 8, display: "grid", placeItems: "center",
              background: id === typeId ? "var(--accent-soft)" : "var(--surface)", border: id === typeId ? "1px solid var(--accent-line)" : "1px solid var(--line)", color: id === typeId ? "var(--accent)" : "var(--text-4)" }}>
              <Icon name={w.icon} size={16} />
            </button>
          ))}
        </div>
      </header>

      {/* stepper */}
      <Card pad={false} className="fade-up" style={{ animationDelay: ".04s", padding: "14px 22px" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          {WIZARD_STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <button onClick={() => setStep(i)} className="hov" style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <span style={{ width: 24, height: 24, borderRadius: 99, display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, flexShrink: 0,
                  background: i < step ? "var(--accent)" : i === step ? "var(--accent-soft)" : "var(--surface-hi)",
                  color: i < step ? "var(--accent-fg)" : i === step ? "var(--accent)" : "var(--text-4)",
                  border: i === step ? "1px solid var(--accent-line)" : "1px solid transparent" }}>
                  {i < step ? <Icon name="check" size={13} sw={2.5} /> : i + 1}
                </span>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: i === step ? "var(--text)" : "var(--text-3)", whiteSpace: "nowrap" }}>{s}</span>
              </button>
              {i < WIZARD_STEPS.length - 1 && <div style={{ flex: 1, height: 1, background: i < step ? "var(--accent-line)" : "var(--line)", margin: "0 14px" }} />}
            </React.Fragment>
          ))}
        </div>
      </Card>

      {/* step body */}
      {step === 0 && <WizIdeate cfg={cfg} nav={nav} />}
      {step === 1 && <WizBuild cfg={cfg} nav={nav} readiness={readiness} />}
      {step === 2 && <WizConfirm cfg={cfg} nav={nav} created={created} onCreate={() => setCreated(true)} />}

      {/* footer nav */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
        <Btn variant="ghost" onClick={() => step === 0 ? onExit() : setStep(step - 1)}>{step === 0 ? "Cancel" : "Back"}</Btn>
        {step < 2
          ? <Btn variant="primary" iconRight="arrowRight" onClick={() => setStep(step + 1)}>{step === 0 ? "Build it" : "Review & confirm"}</Btn>
          : !created
            ? <Btn variant="primary" icon={cfg.ctaIcon} onClick={() => setCreated(true)}>{cfg.cta}</Btn>
            : <Btn variant="ghost" icon="library" onClick={() => nav("library")}>View in Library</Btn>}
      </div>
      <div style={{ height: 8 }} />
    </div>
  );
}

/* ---- Step 1: Ideate ---- */
function WizIdeate({ cfg, nav }) {
  const f = S.FEATURES.find(x => x.id === cfg.feature);
  return (
    <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 18, alignItems: "start" }}>
      <Card>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 10 }}>Your idea</div>
        <textarea defaultValue={cfg.idea} rows={4} style={{ width: "100%", border: "1px solid var(--line)", background: "var(--surface-2)", borderRadius: "var(--r-md)", color: "var(--text)", padding: "12px 14px", fontSize: 14.5, lineHeight: 1.55, resize: "vertical", outline: "none", fontFamily: "var(--font-ui)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
          <span style={{ fontSize: 12.5, color: "var(--text-3)", fontWeight: 600 }}>Linked feature</span>
          <span className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "6px 11px", borderRadius: 999, background: "var(--surface-2)", border: "1px solid var(--line)", fontSize: 12.5, fontWeight: 600 }}>
            <span style={{ width: 7, height: 7, borderRadius: 99, background: S.STATUS[f.status].color }} />{f.name}<Icon name="chevronDown" size={13} style={{ color: "var(--text-4)" }} />
          </span>
        </div>
      </Card>
      <Card style={{ background: "color-mix(in oklch, var(--accent) 7%, var(--surface))", border: "1px solid var(--accent-line)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Icon name="sparkle" size={16} style={{ color: "var(--accent)" }} />
          <span className="mono" style={{ fontSize: 10.5, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--accent)", fontWeight: 600 }}>Assistant framing</span>
        </div>
        <p style={{ margin: "0 0 14px", fontSize: 13.5, lineHeight: 1.55, color: "var(--text)" }}>{cfg.framing}</p>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--text-4)", marginBottom: 9 }}>Pulled from the graph</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {cfg.signals.map((s, i) => <span key={i} className="mono" style={{ fontSize: 12, color: "var(--text-2)" }}>{s}</span>)}
        </div>
      </Card>
    </div>
  );
}

/* ---- Step 2: Build ---- */
function WizBuild({ cfg, nav, readiness }) {
  const f = S.FEATURES.find(x => x.id === cfg.feature);
  const missing = cfg.sections.filter(s => !s.filled).map(s => s.key);
  return (
    <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 18, alignItems: "start" }}>
      <Card>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}><Icon name="sparkle" size={14} /> {cfg.artifact}</span>
          <span style={{ color: "var(--text-4)" }}>·</span>
          <span style={{ fontSize: 12.5, color: "var(--text-3)" }}>{f.name}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {cfg.sections.map((sec, i) => (
            <div key={i}>
              <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--text-3)", whiteSpace: "nowrap" }}>{sec.key}</span>
                {sec.filled ? <Icon name="checkCircle" size={14} style={{ color: "var(--ok)" }} />
                  : <span style={{ fontSize: 10.5, color: "var(--warn)", fontWeight: 600, padding: "1px 7px", borderRadius: 99, background: "color-mix(in oklch, var(--warn) 13%, transparent)" }}>missing</span>}
              </div>
              {sec.filled
                ? <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--text-2)", whiteSpace: "pre-line" }}>{sec.body}</p>
                : <button className="hov" style={{ width: "100%", textAlign: "left", padding: "12px 14px", borderRadius: "var(--r-md)", border: "1px dashed var(--line-2)", color: "var(--text-3)", fontSize: 13.5, display: "flex", alignItems: "center", gap: 8 }}>
                    <Icon name="sparkle" size={15} style={{ color: "var(--accent)" }} /> Draft {sec.key.toLowerCase()} with the assistant
                  </button>}
            </div>
          ))}
        </div>
      </Card>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: 15, fontWeight: 650 }}>Readiness</h2>
            <span className="tnum" style={{ fontSize: 20, fontWeight: 700, color: healthColor(readiness) }}>{readiness}%</span>
          </div>
          <div style={{ height: 7, borderRadius: 99, background: "var(--track)", overflow: "hidden", marginBottom: 16 }}>
            <div style={{ height: "100%", width: `${readiness}%`, background: healthColor(readiness), borderRadius: 99, animation: "growBar .7s ease both" }} />
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--text-4)", marginBottom: 9 }}>Still needed</div>
          {missing.length ? missing.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-3)", marginBottom: 7 }}>
              <span style={{ width: 14, height: 14, borderRadius: 99, border: "1.5px solid var(--warn)", flexShrink: 0 }} /> {s}
            </div>
          )) : <div style={{ fontSize: 13, color: "var(--ok)", display: "flex", alignItems: "center", gap: 7 }}><Icon name="checkCircle" size={14} /> Everything's filled in</div>}
        </Card>
        <Card pad={false} style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 11 }}>
          <Icon name="shield" size={18} style={{ color: "var(--text-3)", flexShrink: 0 }} />
          <div style={{ fontSize: 12.5, color: "var(--text-3)", lineHeight: 1.4 }}>Validated against your team's workshop rules. <button onClick={() => nav("settings", "rules")} className="hov" style={{ color: "var(--accent)", fontWeight: 600 }}>View rules</button></div>
        </Card>
      </div>
    </div>
  );
}

/* ---- Step 3: Confirm ---- */
function WizConfirm({ cfg, nav, created, onCreate }) {
  const f = S.FEATURES.find(x => x.id === cfg.feature);
  if (created) return (
    <Card className="fade-up" style={{ textAlign: "center", padding: 40 }}>
      <span style={{ width: 56, height: 56, borderRadius: 16, background: "color-mix(in oklch, var(--ok) 15%, transparent)", color: "var(--ok)", display: "grid", placeItems: "center", margin: "0 auto 18px" }}><Icon name="check" size={30} sw={2.5} /></span>
      <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, whiteSpace: "normal" }}>{cfg.cta.replace("Create", "Created").replace("Save", "Saved")}</h2>
      <p style={{ margin: "10px auto 0", maxWidth: 440, color: "var(--text-3)", fontSize: 14, lineHeight: 1.5 }}>
        <span className="mono" style={{ color: "var(--text)", fontWeight: 600 }}>{cfg.createdId}</span> is now in <span style={{ color: "var(--text-2)" }}>{cfg.target}</span>, linked to {f.name} in your product graph.
      </p>
      <div style={{ display: "flex", gap: 9, justifyContent: "center", marginTop: 22 }}>
        <Btn variant="ghost" icon="arrowUpRight">Open {cfg.createdId}</Btn>
        <Btn variant="ghost" icon="library" onClick={() => nav("library")}>Saved to Library</Btn>
      </div>
    </Card>
  );
  return (
    <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 18, alignItems: "start" }}>
      <Card>
        <div className="mono" style={{ fontSize: 10.5, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-4)", marginBottom: 6 }}>{cfg.artifact} · review</div>
        <h2 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 700, whiteSpace: "normal" }}>{cfg.sections[0].body.split(".")[0]}.</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
          {cfg.sections.map((sec, i) => (
            <div key={i} style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
              <Icon name={sec.filled ? "checkCircle" : "alert"} size={15} style={{ color: sec.filled ? "var(--ok)" : "var(--warn)", marginTop: 2, flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 650 }}>{sec.key}</div>
                <div style={{ fontSize: 13, color: "var(--text-3)", lineHeight: 1.45, whiteSpace: "pre-line" }}>{sec.filled ? sec.body : "Not yet drafted — you can add this after creating."}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card style={{ position: "sticky", top: 8 }}>
        <h2 style={{ margin: "0 0 14px", fontSize: 15, fontWeight: 650 }}>Create &amp; publish</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 11, marginBottom: 18 }}>
          <Row label="Destination" value={cfg.target} icon={cfg.ctaIcon} />
          <Row label="Artifact" value={cfg.artifact} icon="doc" />
          <Row label="Linked feature" value={f.name} icon="features" />
          <Row label="Visibility" value="Team" icon="owner" />
        </div>
        <Btn variant="primary" icon={cfg.ctaIcon} onClick={onCreate} style={{ width: "100%" }}>{cfg.cta}</Btn>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, fontSize: 12, color: "var(--text-4)", justifyContent: "center" }}>
          <Icon name="shield" size={13} /> Requires review before write
        </div>
      </Card>
    </div>
  );
}

function Row({ label, value, icon }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
      <span style={{ fontSize: 12.5, color: "var(--text-3)", whiteSpace: "nowrap", flexShrink: 0 }}>{label}</span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, fontWeight: 600, minWidth: 0, justifyContent: "flex-end" }}>
        <Icon name={icon} size={14} style={{ color: "var(--text-4)", flexShrink: 0 }} />
        <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{value}</span>
      </span>
    </div>
  );
}

export { Workshop };
