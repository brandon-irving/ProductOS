import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
/* ===== WORKSPACE ONBOARDING — create a new workspace (tenant) =====
   Distinct from product onboarding: a linear 4-step setup, not the
   Connect→Map→Measure→Live product lifecycle. */

const WS_STEPS = [
  { key: "workspace", label: "Workspace", icon: "globe" },
  { key: "admins",    label: "Admins",    icon: "users" },
  { key: "connect",   label: "Connect",   icon: "link" },
  { key: "ready",     label: "Launch",    icon: "sparkle" },
];
const WS_HUES = [27, 248, 152, 295, 200, 52];
const WS_FOCI = ["League R&D", "League Operations", "Analytics Lab", "Other"];

const wsInput = { width: "100%", padding: "11px 14px", borderRadius: "var(--r-md)", background: "var(--surface)", border: "1px solid var(--line)", color: "var(--text)", outline: "none", fontSize: 14, fontFamily: "var(--font-ui)" };

function WSField({ label, children, hint }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-2)", display: "block", marginBottom: 7 }}>{label}</label>
      {children}
      {hint && <div style={{ fontSize: 12, color: "var(--text-4)", marginTop: 6 }}>{hint}</div>}
    </div>
  );
}
function WSAvatar({ hue, initials, size = 48 }) {
  return (
    <span style={{ width: size, height: size, borderRadius: Math.round(size * 0.3), display: "grid", placeItems: "center", flexShrink: 0, fontSize: size * 0.4, fontWeight: 800, letterSpacing: "-0.02em",
      color: "white", background: `linear-gradient(150deg, oklch(0.64 0.15 ${hue}), oklch(0.5 0.15 ${hue}))`, boxShadow: `0 3px 12px oklch(0.55 0.15 ${hue} / 0.34)` }}>{initials || "?"}</span>
  );
}

