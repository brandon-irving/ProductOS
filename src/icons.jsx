/* ===== ICONS — original stroke set, Lucide-style geometry ===== */
export const Icon = ({ name, size = 18, sw = 1.6, fill, ...rest }) => {
  const P = ICON_PATHS[name] || ICON_PATHS.dot;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill || "none"}
      stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, display: "block" }} {...rest}>
      {P}
    </svg>
  );
};

const ICON_PATHS = {
  home: <><path d="M3 10.5 12 4l9 6.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-5.5h5V20"/></>,
  assistant: <><path d="M4 5.5h16v10H8.5L4 19z"/><circle cx="9" cy="10.5" r=".4"/><circle cx="12" cy="10.5" r=".4"/><circle cx="15" cy="10.5" r=".4"/></>,
  features: <><path d="M3 12h3.5l2-6 3.5 13 3-9 1.8 2H21"/></>,
  workshops: <><path d="M9 3v6.5L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L15 9.5V3"/><path d="M7.5 3h9"/><path d="M7 14h10"/></>,
  reports: <><path d="M4 20V4"/><path d="M4 20h16"/><rect x="7" y="11" width="3" height="6" rx=".5"/><rect x="12.5" y="7" width="3" height="10" rx=".5"/><rect x="18" y="13" width="0" height="4"/></>,
  library: <><path d="M5 4h6v16H5z"/><path d="M11 4h3l4 .8-3.2 15-3.8-.8"/></>,
  automations: <><circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.2M12 19.3v2.2M21.5 12h-2.2M4.7 12H2.5M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6M18.7 18.7l-1.6-1.6M6.9 6.9 5.3 5.3"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  arrowRight: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  arrowUpRight: <><path d="M7 17 17 7M9 7h8v8"/></>,
  chevronRight: <><path d="m9 6 6 6-6 6"/></>,
  chevronDown: <><path d="m6 9 6 6 6-6"/></>,
  route: <><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 8.5v4a3 3 0 0 0 3 3h6"/></>,
  flag: <><path d="M5 21V4"/><path d="M5 4h11l-2 3.5L16 11H5"/></>,
  analytics: <><path d="M4 19h16"/><path d="M5 15l4-4 3 2.5L19 7"/><circle cx="19" cy="7" r="1"/></>,
  jira: <><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12h7M12 8.5v7"/></>,
  github: <><path d="M9 19c-4 1.4-4-2-5.5-2.5M14.5 21v-3.2c0-.9-.3-1.5-.7-1.8 2.6-.3 5.2-1.3 5.2-5.7 0-1.3-.5-2.3-1.2-3.1.1-.3.5-1.5-.1-3.1 0 0-1-.3-3.2 1.2a11 11 0 0 0-5.8 0C6.5 3.3 5.5 3.6 5.5 3.6c-.6 1.6-.2 2.8-.1 3.1A4.5 4.5 0 0 0 4.2 9.8c0 4.4 2.6 5.4 5.1 5.7-.3.3-.6.8-.7 1.5-.6.3-2.2.8-3-1" /></>,
  figma: <><path d="M12 3H9a3 3 0 0 0 0 6h3zM12 3h3a3 3 0 0 1 0 6h-3zM12 9H9a3 3 0 0 0 0 6h3zM12 9h.5a3 3 0 1 1-3 3V9z"/></>,
  doc: <><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 13h5M10 16.5h5"/></>,
  alert: <><path d="M12 4 3 19h18z"/><path d="M12 10v4M12 17h.01"/></>,
  check: <><path d="m5 12.5 4.5 4.5L19 7"/></>,
  checkCircle: <><circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-4.8"/></>,
  dot: <><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/></>,
  owner: <><circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/></>,
  box: <><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/></>,
  branch: <><circle cx="7" cy="5" r="2.2"/><circle cx="7" cy="19" r="2.2"/><circle cx="17" cy="9" r="2.2"/><path d="M7 7.2v9.6M9.2 9H14a3 3 0 0 1 3 3v.5"/></>,
  more: <><circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none"/></>,
  x: <><path d="M6 6l12 12M18 6 6 18"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M18.4 5.6l1.4-1.4M4.2 19.8l1.4-1.4"/></>,
  moon: <><path d="M20 13.5A8 8 0 1 1 10.5 4 6.5 6.5 0 0 0 20 13.5z"/></>,
  sparkle: <><path d="M12 3c.5 4 1.8 5.5 6 6-4.2.5-5.5 2-6 6-.5-4-1.8-5.5-6-6 4.2-.5 5.5-2 6-6z"/></>,
  inbox: <><path d="M4 13h4l1.5 3h5L16 13h4"/><path d="M4 13 6 5h12l2 8v5H4z"/></>,
  bell: <><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/></>,
  filter: <><path d="M4 5h16l-6 7v6l-4 2v-8z"/></>,
  link: <><path d="M9 14a4 4 0 0 0 5.6.4l2.4-2.4a4 4 0 0 0-5.6-5.6L10 7.6"/><path d="M15 10a4 4 0 0 0-5.6-.4L7 12a4 4 0 0 0 5.6 5.6l1.4-1.2"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.2"/><rect x="13" y="4" width="7" height="7" rx="1.2"/><rect x="4" y="13" width="7" height="7" rx="1.2"/><rect x="13" y="13" width="7" height="7" rx="1.2"/></>,
  list: <><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></>,
  beaker: <><path d="M9 3v6.5L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L15 9.5V3"/><path d="M7.5 3h9M7 14h10"/></>,
  send: <><path d="M4 12 20 4l-7 16-2.5-6.5z"/><path d="m10.5 13.5 9.5-9.5"/></>,
  bolt: <><path d="M13 3 5 13h6l-1 8 8-10h-6z"/></>,
  shield: <><path d="M12 3 5 6v5c0 4 3 7 7 9 4-2 7-5 7-9V6z"/><path d="m9.5 12 1.8 1.8L15 9.5"/></>,
  target: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6" fill="currentColor" stroke="none"/></>,
  clock: <><circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/></>,
  trend: <><path d="M4 16 9 11l3 3 8-9"/><path d="M15 5h5v5"/></>,
  trendDown: <><path d="M4 8 9 13l3-3 8 9"/><path d="M15 19h5v-5"/></>,
  spark: <><path d="M4 18c2 0 2-8 4-8s2 5 4 5 2-9 4-9 2 7 4 7"/></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></>,
  pkg: <><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9M7.5 5.2 16 9.8"/></>,
  question: <><circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4 2c0 1.5-2 1.8-2 3M12 17h.01"/></>,
  calendar: <><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 9h16M8 3v4M16 3v4"/></>,
  zap: <><path d="M13 3 5 13h6l-1 8 8-10h-6z"/></>,
  panelLeft: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></>,
  globe: <><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 2.5 14 0 17M12 3.5c-2.5 2.5-2.5 14 0 17"/></>,
  trash: <><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/></>,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>,
  users: <><circle cx="9" cy="9" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 6.2a3 3 0 0 1 0 5.6M18 19a5.5 5.5 0 0 0-3-4.9"/></>,
};

export default Icon;
