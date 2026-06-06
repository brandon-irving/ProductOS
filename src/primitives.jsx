/* ===== SHARED PRIMITIVES ===== */
import React, { useState, useEffect, useRef } from "react";
import { Icon } from "./icons.jsx";
import { S } from "./data.js";

export { useState, useEffect, useRef };

/* --- Status pill --- */
export function StatusPill({ status, size = "md" }) {
  const s = S.STATUS[status] || S.STATUS.healthy;
  const pad = size === "sm" ? "2px 8px 2px 7px" : "3px 10px 3px 9px";
  const fs = size === "sm" ? 11.5 : 12.5;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6, padding: pad,
      borderRadius: 999, fontSize: fs, fontWeight: 600, lineHeight: 1.2, whiteSpace: "nowrap",
      color: s.color, background: `color-mix(in oklch, ${s.color} 14%, transparent)`,
      border: `1px solid color-mix(in oklch, ${s.color} 30%, transparent)`,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: s.color, boxShadow: `0 0 0 0 ${s.color}` }} />
      {s.label}
    </span>
  );
}

/* --- Card --- */
export function Card({ children, className = "", pad = true, hover, onClick, style }) {
  return (
    <div onClick={onClick} className={`hov ${className}`} style={{
      background: "var(--surface)", border: "1px solid var(--line)",
      borderRadius: "var(--r-lg)", padding: pad ? "var(--card-pad)" : 0,
      boxShadow: "var(--shadow-sm)", cursor: onClick ? "pointer" : "default",
      ...(hover ? {} : {}), ...style,
    }}
    onMouseEnter={e => { if (onClick || hover) { e.currentTarget.style.borderColor = "var(--line-2)"; e.currentTarget.style.background = "var(--surface-2)"; } }}
    onMouseLeave={e => { if (onClick || hover) { e.currentTarget.style.borderColor = "var(--line)"; e.currentTarget.style.background = "var(--surface)"; } }}
    >{children}</div>
  );
}

/* --- Section header --- */
export function SectionTitle({ children, right, sub }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 14, gap: 16 }}>
      <div style={{ minWidth: 0 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 650, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>{children}</h2>
        {sub && <div style={{ color: "var(--text-3)", fontSize: 13, marginTop: 3 }}>{sub}</div>}
      </div>
      <div style={{ flexShrink: 0 }}>{right}</div>
    </div>
  );
}

/* --- Button --- */
export function Btn({ children, icon, variant = "ghost", size = "md", onClick, style, iconRight }) {
  const sizes = { sm: { p: "6px 11px", fs: 12.5, gap: 6 }, md: { p: "9px 14px", fs: 13.5, gap: 7 }, lg: { p: "12px 18px", fs: 14.5, gap: 8 } };
  const z = sizes[size];
  const variants = {
    primary: { background: "var(--accent)", color: "var(--accent-fg)", border: "1px solid transparent" },
    solid:   { background: "var(--surface-hi)", color: "var(--text)", border: "1px solid var(--line-2)" },
    ghost:   { background: "transparent", color: "var(--text-2)", border: "1px solid var(--line)" },
    bare:    { background: "transparent", color: "var(--text-2)", border: "1px solid transparent" },
  };
  const [h, setH] = useState(false);
  const v = variants[variant];
  return (
    <button className="ring hov" onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: z.gap, padding: z.p,
        borderRadius: "var(--r-md)", fontSize: z.fs, fontWeight: 600, whiteSpace: "nowrap", ...v,
        filter: h && variant === "primary" ? "brightness(1.08)" : "none",
        background: h && variant === "ghost" ? "var(--surface-2)" : (h && variant === "bare" ? "var(--surface-2)" : v.background),
        borderColor: h && (variant === "ghost") ? "var(--line-2)" : v.border.split(" ")[2],
        ...style,
      }}>
      {icon && <Icon name={icon} size={size === "sm" ? 15 : 16} sw={1.7} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === "sm" ? 15 : 16} sw={1.7} />}
    </button>
  );
}

