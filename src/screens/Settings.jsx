import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
/* ===== SETTINGS — manage workspace, team, integrations, workshop rules ===== */

const SETTINGS_SECTIONS = [
  { id: "workspaces", label: "Workspaces", icon: "globe" },
  { id: "workspace", label: "This workspace", icon: "settings" },
  { id: "team", label: "Team", icon: "owner" },
  { id: "integrations", label: "Integrations", icon: "link" },
  { id: "apikeys", label: "API keys & SDK", icon: "zap" },
  { id: "rules", label: "Workshop rules", icon: "shield" },
  { id: "members", label: "Members", icon: "owner" },
  { id: "setup", label: "Setup & maturity", icon: "sparkle" },
];

function Settings({ nav, section, workspace, setWorkspace }) {
  const ws = workspace || S.workspaceById("nba-rd");
  const [active, setActive] = useState(SETTINGS_SECTIONS.some(s => s.id === section) ? section : "workspaces");
  return (
    <div style={{ display: "flex", height: "100%" }}>
      {/* section rail */}
      <aside style={{ width: 240, flexShrink: 0, borderRight: "1px solid var(--line)", background: "var(--bg-2)", padding: "var(--gap)", display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: 18 }}>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em" }}>Settings</h1>
          <div style={{ fontSize: 12, color: "var(--text-4)", marginTop: 2 }}>{ws.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {SETTINGS_SECTIONS.map(s => {
            const act = active === s.id;
            return (
              <button key={s.id} onClick={() => setActive(s.id)} className="hov" style={{ display: "flex", alignItems: "center", gap: 11, padding: "9px 11px", borderRadius: "var(--r-md)", textAlign: "left",
                color: act ? "var(--text)" : "var(--text-3)", background: act ? "var(--surface)" : "transparent", border: act ? "1px solid var(--line)" : "1px solid transparent", fontWeight: act ? 650 : 500, fontSize: 13.5 }}
                onMouseEnter={e => { if (!act) e.currentTarget.style.background = "var(--surface-2)"; }} onMouseLeave={e => { if (!act) e.currentTarget.style.background = "transparent"; }}>
                <Icon name={s.icon} size={16} style={{ color: act ? "var(--accent)" : "inherit" }} /> {s.label}
              </button>
            );
          })}
        </div>
      </aside>

      {/* content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "calc(var(--gap) * 1.4) var(--gap)" }}>
          {active === "workspaces" && <SetWorkspaces key="wss" nav={nav} currentId={ws.id} setWorkspace={setWorkspace} />}
          {active === "workspace" && <SetWorkspace key="w" ws={ws} />}
          {active === "team" && <SetTeam key="t" />}
          {active === "integrations" && <SetIntegrations key="i" />}
          {active === "apikeys" && <SetApiKeys key="ak" />}
          {active === "rules" && <SetRules key="r" nav={nav} />}
          {active === "members" && <SetMembers key="m" />}
          {active === "setup" && <SetSetup key="s" nav={nav} />}
        </div>
      </div>
    </div>
  );
}

function SetHead({ title, sub }) {
  return (
    <div className="fade-up" style={{ marginBottom: 22 }}>
      <h2 style={{ margin: 0, fontSize: 21, fontWeight: 700, letterSpacing: "-0.02em" }}>{title}</h2>
      <p style={{ margin: "6px 0 0", color: "var(--text-3)", fontSize: 14, lineHeight: 1.5 }}>{sub}</p>
    </div>
  );
}
const sInput = { width: "100%", padding: "10px 13px", borderRadius: "var(--r-md)", background: "var(--surface)", border: "1px solid var(--line)", color: "var(--text)", outline: "none", fontSize: 14, fontFamily: "var(--font-ui)" };
function SetField({ label, children, hint }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-2)", display: "block", marginBottom: 7 }}>{label}</label>
      {children}
      {hint && <div style={{ fontSize: 12, color: "var(--text-4)", marginTop: 6 }}>{hint}</div>}
    </div>
  );
}

function SetWsAvatar({ ws, size = 44 }) {
  return (
    <span style={{ width: size, height: size, borderRadius: Math.round(size * 0.3), display: "grid", placeItems: "center", flexShrink: 0, fontSize: size * 0.4, fontWeight: 800, letterSpacing: "-0.02em",
      color: "white", background: `linear-gradient(150deg, oklch(0.64 0.15 ${ws.hue}), oklch(0.5 0.15 ${ws.hue}))`, boxShadow: `0 2px 8px oklch(0.55 0.15 ${ws.hue} / 0.3)` }}>{ws.initials}</span>
  );
}
function wsPeople(id) {
  const set = new Set();
  S.productsForWorkspace(id).forEach(p => p.team.forEach(m => set.add(m.initials)));
  return set.size;
}

function SetWorkspaces({ nav, currentId, setWorkspace }) {
  return (
    <div>
      <SetHead title="Workspaces" sub="Each workspace is a separate tenant with its own products, members, and connected tools. Switching changes your entire context — it's not the same as switching products." />
      <div className="fade-up" style={{ animationDelay: ".04s", marginBottom: 14 }}>
        <Btn variant="primary" icon="plus" onClick={() => nav("ws-onboarding", "new")}>Add workspace</Btn>
      </div>
      <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 11 }}>
        {S.WORKSPACES.map(w => {
          const active = w.id === currentId;
          return (
            <Card key={w.id} pad={false} style={{ padding: "16px 18px", display: "flex", alignItems: "center", gap: 15,
              border: active ? "1px solid var(--accent-line)" : "1px solid var(--line)", background: active ? "var(--accent-soft)" : "var(--surface)" }}>
              <SetWsAvatar ws={w} size={44} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15.5, fontWeight: 700, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{w.name}</div>
                <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 3 }}>{w.kind} · {S.productsForWorkspace(w.id).length} products · {wsPeople(w.id)} people · <span className="mono" style={{ fontSize: 11.5 }}>{w.domain}</span></div>
              </div>
              {active
                ? <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 600, color: "var(--accent)", flexShrink: 0 }}><Icon name="checkCircle" size={16} />Active</span>
                : <Btn size="sm" variant="solid" iconRight="arrowRight" onClick={() => setWorkspace && setWorkspace(w.id)} style={{ flexShrink: 0 }}>Switch to</Btn>}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function SetWorkspace({ ws }) {
  return (
    <div>
      <SetHead title="Workspace" sub="Workspace-level configuration that shapes default feature categories and health metrics." />
      <Card className="fade-up" style={{ animationDelay: ".04s" }}>
        <SetField label="Workspace name"><input style={sInput} defaultValue={ws.name} /></SetField>
        <SetField label="Domain / focus" hint="Used to suggest sensible feature categories and metrics."><input style={sInput} defaultValue={ws.kind} /></SetField>
        <SetField label="Primary domain"><input style={sInput} defaultValue={ws.domain} /></SetField>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 9, marginTop: 4 }}>
          <Btn variant="ghost">Cancel</Btn><Btn variant="primary">Save changes</Btn>
        </div>
      </Card>
    </div>
  );
}

function SetTeam() {
  return (
    <div>
      <SetHead title="Team" sub="A team owns one or more products. These defaults apply to everything the team creates." />
      <Card className="fade-up" style={{ animationDelay: ".04s", marginBottom: 14 }}>
        <SetField label="Team name"><input style={sInput} defaultValue="Performance Lab" /></SetField>
        <SetField label="Mission"><input style={sInput} defaultValue="Turn tracking data into trusted performance & health insight." /></SetField>
        <SetField label="Default artifact visibility">
          <div style={{ display: "flex", gap: 8 }}>
            {["Private", "Team", "Workspace"].map((v, i) => (
              <button key={v} className="hov" style={{ flex: 1, padding: "10px", borderRadius: "var(--r-md)", fontSize: 13, fontWeight: 600,
                border: i === 1 ? "1px solid var(--accent-line)" : "1px solid var(--line)", background: i === 1 ? "var(--accent-soft)" : "var(--surface)", color: i === 1 ? "var(--text)" : "var(--text-3)" }}>{v}</button>
            ))}
          </div>
        </SetField>
      </Card>
      <SectionTitle right={<Btn variant="ghost" size="sm" icon="plus">Add product</Btn>}>Products</SectionTitle>
      <Card pad={false} className="fade-up">
        {["Player Tracking Platform", "Draft & Scouting Analytics", "Officiating Review System"].map((p, i) => (
          <div key={p} style={{ display: "flex", alignItems: "center", gap: 11, padding: "13px 16px", borderTop: i ? "1px solid var(--line)" : "none" }}>
            <Icon name="pkg" size={16} style={{ color: "var(--text-3)" }} />
            <span style={{ fontSize: 13.5, fontWeight: 600, flex: 1 }}>{p}</span>
            <Icon name="chevronRight" size={15} style={{ color: "var(--text-4)" }} />
          </div>
        ))}
      </Card>
    </div>
  );
}

function SetIntegrations() {
  const [items, setItems] = useState(S.INTEGRATIONS);
  const toggle = (id) => setItems(arr => arr.map(x => x.id === id ? { ...x, status: x.status === "connected" ? "available" : "connected" } : x));
  return (
    <div>
      <SetHead title="Integrations" sub="Manage the tools ProductOS reads from to build your product graph." />
      <div className="fade-up" style={{ animationDelay: ".04s", display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((it, i) => (
          <Card key={it.id} pad={false} style={{ padding: "13px 15px", display: "flex", alignItems: "center", gap: 13 }}>
            <span style={{ width: 38, height: 38, borderRadius: 9, display: "grid", placeItems: "center", flexShrink: 0, background: "var(--surface-hi)", color: "var(--text-2)" }}><Icon name={it.icon} size={19} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 650, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.name}</div>
              <div style={{ fontSize: 12, color: "var(--text-3)" }}>{it.purpose}{it.meta && it.status === "connected" ? ` · ${it.meta}` : ""}</div>
            </div>
            {it.status === "connected" ? (
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 600, color: "var(--ok)" }}><span style={{ width: 7, height: 7, borderRadius: 99, background: "var(--ok)" }} />Connected</span>
                <Btn size="sm" variant="ghost" onClick={() => toggle(it.id)}>Manage</Btn>
              </div>
            ) : it.status === "syncing" ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 600, color: "var(--info)", flexShrink: 0 }}><span style={{ width: 7, height: 7, borderRadius: 99, background: "var(--info)", animation: "pulse 1.4s infinite" }} />Syncing…</span>
            ) : (
              <Btn size="sm" variant="solid" onClick={() => toggle(it.id)} style={{ flexShrink: 0 }}>Connect</Btn>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---- Workshop rules ---- */
function SetRules({ nav }) {
  const [fields, setFields] = useState({ "User story": true, "Acceptance criteria": true, "Analytics plan": true, "Design link": true, "Rollout plan": false, "QA notes": false });
  const dor = ["Problem is clearly stated", "Linked to a feature in the graph", "Acceptance criteria defined", "Design reference attached"];
  const dod = ["Code merged & deployed", "Analytics events validated", "Docs updated", "Flag rolled out or cleaned up"];
  const [lang, setLang] = useState(["No internal jargon", "Active voice", "Reading level ≤ grade 8", "No unexplained acronyms"]);

  return (
    <div>
      <SetHead title="Workshop rules" sub="Standards ProductOS enforces when you create work. Every workshop is validated against these before it can be pushed." />

      <SectionTitle sub="Toggled fields must be present before a story can be pushed to Jira.">Required fields</SectionTitle>
      <Card pad={false} className="fade-up" style={{ marginBottom: 22 }}>
        {Object.entries(fields).map(([k, on], i) => (
          <div key={k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderTop: i ? "1px solid var(--line)" : "none" }}>
            <span style={{ fontSize: 13.5, fontWeight: 550, whiteSpace: "nowrap" }}>{k}</span>
            <Toggle on={on} />
          </div>
        ))}
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 22 }}>
        <Card className="fade-up">
          <h3 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 650 }}>Definition of Ready</h3>
          {dor.map((d, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 9, marginBottom: 9, fontSize: 13, color: "var(--text-2)" }}>
              <Icon name="checkCircle" size={15} style={{ color: "var(--ok)", marginTop: 1, flexShrink: 0 }} />{d}
            </div>
          ))}
          <button className="hov" style={{ fontSize: 12.5, color: "var(--text-3)", display: "inline-flex", alignItems: "center", gap: 6, marginTop: 4 }}><Icon name="plus" size={13} /> Add criterion</button>
        </Card>
        <Card className="fade-up">
          <h3 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 650 }}>Definition of Done</h3>
          {dod.map((d, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 9, marginBottom: 9, fontSize: 13, color: "var(--text-2)" }}>
              <Icon name="checkCircle" size={15} style={{ color: "var(--ok)", marginTop: 1, flexShrink: 0 }} />{d}
            </div>
          ))}
          <button className="hov" style={{ fontSize: 12.5, color: "var(--text-3)", display: "inline-flex", alignItems: "center", gap: 6, marginTop: 4 }}><Icon name="plus" size={13} /> Add criterion</button>
        </Card>
      </div>

      <SectionTitle>Language guidelines</SectionTitle>
      <Card className="fade-up">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {lang.map((l, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "6px 8px 6px 12px", borderRadius: 999, background: "var(--surface-2)", border: "1px solid var(--line)", fontSize: 12.5, fontWeight: 550 }}>
              {l}
              <button onClick={() => setLang(arr => arr.filter((_, j) => j !== i))} className="hov" style={{ color: "var(--text-4)", display: "grid", placeItems: "center" }}><Icon name="x" size={12} /></button>
            </span>
          ))}
          <button className="hov" style={{ fontSize: 12.5, padding: "6px 12px", borderRadius: 999, border: "1px dashed var(--line-2)", color: "var(--text-3)", display: "inline-flex", alignItems: "center", gap: 5 }}><Icon name="plus" size={13} /> Add</button>
        </div>
      </Card>

      <Card pad={false} className="fade-up" style={{ marginTop: 14, padding: "13px 16px", display: "flex", alignItems: "center", gap: 11, background: "color-mix(in oklch, var(--accent) 7%, var(--surface))", border: "1px solid var(--accent-line)" }}>
        <Icon name="sparkle" size={18} style={{ color: "var(--accent)", flexShrink: 0 }} />
        <div style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.4, flex: 1 }}>ProductOS analyzed your last 60 Jira stories — <strong>47%</strong> were missing an analytics plan. Want to require it?</div>
        <Btn size="sm" variant="solid">Apply suggestion</Btn>
      </Card>
    </div>
  );
}