function WorkspaceOnboarding({ nav, setWorkspace }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [focus, setFocus] = useState("League R&D");
  const [hue, setHue] = useState(27);
  const [domain, setDomain] = useState("");
  const initials = (name.trim() ? name.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("") : "").toUpperCase();
  const displayName = name.trim() || "New workspace";
  const isLast = step === WS_STEPS.length - 1;

  // admins + tools state lifted so the Launch step can summarize
  const [admins, setAdmins] = useState([S.PEOPLE.BI]);
  const [tools, setTools] = useState(() => S.INTEGRATIONS.map(i => i.id === "github" || i.id === "jira"));
  const connectedCount = tools.filter(Boolean).length;

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "calc(var(--gap) * 1.4) var(--gap) var(--gap)", display: "flex", flexDirection: "column", minHeight: "100%" }}>
      {/* back */}
      <button onClick={() => nav("products")} className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "var(--text-3)", fontSize: 12.5, fontWeight: 600, marginBottom: 22, alignSelf: "flex-start", whiteSpace: "nowrap" }}>
        <Icon name="arrowRight" size={14} style={{ transform: "rotate(180deg)" }} /> Cancel
      </button>

      {/* numbered stepper */}
      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 30 }}>
        {WS_STEPS.map((s, i) => {
          const done = i < step, active = i === step;
          return (
            <React.Fragment key={s.key}>
              <button onClick={() => i <= step && setStep(i)} className="hov" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, flexShrink: 0, cursor: i <= step ? "pointer" : "default" }}>
                <span style={{ width: 34, height: 34, borderRadius: 99, display: "grid", placeItems: "center", flexShrink: 0, fontWeight: 700, fontSize: 14,
                  background: done ? "var(--accent)" : active ? "var(--accent-soft)" : "var(--surface-hi)",
                  border: active ? "1.5px solid var(--accent-line)" : "1.5px solid transparent",
                  color: done ? "var(--accent-fg)" : active ? "var(--accent)" : "var(--text-4)" }}>
                  {done ? <Icon name="check" size={16} sw={2.6} /> : i + 1}
                </span>
                <span style={{ fontSize: 12, fontWeight: active ? 700 : 600, whiteSpace: "nowrap", color: active ? "var(--text)" : done ? "var(--text-2)" : "var(--text-4)" }}>{s.label}</span>
              </button>
              {i < WS_STEPS.length - 1 && <div style={{ flex: 1, minWidth: 24, height: 2, borderRadius: 2, marginTop: 16, background: i < step ? "var(--accent)" : "var(--line-2)" }} />}
            </React.Fragment>
          );
        })}
      </div>

      <div style={{ flex: 1 }}>
        {step === 0 && (
          <div className="fade-up">
            <div className="mono" style={{ fontSize: 11.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 8 }}>Step 1 · Workspace</div>
            <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: "-0.025em" }}>Create a workspace</h1>
            <p style={{ margin: "8px 0 24px", color: "var(--text-3)", fontSize: 14.5, lineHeight: 1.5 }}>A workspace is a tenant — a team's R&D org. It holds its own products, members, and connected tools, fully separate from other workspaces.</p>

            {/* preview */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: "var(--r-lg)", background: "var(--surface)", border: "1px solid var(--line)", marginBottom: 20 }}>
              <WSAvatar hue={hue} initials={initials} size={48} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{displayName}</div>
                <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 2 }}>{focus}{domain ? ` · ${domain}` : ""}</div>
              </div>
            </div>

            <WSField label="Workspace name">
              <input style={wsInput} value={name} onChange={e => setName(e.target.value)} placeholder="e.g. NBA R&D, WNBA Analytics, G League Lab…" autoFocus />
            </WSField>
            <WSField label="Focus" hint="Shapes the default feature categories and metrics suggested across the workspace.">
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {WS_FOCI.map(f => (
                  <button key={f} onClick={() => setFocus(f)} className="hov" style={{ padding: "9px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap",
                    border: focus === f ? "1px solid var(--accent-line)" : "1px solid var(--line)", background: focus === f ? "var(--accent-soft)" : "var(--surface)", color: focus === f ? "var(--text)" : "var(--text-3)" }}>{f}</button>
                ))}
              </div>
            </WSField>
            <WSField label="Color">
              <div style={{ display: "flex", gap: 10 }}>
                {WS_HUES.map(h => (
                  <button key={h} onClick={() => setHue(h)} className="hov" style={{ width: 38, height: 38, borderRadius: 10, border: hue === h ? "2px solid var(--text)" : "2px solid transparent",
                    background: `linear-gradient(150deg, oklch(0.64 0.15 ${h}), oklch(0.5 0.15 ${h}))`, display: "grid", placeItems: "center" }}>
                    {hue === h && <Icon name="check" size={16} sw={2.6} style={{ color: "white" }} />}
                  </button>
                ))}
              </div>
            </WSField>
            <WSField label="Primary domain">
              <input style={wsInput} value={domain} onChange={e => setDomain(e.target.value)} placeholder="rd.nbalab.org" />
            </WSField>
          </div>
        )}

        {step === 1 && (
          <WSAdmins admins={admins} setAdmins={setAdmins} />
        )}

        {step === 2 && (
          <WSConnect tools={tools} setTools={setTools} />
        )}

        {step === 3 && (
          <div className="fade-up" style={{ textAlign: "center", paddingTop: 8 }}>
            <div style={{ display: "grid", placeItems: "center", marginBottom: 20 }}>
              <WSAvatar hue={hue} initials={initials} size={64} />
            </div>
            <div className="mono" style={{ fontSize: 11.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ok)", marginBottom: 8 }}>Workspace ready</div>
            <h1 style={{ margin: 0, fontSize: 27, fontWeight: 700, letterSpacing: "-0.025em" }}>{displayName} is set up</h1>
            <p style={{ margin: "10px auto 24px", color: "var(--text-3)", fontSize: 14.5, lineHeight: 1.5, maxWidth: 460 }}>
              {admins.length} {admins.length === 1 ? "admin" : "admins"} · {connectedCount} tools connected. Now onboard your first product to start building its graph.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, textAlign: "left", maxWidth: 540, margin: "0 auto" }}>
              <button onClick={() => nav("onboarding", "new")} className="hov" style={{ padding: "18px", borderRadius: "var(--r-lg)", border: "1px solid var(--accent-line)", background: "color-mix(in oklch, var(--accent) 8%, var(--surface))", textAlign: "left" }}>
                <span style={{ width: 40, height: 40, borderRadius: 10, background: "var(--accent)", color: "var(--accent-fg)", display: "grid", placeItems: "center", marginBottom: 12 }}><Icon name="pkg" size={20} /></span>
                <div style={{ fontSize: 14.5, fontWeight: 700 }}>Onboard a product</div>
                <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 3, lineHeight: 1.4 }}>Connect → Map → Measure → Live for your first app or initiative.</div>
              </button>
              <button onClick={() => nav("products")} className="hov" style={{ padding: "18px", borderRadius: "var(--r-lg)", border: "1px solid var(--line)", background: "var(--surface)", textAlign: "left" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--line-2)"} onMouseLeave={e => e.currentTarget.style.borderColor = "var(--line)"}>
                <span style={{ width: 40, height: 40, borderRadius: 10, background: "var(--surface-hi)", color: "var(--text-2)", display: "grid", placeItems: "center", marginBottom: 12 }}><Icon name="grid" size={20} /></span>
                <div style={{ fontSize: 14.5, fontWeight: 700 }}>Go to workspace</div>
                <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 3, lineHeight: 1.4 }}>Add products later from the Products hub.</div>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* footer */}
      {!isLast && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 30, paddingTop: 22, borderTop: "1px solid var(--line)" }}>
          <Btn variant="ghost" onClick={() => setStep(s => Math.max(0, s - 1))} style={{ visibility: step ? "visible" : "hidden" }}><Icon name="arrowRight" size={16} style={{ transform: "rotate(180deg)" }} />Back</Btn>
          <Btn variant="primary" iconRight="arrowRight" onClick={() => setStep(s => s + 1)} style={{ opacity: step === 0 && !name.trim() ? 0.5 : 1, pointerEvents: step === 0 && !name.trim() ? "none" : "auto" }}>
            {step === 2 ? "Review" : "Continue"}
          </Btn>
        </div>
      )}
    </div>
  );
}