/* --- Avatar / owner chip --- */
export function Owner({ initials, name, size = 22 }) {
  if (!initials) return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--violet)", fontSize: 12.5, fontWeight: 600 }}>
      <span style={{ width: size, height: size, borderRadius: 6, border: "1px dashed color-mix(in oklch, var(--violet) 50%, transparent)", display: "grid", placeItems: "center" }}>
        <Icon name="owner" size={12} sw={1.6} />
      </span>
      Unowned
    </span>
  );
  const hue = (initials.charCodeAt(0) * 7) % 360;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12.5, fontWeight: 600, color: "var(--text-2)" }}>
      <span style={{ width: size, height: size, borderRadius: 6, display: "grid", placeItems: "center", fontSize: size * 0.42, fontWeight: 700,
        color: `oklch(0.92 0.05 ${hue})`, background: `oklch(0.5 0.12 ${hue} / 0.35)`, border: `1px solid oklch(0.6 0.12 ${hue} / 0.4)` }}>
        {initials}
      </span>
      {name}
    </span>
  );
}

/* --- Signal token chip --- */
export function SignalChip({ kind, value }) {
  const m = S.SIGNAL_META[kind] || { icon: "dot", label: kind, mono: true };
  return (
    <span className="hov" style={{
      display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 9px 4px 8px", borderRadius: 7,
      background: "var(--surface-2)", border: "1px solid var(--line)", fontSize: 12, color: "var(--text-2)",
      fontFamily: m.mono ? "var(--font-mono)" : "var(--font-ui)", letterSpacing: m.mono ? "-0.02em" : 0,
    }}>
      <Icon name={m.icon} size={13} sw={1.6} style={{ color: "var(--text-3)" }} />
      {value}
    </span>
  );
}

/* ===== HEALTH VISUALIZATION (tweakable: bars | rings | pills | sparkline) ===== */
export function useHealthMode() {
  const [mode, setMode] = useState(() => document.documentElement.getAttribute("data-health") || "bars");
  useEffect(() => {
    const obs = new MutationObserver(() => setMode(document.documentElement.getAttribute("data-health") || "bars"));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-health"] });
    return () => obs.disconnect();
  }, []);
  return mode;
}

export function healthColor(v) {
  if (v == null) return "var(--muted-status)";
  if (v >= 80) return "var(--ok)";
  if (v >= 60) return "var(--info)";
  if (v >= 45) return "var(--warn)";
  return "var(--risk)";
}

/* compact overall score derived from dims */
export function overallHealth(health) {
  const vals = Object.values(health).filter(v => v != null);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

/* Ring (used in compact contexts) */
export function HealthRing({ value, size = 38, sw = 4, label }) {
  const r = (size - sw) / 2, c = 2 * Math.PI * r;
  const v = value == null ? 0 : value;
  const col = healthColor(value);
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--track)" strokeWidth={sw} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col} strokeWidth={sw} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (c * v) / 100} style={{ transition: "stroke-dashoffset .8s cubic-bezier(.22,.61,.36,1)" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: size * 0.26, fontWeight: 700 }} className="tnum">
        {value == null ? "–" : value}
      </div>
    </div>
  );
}

