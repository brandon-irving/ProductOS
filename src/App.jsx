import React from "react";
import { useState, useEffect, useRef, Btn, Kbd, ProductAvatar, PhasePill } from "./primitives.jsx";
import { Icon } from "./icons.jsx";
import { S } from "./data.js";
import { ThemeTweaks } from "./tweaks.jsx";
import { Home } from "./screens/Home.jsx";
import { Products } from "./screens/Products.jsx";
import { Assistant, Discovery } from "./screens/Assistant.jsx";
import { Features, FeatureDetail } from "./screens/Features.jsx";
import { Events } from "./screens/Events.jsx";
import { Standards } from "./screens/Standards.jsx";
import { Drafts } from "./screens/Drafts.jsx";
import { Workshop } from "./screens/Workshop.jsx";
import { Reports } from "./screens/Reports.jsx";
import { Library } from "./screens/Library.jsx";
import { Automations } from "./screens/Automations.jsx";
import { Settings } from "./screens/Settings.jsx";
import { Onboarding } from "./screens/Onboarding.jsx";
import { WorkspaceOnboarding } from "./screens/WorkspaceOnboarding.jsx";

/* ===== APP SHELL — sidebar nav, router, secondary screens, mount ===== */

const NAV = [
  { id: "home", label: "Home", icon: "home" },
  { id: "products", label: "Products", icon: "pkg" },
  { id: "assistant", label: "Assistant", icon: "assistant" },
  { id: "features", label: "Features", icon: "features" },
  { id: "events", label: "Events", icon: "analytics" },
  { id: "workshop", label: "Workshops", icon: "workshops" },
  { id: "standards", label: "Standards", icon: "shield" },
  { id: "reports", label: "Reports", icon: "reports" },
  { id: "library", label: "Library", icon: "library" },
  { id: "automations", label: "Automations", icon: "automations" },
];

/* ===== WORKSPACE AVATAR ===== */
function WsAvatar({ ws, size = 30 }) {
  return (
    <span style={{ width: size, height: size, borderRadius: Math.round(size * 0.3), display: "grid", placeItems: "center", flexShrink: 0, fontSize: size * 0.4, fontWeight: 800, letterSpacing: "-0.02em",
      color: "white", background: `linear-gradient(150deg, oklch(0.64 0.15 ${ws.hue}), oklch(0.5 0.15 ${ws.hue}))`, boxShadow: `0 2px 8px oklch(0.55 0.15 ${ws.hue} / 0.3)` }}>{ws.initials}</span>
  );
}
function wsPeopleCount(id) {
  const set = new Set();
  S.productsForWorkspace(id).forEach(p => p.team.forEach(m => set.add(m.initials)));
  return set.size;
}

/* ===== WORKSPACE SWITCHER — opens a full-screen "change context" modal ===== */
function WorkspaceSwitcher({ rail, currentId, setWorkspace, nav }) {
  const [open, setOpen] = useState(false);
  const cur = S.workspaceById(currentId);
  return (
    <div style={{ marginBottom: 10 }}>
      {/* trigger — styled as a context chip, distinct from the product dropdown */}
      <button onClick={() => setOpen(true)} className="hov ring" title={rail ? cur.name : undefined} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10,
        padding: rail ? 0 : "8px 10px", justifyContent: rail ? "center" : "flex-start", borderRadius: "var(--r-md)", background: "var(--bg)", border: "1px solid var(--line)" }}>
        <WsAvatar ws={cur} size={rail ? 34 : 30} />
        {!rail && <>
          <div style={{ flex: 1, minWidth: 0, textAlign: "left" }}>
            <div className="mono" style={{ fontSize: 9.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-4)", lineHeight: 1.2 }}>Workspace</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: 1.2 }}>{cur.name}</div>
          </div>
          <Icon name="more" size={16} style={{ color: "var(--text-4)", flexShrink: 0 }} />
        </>}
      </button>
      {open && <WorkspaceSwitchModal currentId={currentId} setWorkspace={setWorkspace} nav={nav} onClose={() => setOpen(false)} />}
    </div>
  );
}