function SetMembers() {
  const members = [
    { name: "Ben Irving", role: "R&D Product Lead", initials: "BI", you: true },
    { name: "Dana Cruz", role: "Engineering Lead", initials: "DC" },
    { name: "Priya Natarajan", role: "Product Designer", initials: "PN" },
    { name: "Marcus Webb", role: "Data Scientist", initials: "MW" },
    { name: "Sofia Alvarez", role: "ML Engineer", initials: "SA" },
  ];
  return (
    <div>
      <SetHead title="Members" sub="People in the NBA R&D workspace and their roles." />
      <div className="fade-up" style={{ animationDelay: ".04s", marginBottom: 14 }}><Btn variant="ghost" icon="plus">Invite member</Btn></div>
      <Card pad={false} className="fade-up">
        {members.map((m, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", borderTop: i ? "1px solid var(--line)" : "none" }}>
            <Owner initials={m.initials} name="" size={32} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>{m.name} {m.you && <span style={{ fontSize: 11, color: "var(--text-4)", fontWeight: 500 }}>· you</span>}</div>
              <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{m.role}</div>
            </div>
            <Icon name="more" size={18} style={{ color: "var(--text-4)" }} />
          </div>
        ))}
      </Card>
    </div>
  );
}

function SetSetup({ nav }) {
  return (
    <div>
      <SetHead title="Setup & maturity" sub="Re-run guided setup or track how connected your product graph is." />
      <Card className="fade-up" style={{ animationDelay: ".04s", marginBottom: 16, display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ width: 44, height: 44, borderRadius: 11, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name="sparkle" size={22} /></span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 650 }}>Guided setup</div>
          <div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 2 }}>Connect tools, define your product surface, and run feature discovery.</div>
        </div>
        <Btn variant="primary" icon="arrowRight" onClick={() => nav("onboarding")} style={{ flexShrink: 0 }}>Open setup</Btn>
      </Card>
      <Card className="fade-up">
        <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 650 }}>Maturity</h3>
        {S.MATURITY.map(m => (
          <div key={m.level} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <span style={{ width: 22, height: 22, borderRadius: 99, display: "grid", placeItems: "center", flexShrink: 0,
              background: m.done ? "var(--ok)" : m.active ? "var(--accent-soft)" : "var(--surface-hi)", border: m.active ? "1px solid var(--accent-line)" : "none" }}>
              {m.done && <Icon name="check" size={12} sw={3} style={{ color: "white" }} />}
              {m.active && <span style={{ width: 6, height: 6, borderRadius: 99, background: "var(--accent)" }} />}
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: m.active ? 700 : 600, color: m.done || m.active ? "var(--text)" : "var(--text-4)" }}>Level {m.level} · {m.name}</div>
              <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{m.desc}</div>
            </div>
            {m.done && <span style={{ fontSize: 11.5, fontWeight: 600, color: "var(--ok)" }}>Done</span>}
            {m.active && <span style={{ fontSize: 11.5, fontWeight: 600, color: "var(--accent)" }}>In progress</span>}
          </div>
        ))}
      </Card>
    </div>
  );
}

