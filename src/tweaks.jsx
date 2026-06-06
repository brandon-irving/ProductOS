import React, { useEffect } from "react";
import { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakSelect, TweakColor } from "./tweaks-panel.jsx";
/* ===== TWEAKS — theme / density / layout controls ===== */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "dark",
  "accent": "red",
  "density": "cozy",
  "rail": "expanded",
  "health": "bars"
}/*EDITMODE-END*/;

function ThemeTweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useEffect(() => {
    const r = document.documentElement;
    r.setAttribute("data-theme", t.theme);
    r.setAttribute("data-accent", t.accent);
    r.setAttribute("data-density", t.density);
    r.setAttribute("data-rail", t.rail);
    r.setAttribute("data-health", t.health);
  }, [t.theme, t.accent, t.density, t.rail, t.health]);

  // keep the sidebar quick-toggle in sync with panel state
  useEffect(() => {
    const h = (e) => setTweak("theme", e.detail);
    window.addEventListener("os-set-theme", h);
    return () => window.removeEventListener("os-set-theme", h);
  }, [setTweak]);

  return (
    <TweaksPanel>
      <TweakSection label="Appearance" />
      <TweakRadio label="Theme" value={t.theme} options={["dark", "light"]} onChange={v => setTweak("theme", v)} />
      <TweakColor label="Accent" value={ACCENT_HEX[t.accent]}
        options={[ACCENT_HEX.red, ACCENT_HEX.blue, ACCENT_HEX.green, ACCENT_HEX.orange]}
        onChange={hex => setTweak("accent", HEX_ACCENT[hex] || "red")} />

      <TweakSection label="Layout" />
      <TweakRadio label="Density" value={t.density} options={["cozy", "compact"]} onChange={v => setTweak("density", v)} />
      <TweakRadio label="Sidebar" value={t.rail} options={["expanded", "rail"]} onChange={v => setTweak("rail", v)} />

      <TweakSection label="Feature health" />
      <TweakSelect label="Visualization" value={t.health} options={["bars", "rings", "pills", "sparkline"]} onChange={v => setTweak("health", v)} />
    </TweaksPanel>
  );
}

const ACCENT_HEX = { red: "#d6442f", blue: "#5b6ef5", green: "#1f9d57", violet: "#9a5cf0", orange: "#e0922a" };
const HEX_ACCENT = Object.fromEntries(Object.entries(ACCENT_HEX).map(([k, v]) => [v, k]));
export { ThemeTweaks };
export default ThemeTweaks;