function WorkspaceSwitchModal({ currentId, setWorkspace, nav, onClose }) {
  const cur = S.workspaceById(currentId);
  const choose = (w) => { onClose(); if (w.id !== currentId) setWorkspace(w.id); };
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "color-mix(in oklch, var(--bg) 50%, transparent)", backdropFilter: "blur(5px)", display: "grid", placeItems: "center", padding: 24 }}>
      <div onClick={e => e.stopPropagation()} className="fade-up" style={{ width: "min(600px, 100%)", maxHeight: "88vh", overflowY: "auto", background: "var(--surface)", border: "1px solid var(--line-2)", borderRadius: "var(--r-xl)", boxShadow: "var(--shadow)" }}>
        {/* header */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "22px 24px", borderBottom: "1px solid var(--line)" }}>
          <span style={{ width: 38, height: 38, borderRadius: 10, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name="globe" size={20} /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em" }}>Switch workspace</h2>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-3)", lineHeight: 1.45 }}>You're in <strong style={{ color: "var(--text-2)" }}>{cur.name}</strong>. Switching changes every product, member, and connected tool you see.</p>
          </div>
          <button onClick={onClose} className="hov" style={{ width: 32, height: 32, borderRadius: 8, display: "grid", placeItems: "center", color: "var(--text-3)", flexShrink: 0 }}><Icon name="x" size={17} /></button>
        </div>

        {/* workspace cards */}
        <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 11 }}>
          {S.WORKSPACES.map(w => {
            const active = w.id === currentId;
            return (
              <div key={w.id} onClick={() => !active && choose(w)} className="hov" style={{ display: "flex", alignItems: "center", gap: 15, padding: "16px 18px", borderRadius: "var(--r-lg)",
                cursor: active ? "default" : "pointer", background: active ? "var(--accent-soft)" : "var(--surface-2)", border: active ? "1px solid var(--accent-line)" : "1px solid var(--line)" }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = "var(--line-2)"; e.currentTarget.style.background = "var(--surface-hi)"; } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = "var(--line)"; e.currentTarget.style.background = "var(--surface-2)"; } }}>
                <WsAvatar ws={w} size={46} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{w.name}</div>
                  <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 3 }}>{w.kind} · {S.productsForWorkspace(w.id).length} products · {wsPeopleCount(w.id)} people</div>
                  <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--text-4)", lineHeight: 1.4 }}>{w.blurb}</p>
                </div>
                {active
                  ? <span style={{ flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 700, letterSpacing: ".03em", textTransform: "uppercase", color: "var(--accent)", background: "var(--surface)", border: "1px solid var(--accent-line)", padding: "4px 10px", borderRadius: 999 }}><Icon name="checkCircle" size={14} />Current</span>
                  : <Btn size="sm" variant="solid" iconRight="arrowRight" onClick={(e) => { e.stopPropagation(); choose(w); }} style={{ flexShrink: 0 }}>Switch</Btn>}
              </div>
            );
          })}
        </div>

        {/* footer */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "16px 22px", borderTop: "1px solid var(--line)" }}>
          <Btn variant="ghost" icon="settings" onClick={() => { onClose(); nav("settings", "workspaces"); }}>Manage workspaces</Btn>
          <Btn variant="primary" icon="plus" onClick={() => { onClose(); nav("ws-onboarding", "new"); }}>Add workspace</Btn>
        </div>
      </div>
    </div>
  );
}