function WSAdmins({ admins, setAdmins }) {
  const pool = Object.values(S.PEOPLE).filter(p => !admins.some(a => a.initials === p.initials));
  const ROLES = ["Owner", "Admin"];
  const [roleOf, setRoleOf] = useState({ BI: "Owner" });
  return (
    <div className="fade-up">
      <div className="mono" style={{ fontSize: 11.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 8 }}>Step 2 · Admins</div>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: "-0.025em" }}>Who runs this workspace?</h1>
      <p style={{ margin: "8px 0 24px", color: "var(--text-3)", fontSize: 14.5, lineHeight: 1.5 }}>Owners and admins can create products, invite members, and manage connected tools. You can add everyone else later.</p>

      <WSField label="Admins">
        <Card pad={false}>
          {admins.map((m, i) => (
            <div key={m.initials} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 15px", borderTop: i ? "1px solid var(--line)" : "none" }}>
              <Owner initials={m.initials} name="" size={32} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{m.name} {i === 0 && <span style={{ fontSize: 11, color: "var(--text-4)", fontWeight: 500 }}>· you</span>}</div>
                <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{m.role}</div>
              </div>
              <div style={{ display: "flex", gap: 3, padding: 3, background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "var(--r-md)" }}>
                {ROLES.map(r => (
                  <button key={r} onClick={() => setRoleOf(o => ({ ...o, [m.initials]: r }))} className="hov" style={{ padding: "4px 10px", borderRadius: 7, fontSize: 11.5, fontWeight: 600,
                    color: (roleOf[m.initials] || "Admin") === r ? "var(--accent-fg)" : "var(--text-3)", background: (roleOf[m.initials] || "Admin") === r ? "var(--accent)" : "transparent" }}>{r}</button>
                ))}
              </div>
              {i !== 0 && <button onClick={() => setAdmins(arr => arr.filter(x => x.initials !== m.initials))} className="hov" title="Remove" style={{ width: 28, height: 28, borderRadius: 7, display: "grid", placeItems: "center", color: "var(--text-4)" }}><Icon name="x" size={15} /></button>}
            </div>
          ))}
        </Card>
      </WSField>
      {pool.length > 0 && (
        <WSField label="Add people">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {pool.map(p => (
              <button key={p.initials} onClick={() => setAdmins(arr => [...arr, p])} className="hov" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px 6px 7px", borderRadius: 999, border: "1px dashed var(--line-2)", background: "var(--surface)", color: "var(--text-2)", fontSize: 12.5, fontWeight: 600 }}>
                <Owner initials={p.initials} name="" size={22} /> {p.name} <Icon name="plus" size={13} style={{ color: "var(--text-4)" }} />
              </button>
            ))}
          </div>
        </WSField>
      )}
    </div>
  );
}

function WSConnect({ tools, setTools }) {
  const items = S.INTEGRATIONS;
  const connected = tools.filter(Boolean).length;
  return (
    <div className="fade-up">
      <div className="mono" style={{ fontSize: 11.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 8 }}>Step 3 · Connect tools</div>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: "-0.025em" }}>Connect workspace tools</h1>
      <p style={{ margin: "8px 0 18px", color: "var(--text-3)", fontSize: 14.5, lineHeight: 1.5 }}>These connect once at the workspace level. Every product you onboard can then map to them — no re-authing per product.</p>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, fontSize: 13, color: "var(--text-3)" }}>
        <span className="tnum" style={{ fontWeight: 700, color: "var(--text)" }}>{connected}</span> of {items.length} connected
        <div style={{ flex: 1, height: 5, borderRadius: 99, background: "var(--track)", overflow: "hidden", maxWidth: 200 }}>
          <div style={{ height: "100%", width: `${(connected / items.length) * 100}%`, background: "var(--accent)", borderRadius: 99, transition: "width .3s ease" }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
        {items.map((it, i) => {
          const on = tools[i];
          return (
            <div key={it.id} className="hov" style={{ display: "flex", alignItems: "center", gap: 13, padding: "14px 15px", borderRadius: "var(--r-lg)",
              background: "var(--surface)", border: on ? "1px solid var(--accent-line)" : "1px solid var(--line)" }}>
              <span style={{ width: 38, height: 38, borderRadius: 9, display: "grid", placeItems: "center", flexShrink: 0, background: "var(--surface-hi)", color: "var(--text-2)" }}><Icon name={it.icon} size={19} /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 650, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.name}</div>
                <div style={{ fontSize: 12, color: "var(--text-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.purpose}</div>
              </div>
              {on ? (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 600, color: "var(--ok)", whiteSpace: "nowrap", flexShrink: 0 }}><Icon name="checkCircle" size={14} />Connected</span>
              ) : (
                <Btn size="sm" variant="solid" onClick={() => setTools(arr => arr.map((v, j) => j === i ? true : v))}>Connect</Btn>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export { WorkspaceOnboarding };