/* ---- API keys & SDK ---- */
const ENV_COLOR = { production: "var(--ok)", staging: "var(--warn)" };
function SetApiKeys() {
  const [reveal, setReveal] = useState(null);
  const endpoints = ["POST /v1/capture", "POST /v1/batch", "POST /v1/page", "POST /v1/identify", "POST /v1/error", "POST /v1/rum"];
  return (
    <div>
      <SetHead title="API keys & SDK" sub="ProductOS ingests first-party events directly through these keys — it is its own source of truth for telemetry, not a wrapper around another analytics tool." />

      <div className="fade-up" style={{ animationDelay: ".03s", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <SectionTitle sub="Public keys go in client SDKs · secret keys stay server-side">Keys</SectionTitle>
        <Btn variant="ghost" size="sm" icon="plus">New key</Btn>
      </div>
      <Card pad={false} className="fade-up" style={{ marginBottom: 24 }}>
        {S.API_KEYS.map((k, i) => (
          <div key={k.id} style={{ padding: "15px 18px", borderTop: i ? "1px solid var(--line)" : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 11 }}>
              <span style={{ fontSize: 14, fontWeight: 650, whiteSpace: "nowrap" }}>{k.name}</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 10.5, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: ENV_COLOR[k.env], background: `color-mix(in oklch, ${ENV_COLOR[k.env]} 13%, transparent)`, border: `1px solid color-mix(in oklch, ${ENV_COLOR[k.env]} 26%, transparent)`, padding: "2px 8px", borderRadius: 999, flexShrink: 0 }}>{k.env}</span>
              <div style={{ flex: 1 }} />
              <span className="mono" style={{ fontSize: 11, color: "var(--text-4)", whiteSpace: "nowrap", flexShrink: 0 }}>{k.events24h} · 24h</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <KeyRow label="Public" value={k.publicKey} mono />
              <KeyRow label="Secret" value={reveal === k.id ? k.secret.replace(/•+/, "9f2c4a771be3") : k.secret} mono action={<button onClick={() => setReveal(reveal === k.id ? null : k.id)} className="hov" style={{ fontSize: 11.5, color: "var(--text-3)", fontWeight: 600 }}>{reveal === k.id ? "Hide" : "Reveal"}</button>} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 10, fontSize: 11.5, color: "var(--text-4)" }}>
              <span>Created {k.created}</span><span>·</span><span>Last used {k.lastUsed}</span>
              <div style={{ flex: 1 }} />
              <button className="hov" style={{ fontSize: 11.5, color: "var(--risk)", fontWeight: 600 }}>Revoke</button>
            </div>
          </div>
        ))}
      </Card>

      <SectionTitle sub="Drop this into your web app to start sending events">Web SDK</SectionTitle>
      <Card className="fade-up" style={{ marginBottom: 16 }}>
        <pre className="mono" style={{ margin: 0, padding: "16px 18px", borderRadius: "var(--r-md)", background: "var(--bg-2)", border: "1px solid var(--line)", color: "var(--text-2)", fontSize: 12.5, lineHeight: 1.65, overflowX: "auto" }}>{S.SDK_SNIPPET}</pre>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: 14 }}>
          {S.SDK_METHODS.map(m => <span key={m} className="mono" style={{ fontSize: 11.5, padding: "4px 9px", borderRadius: 6, background: "var(--surface-2)", border: "1px solid var(--line)", color: "var(--text-2)" }}>{m}</span>)}
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card className="fade-up">
          <h3 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 650 }}>Ingestion endpoints</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {endpoints.map(e => <span key={e} className="mono" style={{ fontSize: 12, color: "var(--text-3)" }}>{e}</span>)}
          </div>
        </Card>
        <Card className="fade-up">
          <h3 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 650 }}>Auto-captured</h3>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {S.AUTO_PROPS.slice(0, 12).map(p => <span key={p} className="mono" style={{ fontSize: 10.5, padding: "3px 7px", borderRadius: 5, background: "var(--surface-2)", border: "1px solid var(--line)", color: "var(--text-4)" }}>{p}</span>)}
            <span className="mono" style={{ fontSize: 10.5, color: "var(--text-4)", padding: "3px 2px" }}>+{S.AUTO_PROPS.length - 12} more</span>
          </div>
        </Card>
      </div>
    </div>
  );
}

function KeyRow({ label, value, action }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 12px", borderRadius: "var(--r-md)", background: "var(--surface-2)", border: "1px solid var(--line)" }}>
      <span style={{ fontSize: 11, color: "var(--text-4)", fontWeight: 600, width: 44, flexShrink: 0 }}>{label}</span>
      <span className="mono" style={{ fontSize: 12, color: "var(--text-2)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value}</span>
      {action}
      <button className="hov" title="Copy" style={{ color: "var(--text-4)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name="check" size={14} /></button>
    </div>
  );
}

export { Settings };