/* ===== PRODUCT SWITCHER — workspace-level dropdown ===== */
function ProductSwitcher({ rail, currentId, workspaceId, setProduct, nav }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ left: 16, top: 80 });
  const btnRef = useRef(null);
  const cur = S.productById(currentId);
  const wsProducts = S.productsForWorkspace(workspaceId);
  const live = wsProducts.filter(p => p.phase === "live");
  const onb = wsProducts.filter(p => p.phase !== "live");

  const openMenu = () => {
    const r = btnRef.current.getBoundingClientRect();
    setPos({ left: r.left, top: r.bottom + 6 });
    setOpen(true);
  };
  const choose = (p) => {
    setOpen(false);
    if (p.phase === "live") { setProduct(p.id); nav("home"); }
    else nav("onboarding", p.id);
  };
  const Row = ({ p }) => (
    <button onClick={() => choose(p)} className="hov" style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "8px 9px", borderRadius: "var(--r-md)", textAlign: "left" }}
      onMouseEnter={e => e.currentTarget.style.background = "var(--surface-2)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
      <ProductAvatar product={p} size={30} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
        <div style={{ fontSize: 11, color: "var(--text-4)" }}>{p.kind}</div>
      </div>
      {p.id === currentId ? <Icon name="check" size={15} sw={2.4} style={{ color: "var(--accent)" }} /> : <PhasePill phase={p.phase} size="sm" />}
    </button>
  );

  return (
    <div style={{ marginBottom: 14 }}>
      <button ref={btnRef} onClick={() => open ? setOpen(false) : openMenu()} className="hov ring" title={rail ? cur.name : undefined} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10,
        padding: rail ? 0 : "8px 10px", justifyContent: rail ? "center" : "flex-start", borderRadius: "var(--r-md)", background: "var(--surface)", border: "1px solid var(--line)" }}>
        <ProductAvatar product={cur} size={rail ? 38 : 30} />
        {!rail && <>
          <div style={{ flex: 1, minWidth: 0, textAlign: "left" }}>
            <div style={{ fontSize: 13.5, fontWeight: 650, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: 1.15 }}>{cur.name}</div>
            <div style={{ fontSize: 11, color: "var(--text-4)" }}>{cur.kind} · {cur.phase === "live" ? "Live" : "Onboarding"}</div>
          </div>
          <Icon name="chevronDown" size={15} style={{ color: "var(--text-4)", flexShrink: 0 }} />
        </>}
      </button>
      {open && <>
        <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 60 }} />
        <div className="fade-in" style={{ position: "fixed", left: pos.left, top: pos.top, width: 290, zIndex: 61, background: "var(--surface)", border: "1px solid var(--line-2)", borderRadius: "var(--r-lg)", boxShadow: "var(--shadow)", padding: 7, maxHeight: "min(72vh, 560px)", overflowY: "auto" }}>
          {live.length > 0 && <>
            <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-4)", padding: "6px 9px 7px" }}>Live products</div>
            {live.map(p => <Row key={p.id} p={p} />)}
          </>}
          {onb.length > 0 && <>
            <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-4)", padding: "11px 9px 7px" }}>Onboarding</div>
            {onb.map(p => <Row key={p.id} p={p} />)}
          </>}
          <div style={{ borderTop: "1px solid var(--line)", margin: "7px 4px", paddingTop: 7, display: "flex", flexDirection: "column", gap: 2 }}>
            <button onClick={() => { setOpen(false); nav("products"); }} className="hov" style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 9px", borderRadius: "var(--r-md)", color: "var(--text-2)", fontSize: 13, fontWeight: 600 }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--surface-2)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}><Icon name="grid" size={16} style={{ color: "var(--text-3)" }} />All products</button>
            <button onClick={() => { setOpen(false); nav("onboarding", "new"); }} className="hov" style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 9px", borderRadius: "var(--r-md)", color: "var(--accent)", fontSize: 13, fontWeight: 600 }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--accent-soft)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}><Icon name="plus" size={16} />Add a product</button>
          </div>
        </div>
      </>}
    </div>
  );
}