/* Full multi-dimension viz that respects mode */
export function HealthViz({ health, mode, compact }) {
  const fallback = useHealthMode();
  const m = mode || fallback;
  const dims = S.DIMS;

  if (m === "rings") {
    return (
      <div style={{ display: "flex", gap: compact ? 12 : 18, flexWrap: "wrap" }}>
        {dims.map(d => (
          <div key={d} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <HealthRing value={health[d]} size={compact ? 34 : 42} sw={compact ? 3.5 : 4.5} />
            <span style={{ fontSize: 10.5, color: "var(--text-3)", fontWeight: 600 }}>{d}</span>
          </div>
        ))}
      </div>
    );
  }

  if (m === "pills") {
    return (
      <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
        {dims.map(d => {
          const v = health[d], col = healthColor(v);
          return (
            <span key={d} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 999,
              fontSize: 12, fontWeight: 600, background: `color-mix(in oklch, ${col} 13%, transparent)`, color: col,
              border: `1px solid color-mix(in oklch, ${col} 26%, transparent)` }}>
              <span style={{ width: 5, height: 5, borderRadius: 9, background: col }} />
              {d} {v == null ? "·" : ""}<span className="tnum" style={{ opacity: .85 }}>{v == null ? "—" : v}</span>
            </span>
          );
        })}
      </div>
    );
  }

  if (m === "sparkline") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: compact ? "1fr 1fr" : "1fr 1fr 1fr", gap: "10px 22px" }}>
        {dims.map(d => {
          const v = health[d], col = healthColor(v);
          const pts = sparkPoints(d, v);
          return (
            <div key={d} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 11.5, color: "var(--text-3)", width: 78, fontWeight: 600 }}>{d}</span>
              <svg width="64" height="20" viewBox="0 0 64 20" style={{ overflow: "visible" }}>
                <polyline points={pts} fill="none" stroke={v == null ? "var(--muted-status)" : col} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: v==null?.4:1 }} />
              </svg>
              <span className="tnum" style={{ fontSize: 12, fontWeight: 700, color: col, width: 24, textAlign: "right" }}>{v == null ? "—" : v}</span>
            </div>
          );
        })}
      </div>
    );
  }

  // default: bars
  return (
    <div style={{ display: "grid", gridTemplateColumns: compact ? "1fr" : "1fr 1fr", gap: "10px 26px" }}>
      {dims.map(d => {
        const v = health[d], col = healthColor(v);
        return (
          <div key={d} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 12, color: "var(--text-3)", width: 84, fontWeight: 600, flexShrink: 0 }}>{d}</span>
            <div style={{ flex: 1, height: 6, borderRadius: 99, background: "var(--track)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${v == null ? 0 : v}%`, background: col, borderRadius: 99,
                transformOrigin: "left", animation: "growBar .7s cubic-bezier(.22,.61,.36,1) both" }} />
            </div>
            <span className="tnum" style={{ fontSize: 12, fontWeight: 700, color: v == null ? "var(--text-4)" : col, width: 26, textAlign: "right" }}>
              {v == null ? "—" : v}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function sparkPoints(seed, end) {
  // deterministic pseudo-trend ending near `end`
  let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) % 97;
  const e = end == null ? 50 : end;
  const n = 7, pts = [];
  for (let i = 0; i < n; i++) {
    const noise = (((h + i * 13) % 19) - 9);
    const base = e - (n - 1 - i) * (e > 55 ? 2.5 : -1.5) + noise;
    const y = 18 - (Math.max(5, Math.min(98, base)) / 100) * 16;
    pts.push(`${(i / (n - 1)) * 64},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

/* tiny trend chip */
export function Trend({ dir, pct }) {
  if (dir === "flat" || !pct) return <span style={{ color: "var(--text-4)", fontSize: 12, fontWeight: 600 }}>—</span>;
  const up = dir === "up";
  const col = up ? "var(--ok)" : "var(--risk)";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 3, color: col, fontSize: 12, fontWeight: 700 }}>
      <Icon name={up ? "trend" : "trendDown"} size={13} sw={2} />{pct}%
    </span>
  );
}

/* kbd */
export function Kbd({ children }) {
  return <span className="mono" style={{ fontSize: 11, padding: "2px 6px", borderRadius: 5, background: "var(--surface-hi)", border: "1px solid var(--line-2)", color: "var(--text-3)" }}>{children}</span>;
}

/* ===== PRODUCT PRIMITIVES ===== */

/* tinted product avatar (hue-driven) */
export function ProductAvatar({ product, size = 40 }) {
  const h = product.hue ?? 248;
  return (
    <span style={{ width: size, height: size, borderRadius: Math.round(size * 0.28), display: "grid", placeItems: "center", flexShrink: 0,
      background: `linear-gradient(150deg, oklch(0.64 0.15 ${h}), oklch(0.5 0.15 ${h}))`,
      boxShadow: `0 2px 10px oklch(0.55 0.15 ${h} / 0.32)`, color: "white" }}>
      <Icon name={product.icon || "pkg"} size={Math.round(size * 0.5)} sw={1.85} />
    </span>
  );
}

/* product kind badge — App vs Initiative */
export function KindBadge({ kind }) {
  const isInit = kind === "Initiative";
  const col = isInit ? "var(--violet)" : "var(--info)";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "2px 8px", borderRadius: 999, fontSize: 11, fontWeight: 600,
      color: col, background: `color-mix(in oklch, ${col} 13%, transparent)`, border: `1px solid color-mix(in oklch, ${col} 26%, transparent)` }}>
      <Icon name={isInit ? "target" : "box"} size={11} sw={1.8} />{kind}
    </span>
  );
}

/* overlapping team avatars + overflow count */
export function TeamStack({ members, max = 4, size = 26 }) {
  const shown = members.slice(0, max);
  const extra = members.length - shown.length;
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {shown.map((m, i) => {
        const hue = (m.initials.charCodeAt(0) * 7) % 360;
        return (
          <span key={i} title={`${m.name} · ${m.role}`} style={{ width: size, height: size, borderRadius: Math.round(size * 0.3), marginLeft: i ? -size * 0.32 : 0,
            display: "grid", placeItems: "center", fontSize: size * 0.4, fontWeight: 700, position: "relative", zIndex: shown.length - i,
            color: `oklch(0.93 0.05 ${hue})`, background: `oklch(0.47 0.12 ${hue})`, border: "2px solid var(--surface)" }}>{m.initials}</span>
        );
      })}
      {extra > 0 && (
        <span style={{ width: size, height: size, borderRadius: Math.round(size * 0.3), marginLeft: -size * 0.32, display: "grid", placeItems: "center",
          fontSize: size * 0.36, fontWeight: 700, color: "var(--text-3)", background: "var(--surface-hi)", border: "2px solid var(--surface)" }}>+{extra}</span>
      )}
    </div>
  );
}

/* signature onboarding phase tracker: Connect → Map → Measure → Live */
export function PhaseTrack({ current, showLabels = false, dot = 26 }) {
  const phases = S.PHASES;
  const mt = Math.round(dot / 2) - 1;
  return (
    <div style={{ display: "flex", alignItems: "flex-start" }}>
      {phases.map((ph, i) => {
        const done = i < current, active = i === current;
        return (
          <React.Fragment key={ph.key}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, flexShrink: 0 }}>
              <span style={{ width: dot, height: dot, borderRadius: 99, display: "grid", placeItems: "center", flexShrink: 0,
                background: done ? ph.color : active ? `color-mix(in oklch, ${ph.color} 18%, transparent)` : "var(--surface-hi)",
                border: active ? `1.5px solid ${ph.color}` : "1.5px solid transparent",
                color: done ? "white" : active ? ph.color : "var(--text-4)" }}>
                {done ? <Icon name="check" size={Math.round(dot * 0.5)} sw={2.6} /> : <Icon name={ph.icon} size={Math.round(dot * 0.5)} />}
              </span>
              {showLabels && <span style={{ fontSize: 11.5, fontWeight: active ? 700 : 600, whiteSpace: "nowrap", color: active ? "var(--text)" : done ? "var(--text-2)" : "var(--text-4)" }}>{ph.label}</span>}
            </div>
            {i < phases.length - 1 && (
              <div style={{ flex: 1, minWidth: 16, height: 2, borderRadius: 2, marginTop: mt,
                background: done ? ph.color : "var(--line-2)" }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* phase status pill for a product */
export function PhasePill({ phase, size = "md" }) {
  const ph = S.PHASES.find(p => p.key === phase) || S.PHASES[0];
  const live = phase === "live";
  const fs = size === "sm" ? 11.5 : 12.5;
  const pad = size === "sm" ? "2px 9px 2px 8px" : "3px 11px 3px 9px";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: pad, borderRadius: 999, fontSize: fs, fontWeight: 600, whiteSpace: "nowrap",
      color: ph.color, background: `color-mix(in oklch, ${ph.color} 14%, transparent)`, border: `1px solid color-mix(in oklch, ${ph.color} 28%, transparent)` }}>
      {live ? <span style={{ width: 6, height: 6, borderRadius: 99, background: ph.color }} /> : <Icon name={ph.icon} size={13} sw={1.9} />}
      {live ? "Live" : `${ph.label}…`}
    </span>
  );
}

/* shared Toggle used across screens */
export function Toggle({ on: initial }) {
  const [on, setOn] = useState(initial);
  return (
    <button onClick={() => setOn(o => !o)} className="hov" style={{ width: 42, height: 24, borderRadius: 99, padding: 2, flexShrink: 0, background: on ? "var(--accent)" : "var(--surface-hi)", border: "1px solid var(--line-2)" }}>
      <span style={{ display: "block", width: 18, height: 18, borderRadius: 99, background: "white", transform: on ? "translateX(18px)" : "translateX(0)", transition: "transform .18s ease", boxShadow: "0 1px 3px rgba(0,0,0,.3)" }} />
    </button>
  );
}