function useHtmlAttr(name, fallback) {
  const [v, setV] = useState(() => document.documentElement.getAttribute(name) || fallback);
  useEffect(() => {
    const o = new MutationObserver(() => setV(document.documentElement.getAttribute(name) || fallback));
    o.observe(document.documentElement, { attributes: true, attributeFilter: [name] });
    return () => o.disconnect();
  }, []);
  return v;
}

class ErrorBoundary extends React.Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err, info) { console.error("SCREEN ERROR:", err, info); }
  render() {
    if (this.state.err) return <div style={{ padding: 40, color: "var(--risk)", fontFamily: "var(--font-mono)", fontSize: 13, whiteSpace: "pre-wrap" }}>{String(this.state.err && this.state.err.stack || this.state.err)}</div>;
    return this.props.children;
  }
}

function App() {
  const [route, setRoute] = useState({ view: "home", param: null });
  const [workspaceId, setWorkspaceId] = useState("nba-rd");
  const [productId, setProductId] = useState("player-tracking");
  const nav = (view, param = null) => { setRoute({ view, param }); const m = document.getElementById("main"); if (m) m.scrollTop = 0; };
  const setProduct = (id) => setProductId(id);
  const setWorkspace = (id) => {
    setWorkspaceId(id);
    const fp = S.firstLiveProduct(id);
    setProductId(fp.id);
    nav(fp.phase === "live" ? "home" : "products");
  };
  const product = S.productById(productId);
  const workspace = S.workspaceById(workspaceId);
  const rail = useHtmlAttr("data-rail", "expanded") === "rail";
  const theme = useHtmlAttr("data-theme", "dark");

  // top-level nav id for active state
  const activeNav = ({ feature: "features", discovery: "events", drafts: null, settings: null, onboarding: null, "ws-onboarding": null }[route.view]) || route.view;

  const setTheme = (t) => {
    document.documentElement.setAttribute("data-theme", t);
    window.dispatchEvent(new CustomEvent("os-set-theme", { detail: t }));
  };

  return (
    <div className="app-root">
      {/* SIDEBAR */}
      <nav style={{ width: rail ? 68 : 244, flexShrink: 0, borderRight: "1px solid var(--line)", background: "var(--bg-2)", display: "flex", flexDirection: "column", padding: rail ? "16px 12px" : "16px 14px", transition: "width .2s ease", overflow: "hidden" }}>
        {/* workspace switcher */}
        <WorkspaceSwitcher rail={rail} currentId={workspaceId} setWorkspace={setWorkspace} nav={nav} />

        {/* product switcher */}
        <ProductSwitcher rail={rail} currentId={productId} workspaceId={workspaceId} setProduct={setProduct} nav={nav} />

        {/* search */}
        {!rail ? (
          <button onClick={() => nav("assistant")} className="hov" style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 11px", borderRadius: "var(--r-md)", background: "var(--surface)", border: "1px solid var(--line)", marginBottom: 16, color: "var(--text-4)" }}>
            <Icon name="search" size={15} /><span style={{ fontSize: 13, flex: 1, textAlign: "left" }}>Search…</span><Kbd>⌘K</Kbd>
          </button>
        ) : (
          <button onClick={() => nav("assistant")} className="hov" style={{ width: 44, height: 38, margin: "0 auto 14px", borderRadius: "var(--r-md)", background: "var(--surface)", border: "1px solid var(--line)", display: "grid", placeItems: "center", color: "var(--text-4)" }}><Icon name="search" size={16} /></button>
        )}

        {/* nav items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV.map(item => {
            const active = activeNav === item.id;
            return (
              <button key={item.id} onClick={() => nav(item.id)} className="hov ring" title={rail ? item.label : undefined} style={{
                display: "flex", alignItems: "center", gap: 12, padding: rail ? "10px 0" : "9px 11px", borderRadius: "var(--r-md)",
                justifyContent: rail ? "center" : "flex-start",
                color: active ? "var(--text)" : "var(--text-3)",
                background: active ? "var(--surface)" : "transparent",
                border: active ? "1px solid var(--line)" : "1px solid transparent",
                fontWeight: active ? 650 : 500, fontSize: 13.5,
              }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = "var(--surface-2)"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                <Icon name={item.icon} size={18} sw={active ? 1.9 : 1.7} style={{ color: active ? "var(--accent)" : "inherit" }} />
                {!rail && item.label}
              </button>
            );
          })}
        </div>

        <div style={{ flex: 1 }} />

        {/* settings + onboarding */}
        <div style={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: 10 }}>
          <button onClick={() => nav("settings")} className="hov" title="Settings" style={{ display: "flex", alignItems: "center", gap: 12, padding: rail ? "10px 0" : "9px 11px", borderRadius: "var(--r-md)", justifyContent: rail ? "center" : "flex-start", color: (route.view === "settings" || route.view === "onboarding") ? "var(--text)" : "var(--text-3)", background: (route.view === "settings" || route.view === "onboarding") ? "var(--surface)" : "transparent", fontSize: 13.5, border: (route.view === "settings" || route.view === "onboarding") ? "1px solid var(--line)" : "1px solid transparent" }}>
            <Icon name="settings" size={18} style={{ color: (route.view === "settings" || route.view === "onboarding") ? "var(--accent)" : "inherit" }} />{!rail && "Settings"}
          </button>
        </div>

        {/* user */}
        <div style={{ borderTop: "1px solid var(--line)", paddingTop: 12, display: "flex", alignItems: "center", gap: 10, justifyContent: rail ? "center" : "flex-start" }}>
          <span style={{ width: 30, height: 30, borderRadius: 8, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>BI</span>
          {!rail && (
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.1 }}>Ben Irving</div>
              <div style={{ fontSize: 11.5, color: "var(--text-4)" }}>R&D Product Lead</div>
            </div>
          )}
          {!rail && (
            <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="hov ring" title="Toggle theme" style={{ width: 30, height: 30, borderRadius: 8, display: "grid", placeItems: "center", color: "var(--text-3)" }}>
              <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
            </button>
          )}
        </div>
      </nav>

      {/* MAIN */}
      <main id="main" style={{ flex: 1, overflowY: "auto", overflowX: "hidden", background: "var(--bg)" }}>
        <ErrorBoundary key={route.view + ":" + productId + ":" + workspaceId}>
        {route.view === "home" && <Home nav={nav} product={product} />}
        {route.view === "products" && <Products nav={nav} setProduct={setProduct} currentId={productId} workspace={workspace} />}
        {route.view === "assistant" && <Assistant nav={nav} />}
        {route.view === "features" && <Features nav={nav} product={product} />}
        {route.view === "feature" && <FeatureDetail id={route.param} nav={nav} />}
        {route.view === "events" && <Events nav={nav} product={product} />}
        {route.view === "standards" && <Standards nav={nav} product={product} />}
        {route.view === "drafts" && <Drafts nav={nav} product={product} />}
        {route.view === "discovery" && <Discovery nav={nav} />}
        {route.view === "workshop" && <Workshop nav={nav} initialType={route.param} />}
        {route.view === "reports" && <Reports nav={nav} />}
        {route.view === "library" && <Library nav={nav} />}
        {route.view === "automations" && <Automations nav={nav} />}
        {route.view === "settings" && <Settings nav={nav} section={route.param} workspace={workspace} setWorkspace={setWorkspace} />}
        {route.view === "onboarding" && <Onboarding nav={nav} productId={route.param} setProduct={setProduct} workspace={workspace} />}
        {route.view === "ws-onboarding" && <WorkspaceOnboarding nav={nav} setWorkspace={setWorkspace} />}
        </ErrorBoundary>
      </main>

      <ThemeTweaks />
    </div>
  );
}

export { App };
export default App;
