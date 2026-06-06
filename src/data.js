/* ===== MOCK DATA — NBA R&D product graph ===== */

const STATUS = {
  healthy:   { label: "Healthy",          color: "var(--ok)",           tone: "ok" },
  needsData: { label: "Needs Data",       color: "var(--muted-status)", tone: "muted" },
  attention: { label: "Needs Attention",  color: "var(--warn)",         tone: "warn" },
  risk:      { label: "At Risk",          color: "var(--risk)",         tone: "risk" },
  changed:   { label: "Recently Changed", color: "var(--info)",         tone: "info" },
  unowned:   { label: "Unowned",          color: "var(--violet)",       tone: "violet" },
  review:    { label: "Under Review",     color: "var(--muted-status)", tone: "muted" },
};

// health dimensions: value 0..100, or null = unknown
const DIMS = ["Adoption", "Engagement", "Reliability", "Accuracy", "Analytics", "Docs", "Ownership"];

const FEATURES = [
  /* ===== Player Tracking Platform (workspace: nba-rd) ===== */
  {
    id: "optical-pipeline", name: "Optical Tracking Pipeline", category: "Tracking", productId: "player-tracking",
    status: "healthy", confidence: 97, owner: "Performance Lab", ownerInitials: "OH",
    product: "Player Tracking Platform", trend: "up", trendPct: 8,
    blurb: "Ingests multi-camera court feeds into player & ball position data.",
    health: { Adoption: 95, Engagement: 88, Reliability: 92, Accuracy: 90, Analytics: 86, Docs: 78, Ownership: 100 },
    summary: "The backbone of every tracking product. Frame loss is well within tolerance and downstream models depend on it across all 30 arenas.",
    signals: {
      routes: ["/tracking/ingest", "/tracking/calibrate"],
      flags: ["edge-infer-v2", "multicam-sync"],
      events: ["frame_ingested", "calibration_completed", "frame_dropped"],
      jira: ["RND-820", "RND-901"],
      repos: ["tracking-pipeline", "edge-infer"],
      figma: ["Calibration Dashboard"],
      docs: ["Tracking Pipeline RFC", "Camera Calibration spec"],
    },
    suggestions: ["Document the edge-infer-v2 latency budget"],
    changed: "9d ago",
  },
  {
    id: "load-metrics", name: "Player Load Metrics", category: "Performance", productId: "player-tracking",
    status: "needsData", confidence: 90, owner: "Performance Lab", ownerInitials: "TM",
    product: "Player Tracking Platform", trend: "up", trendPct: 12,
    blurb: "Derives speed, distance, and mechanical load per player per game.",
    health: { Adoption: 71, Engagement: 64, Reliability: 85, Accuracy: null, Analytics: 34, Docs: 52, Ownership: 100 },
    summary: "Load metrics are computed and surfaced to teams, but there's no event confirming whether sports-science staff actually export or act on them. Accuracy is unvalidated against the wearable ground truth.",
    signals: {
      routes: ["/metrics/load", "/metrics/player/:id"],
      flags: ["load-metrics-v3"],
      events: ["load_metric_viewed", "load_metric_exported"],
      jira: ["RND-1102", "RND-1140"],
      repos: ["tracking-pipeline", "metrics-service"],
      figma: ["Load Metrics Redesign"],
      docs: ["Load Model spec"],
    },
    suggestions: [
      "Add load_report_downloaded event",
      "Validate output against wearable ground truth",
      "Link current Figma frame to the active RND epic",
    ],
    changed: "2d ago",
  },
  {
    id: "court-vision", name: "Real-Time Court Vision", category: "Tracking", productId: "player-tracking",
    status: "risk", confidence: 95, owner: "Performance Lab", ownerInitials: "JL",
    product: "Player Tracking Platform", trend: "down", trendPct: 14,
    blurb: "Low-latency live positions streamed to broadcast & bench tablets.",
    health: { Adoption: 62, Engagement: 51, Reliability: 48, Accuracy: 70, Analytics: 66, Docs: 60, Ownership: 100 },
    summary: "End-to-end latency is spiking past the 800ms broadcast budget since the edge-infer-v2 rollout. Dropped-frame events are concentrated in three arenas with older capture hardware.",
    signals: {
      routes: ["/tracking/live", "/tracking/stream"],
      flags: ["edge-infer-v2", "live-court-vision"],
      events: ["live_stream_started", "frame_dropped", "latency_breach"],
      jira: ["RND-1502", "RND-1517", "RND-1520"],
      repos: ["edge-infer", "stream-gateway"],
      figma: ["Bench Tablet View"],
      docs: ["Latency Budget", "Live Vision PRD"],
    },
    suggestions: [
      "Investigate latency_breach spike since edge-infer-v2",
      "Roll edge-infer-v2 back to 20% while triaging",
    ],
    changed: "4h ago",
  },
  {
    id: "tracking-api", name: "Tracking Data API", category: "Platform", productId: "player-tracking",
    status: "healthy", confidence: 96, owner: "Performance Lab", ownerInitials: "RK",
    product: "Player Tracking Platform", trend: "flat", trendPct: 2,
    blurb: "Authenticated API serving tracking data to teams and partners.",
    health: { Adoption: 89, Engagement: 80, Reliability: 93, Accuracy: 88, Analytics: 82, Docs: 84, Ownership: 100 },
    summary: "Stable and well-documented. Powers downstream team analytics and the partner data program with consistent uptime.",
    signals: {
      routes: ["/api/v2/tracking", "/api/v2/games/:id"],
      flags: ["api-rate-limit-v2"],
      events: ["api_request", "api_key_issued"],
      jira: ["RND-1205"],
      repos: ["tracking-api", "auth-gateway"],
      figma: [],
      docs: ["Tracking API reference", "Partner Data program"],
    },
    suggestions: [],
    changed: "16d ago",
  },

  /* ===== Draft & Scouting Analytics (workspace: nba-rd) ===== */
  {
    id: "prospect-model", name: "Prospect Rankings Model", category: "Modeling", productId: "draft-analytics",
    status: "attention", confidence: 88, owner: "Scouting Science", ownerInitials: "MW",
    product: "Draft & Scouting Analytics", trend: "down", trendPct: 7,
    blurb: "ML model ranking draft prospects from college, G League & intl data.",
    health: { Adoption: 74, Engagement: 58, Reliability: 86, Accuracy: 61, Analytics: 70, Docs: 66, Ownership: 100 },
    summary: "Model accuracy drifted after the combine-data merge changed feature scaling. Scouts are flagging rankings that don't match film, eroding trust in the model.",
    signals: {
      routes: ["/draft/rankings", "/draft/prospect/:id"],
      flags: ["combine-features-v2"],
      events: ["ranking_viewed", "ranking_overridden"],
      jira: ["RND-1410", "RND-1433"],
      repos: ["draft-model", "feature-store"],
      figma: ["Rankings Board"],
      docs: ["Prospect Model card"],
    },
    suggestions: ["A/B test pre- vs post-merge feature scaling", "Add scout_agreement signal to the model card"],
    changed: "3d ago",
  },
  {
    id: "combine-ingest", name: "Combine Data Ingest", category: "Data", productId: "draft-analytics",
    status: "changed", confidence: 91, owner: "Scouting Science", ownerInitials: "HK",
    product: "Draft & Scouting Analytics", trend: "up", trendPct: 19,
    blurb: "Pipelines for combine measurements, athletic testing & medical flags.",
    health: { Adoption: 80, Engagement: 72, Reliability: 84, Accuracy: 79, Analytics: 75, Docs: 55, Ownership: 100 },
    summary: "Multiple merged PRs in the last week added the 2026 combine schema. Throughput is up, but docs lag the new fields and there's no event for rejected rows.",
    signals: {
      routes: ["/draft/combine", "/draft/combine/upload"],
      flags: ["combine-2026-schema"],
      events: ["combine_row_ingested", "combine_row_rejected"],
      jira: ["RND-1455", "RND-1460"],
      repos: ["feature-store", "combine-ingest"],
      figma: [],
      docs: ["Combine Schema 2026"],
    },
    suggestions: ["Update Combine docs for 2026 schema", "Confirm combine_row_rejected coverage"],
    changed: "6h ago",
  },
  {
    id: "scout-hub", name: "Scout Report Hub", category: "Workflow", productId: "draft-analytics",
    status: "unowned", confidence: 78, owner: null, ownerInitials: null,
    product: "Draft & Scouting Analytics", trend: "flat", trendPct: 0,
    blurb: "Where regional scouts file, tag, and search written reports.",
    health: { Adoption: 57, Engagement: 49, Reliability: 73, Accuracy: null, Analytics: 38, Docs: 60, Ownership: 0 },
    summary: "Used by every regional scout but no team is accountable for it. Search relevance complaints have nowhere to route, and there's no analytics on report quality.",
    signals: {
      routes: ["/scouting/reports", "/scouting/report/:id"],
      flags: ["report-search-v2"],
      events: ["report_filed", "report_searched"],
      jira: ["RND-1188"],
      repos: ["scout-hub"],
      figma: [],
      docs: ["Scout Report format"],
    },
    suggestions: ["Assign an owning team", "Add report_quality_rated event"],
    changed: "28d ago",
  },

  /* ===== League Scheduling Engine (workspace: bball-ops) ===== */
  {
    id: "schedule-optimizer", name: "Schedule Optimizer", category: "Optimization", productId: "scheduling",
    status: "healthy", confidence: 94, owner: "Ops Engineering", ownerInitials: "DC",
    product: "League Scheduling Engine", trend: "up", trendPct: 6,
    blurb: "Generates the 1,230-game season schedule under arena & TV constraints.",
    health: { Adoption: 92, Engagement: 70, Reliability: 90, Accuracy: 85, Analytics: 80, Docs: 82, Ownership: 100 },
    summary: "Produces a compliant draft schedule in minutes instead of weeks. Constraint violations are caught pre-publish and the solver is well instrumented.",
    signals: {
      routes: ["/schedule/build", "/schedule/constraints"],
      flags: ["solver-v4"],
      events: ["schedule_generated", "constraint_violated"],
      jira: ["OPS-410", "OPS-455"],
      repos: ["schedule-solver", "constraints-svc"],
      figma: ["Constraint Editor"],
      docs: ["Solver RFC", "Constraint catalog"],
    },
    suggestions: ["Document the new TV-window constraints"],
    changed: "11d ago",
  },
  {
    id: "rest-balancer", name: "Travel & Rest Balancer", category: "Optimization", productId: "scheduling",
    status: "review", confidence: 75, owner: "Ops Engineering", ownerInitials: "RK",
    product: "League Scheduling Engine", trend: "flat", trendPct: 1,
    blurb: "Minimizes back-to-backs and long road trips across the season.",
    health: { Adoption: 48, Engagement: 44, Reliability: 82, Accuracy: 70, Analytics: 50, Docs: 46, Ownership: 100 },
    summary: "A new module recently promoted from a discovery candidate. Fairness of the rest distribution is pending competition-committee review before it can affect published schedules.",
    signals: {
      routes: ["/schedule/rest"],
      flags: ["rest-balancer-v1"],
      events: ["rest_score_computed", "b2b_flagged"],
      jira: ["OPS-488"],
      repos: ["schedule-solver"],
      figma: ["Rest Report"],
      docs: [],
    },
    suggestions: ["Get competition-committee sign-off on fairness", "Add rest_score by-team breakdown event"],
    changed: "3d ago",
  },
];

const SIGNAL_META = {
  routes: { icon: "route",     label: "Routes",    mono: true },
  flags:  { icon: "flag",      label: "Flags",     mono: true },
  events: { icon: "analytics", label: "Analytics", mono: true },
  jira:   { icon: "jira",      label: "Jira",      mono: true },
  repos:  { icon: "github",    label: "GitHub",    mono: true },
  figma:  { icon: "figma",     label: "Figma",     mono: false },
  docs:   { icon: "doc",       label: "Docs",      mono: false },
};

// discovery queue (feature candidates)
const DISCOVERY = [
  { name: "Lineup Optimizer", confidence: 0.64, category: "Modeling", evidence: ["Route: /lineups", "Event: lineup_simulated", "Component: LineupSim.tsx"] },
  { name: "Referee Heatmaps", confidence: 0.57, category: "Officiating", evidence: ["Flag: ref-heatmap", "Repo: officiating-review", "Route present on review pages"] },
  { name: "Fatigue Index", confidence: 0.53, category: "Performance", evidence: ["Event: fatigue_scored", "Repo: metrics-service"] },
];

// home — needs attention (tagged by productId)
const ATTENTION = [
  { kind: "risk", productId: "player-tracking", feature: "Real-Time Court Vision", featureId: "court-vision", text: "latency_breach up 14% since edge-infer-v2 rollout", time: "4h ago", icon: "alert" },
  { kind: "muted", productId: "player-tracking", feature: "Player Load Metrics", featureId: "load-metrics", text: "Analytics gap — no export event, accuracy unvalidated", time: "2d ago", icon: "analytics" },
  { kind: "warn", productId: "draft-analytics", feature: "Prospect Rankings Model", featureId: "prospect-model", text: "Accuracy drift after combine-data merge", time: "3d ago", icon: "trendDown" },
  { kind: "violet", productId: "draft-analytics", feature: "Scout Report Hub", featureId: "scout-hub", text: "Feature has no configured owner", time: "now", icon: "owner" },
  { kind: "muted", productId: "scheduling", feature: "Travel & Rest Balancer", featureId: "rest-balancer", text: "Pending competition-committee fairness review", time: "3d ago", icon: "clock" },
];

// home — drafts awaiting approval (tagged by productId)
const DRAFTS = [
  { type: "Jira story", productId: "player-tracking", title: "Add load_report_downloaded event", target: "RND · Performance Lab", status: "pending" },
  { type: "Confluence", productId: "player-tracking", title: "Edge-infer-v2 latency incident postmortem", target: "Performance Lab space", status: "pending" },
  { type: "Jira story", productId: "draft-analytics", title: "Document combine-2026 schema fields", target: "RND · Scouting Science", status: "pending" },
  { type: "Confluence", productId: "scheduling", title: "Rest-balancer fairness sign-off request", target: "Competition Committee", status: "pending" },
];

// home — recent changes (daily brief, tagged by productId)
const CHANGES = [
  { productId: "player-tracking", icon: "branch", text: "3 PRs merged in", em: "edge-infer", sub: "edge-infer-v2 hotfix + 2 follow-ups" },
  { productId: "player-tracking", icon: "jira", text: "4 stories moved to", em: "In Review", sub: "Player Tracking epic" },
  { productId: "player-tracking", icon: "alert", text: "Latency anomaly on", em: "Real-Time Court Vision", sub: "breaches +14% after edge-infer-v2" },
  { productId: "draft-analytics", icon: "flag", text: "Flag changed:", em: "combine-2026-schema", sub: "rolled 25% → 100% on Draft Analytics" },
  { productId: "draft-analytics", icon: "trend", text: "Throughput up on", em: "Combine Data Ingest", sub: "+19% after the 2026 schema merge" },
  { productId: "scheduling", icon: "branch", text: "Solver run completed in", em: "schedule-solver", sub: "1,230-game draft generated in 4m" },
  { productId: "scheduling", icon: "alert", text: "Pending review on", em: "Travel & Rest Balancer", sub: "competition-committee fairness sign-off" },
];

// assistant — capability chips
const ASSISTANT_MODES = ["Ask", "Research", "Analyze", "Create", "Compare", "Audit"];
const ASSISTANT_SUGGESTIONS = [
  "Which features are missing analytics?",
  "What changed in the Tracking Pipeline this week?",
  "Create a Jira story to validate Player Load Metrics",
  "Which feature flags are stale?",
  "What's at risk for the next release?",
];

// workshops list
const WORKSHOPS = [
  { id: "story", name: "Story Workshop", icon: "doc", desc: "Idea → researched, connected, team-standardized story", count: 3 },
  { id: "prd", name: "PRD Workshop", icon: "layers", desc: "Full product requirement docs with linked signals", count: 1 },
  { id: "experiment", name: "Experiment Workshop", icon: "beaker", desc: "Hypothesis, flag plan, and success metrics", count: 0 },
  { id: "release", name: "Release Plan", icon: "pkg", desc: "Readiness checklist across work, flags, docs, analytics", count: 2 },
  { id: "triage", name: "Bug Triage", icon: "alert", desc: "Cluster incidents and errors into actionable work", count: 0 },
  { id: "copy", name: "UX Copy", icon: "assistant", desc: "On-brand microcopy reviewed against guidelines", count: 0 },
];

// story workshop pipeline stages
const STORY_STAGES = ["Idea", "Research", "Problem", "Story", "Acceptance", "Analytics", "Rollout", "Review"];

// integrations for onboarding
const INTEGRATIONS = [
  { id: "github", name: "GitHub", icon: "github", purpose: "Source code & PR activity", status: "connected", meta: "11 repos" },
  { id: "jira", name: "Jira", icon: "jira", purpose: "Delivery work", status: "connected", meta: "RND project" },
  { id: "confluence", name: "Confluence", icon: "doc", purpose: "Docs & decisions", status: "connected", meta: "4 spaces" },
  { id: "figma", name: "Figma", icon: "figma", purpose: "Design source of truth", status: "connected", meta: "14 files" },
  { id: "launchdarkly", name: "LaunchDarkly", icon: "flag", purpose: "Rollouts & experiments", status: "connected", meta: "2 envs" },
  { id: "amplitude", name: "Amplitude", icon: "analytics", purpose: "Usage behavior", status: "connected", meta: "events synced" },
  { id: "sentry", name: "Sentry", icon: "shield", purpose: "Reliability", status: "syncing", meta: "indexing…" },
  { id: "secondspectrum", name: "Second Spectrum Feed", icon: "globe", purpose: "Optical tracking source", status: "available", meta: "Domain source" },
  { id: "slack", name: "Slack", icon: "assistant", purpose: "Ideas & notifications", status: "available", meta: null },
  { id: "datadog", name: "Datadog", icon: "trend", purpose: "Observability", status: "available", meta: null },
];

const MATURITY = [
  { level: 1, name: "Connected", desc: "Tools are linked", done: true },
  { level: 2, name: "Mapped", desc: "Features mapped to signals", done: true },
  { level: 3, name: "Measured", desc: "Feature health is visible", done: true },
  { level: 4, name: "Assisted", desc: "Assistant drafts & analyzes work", done: false, active: true },
  { level: 5, name: "Automated", desc: "Product rituals run on schedule", done: false },
];

/* ===== WORKSPACES — top-level tenants (a team's R&D org) ===== */
const WORKSPACES = [
  { id: "nba-rd",    name: "NBA R&D",                kind: "League R&D",        initials: "RD", hue: 27,  domain: "rd.nbalab.org",  blurb: "Research & development across tracking, scouting, and performance science." },
  { id: "bball-ops", name: "Basketball Operations",  kind: "League Operations", initials: "BO", hue: 248, domain: "ops.nbalab.org", blurb: "Scheduling, compliance, and competition systems." },
];

/* ===== PHASES — product onboarding lifecycle: Connect → Map → Measure → Live ===== */
const PHASES = [
  { key: "connect", label: "Connect", icon: "link",        color: "var(--info)",   blurb: "Link the tools" },
  { key: "map",     label: "Map",     icon: "branch",      color: "var(--violet)", blurb: "Discover the surface" },
  { key: "measure", label: "Measure", icon: "target",      color: "var(--warn)",   blurb: "Define success" },
  { key: "live",    label: "Live",    icon: "checkCircle", color: "var(--ok)",     blurb: "Graph active" },
];

// product onboarding wizard steps, each tied to a phase
const OB_STEPS = [
  { key: "product",  label: "Product",          icon: "pkg",     phase: "connect" },
  { key: "team",     label: "Team",             icon: "users",   phase: "connect" },
  { key: "connect",  label: "Connect tools",    icon: "link",    phase: "connect" },
  { key: "surface",  label: "Product surface",  icon: "route",   phase: "map" },
  { key: "discover", label: "Feature discovery",icon: "sparkle", phase: "map" },
  { key: "measure",  label: "Measurement",      icon: "target",  phase: "measure" },
];

// people pool (initials drive avatar hue in <Owner/>)
const PEOPLE = {
  BI: { initials: "BI", name: "Ben Irving",      role: "R&D Product Lead" },
  DC: { initials: "DC", name: "Dana Cruz",       role: "Engineering Lead" },
  PN: { initials: "PN", name: "Priya Natarajan", role: "Product Designer" },
  MW: { initials: "MW", name: "Marcus Webb",     role: "Data Scientist" },
  SA: { initials: "SA", name: "Sofia Alvarez",   role: "ML Engineer" },
  OH: { initials: "OH", name: "Omar Haddad",     role: "Platform Lead" },
  RK: { initials: "RK", name: "Ravi Kapoor",     role: "Backend Engineer" },
  TM: { initials: "TM", name: "Toni Mwangi",     role: "Sports Scientist" },
  JL: { initials: "JL", name: "Jules Lambert",   role: "Computer Vision Eng" },
  LO: { initials: "LO", name: "Lena Ortiz",      role: "Program Manager" },
  HK: { initials: "HK", name: "Hana Kim",        role: "Biomechanics Researcher" },
};
const team = (...keys) => keys.map(k => PEOPLE[k]);

const PRODUCTS = [
  /* ---- NBA R&D ---- */
  {
    id: "player-tracking", workspaceId: "nba-rd", name: "Player Tracking Platform", kind: "App", icon: "target", hue: 27,
    tagline: "Multi-camera optical tracking turning court feeds into player & ball data.",
    step: 6, phase: "live", maturity: 4,
    lead: PEOPLE.OH, team: team("OH", "SA", "JL", "MW", "RK"),
    integrations: 9, intTotal: 10, changed: "synced 4m ago",
    note: "4 tracked features · avg health 80",
  },
  {
    id: "draft-analytics", workspaceId: "nba-rd", name: "Draft & Scouting Analytics", kind: "App", icon: "analytics", hue: 248,
    tagline: "Models and pipelines that rank prospects and centralize scouting.",
    step: 6, phase: "live", maturity: 3,
    lead: PEOPLE.MW, team: team("MW", "HK", "PN"),
    integrations: 7, intTotal: 10, changed: "synced 6h ago",
    note: "3 tracked features · avg health 68",
  },
  {
    id: "officiating-review", workspaceId: "nba-rd", name: "Officiating Review System", kind: "App", icon: "eye", hue: 200,
    tagline: "Last-two-minute review, replay tagging, and officiating analytics.",
    step: 5, phase: "measure",
    lead: PEOPLE.LO, team: team("LO", "RK", "PN"),
    integrations: 5, intTotal: 10, changed: "updated 1d ago",
    note: "9 features discovered · mapping success metrics",
  },
  {
    id: "load-management", workspaceId: "nba-rd", name: "Injury Prevention", kind: "Initiative", icon: "shield", hue: 152,
    tagline: "Cross-team initiative on load management and injury-risk modeling.",
    step: 3, phase: "map",
    lead: PEOPLE.TM, team: team("TM", "HK", "MW"),
    integrations: 4, intTotal: 8, changed: "updated 3d ago",
    note: "6 candidate features awaiting review",
  },
  {
    id: "shot-quality", workspaceId: "nba-rd", name: "Shot Quality Model", kind: "Initiative", icon: "spark", hue: 295,
    tagline: "New expected-points model scoring every shot from tracking data.",
    step: 1, phase: "connect",
    lead: PEOPLE.SA, team: team("SA", "MW"),
    integrations: 2, intTotal: 8, changed: "started just now",
    note: "Connecting tools",
  },

  /* ---- Basketball Operations ---- */
  {
    id: "scheduling", workspaceId: "bball-ops", name: "League Scheduling Engine", kind: "App", icon: "calendar", hue: 52,
    tagline: "Constraint solver that builds the full regular-season schedule.",
    step: 6, phase: "live", maturity: 3,
    lead: PEOPLE.DC, team: team("DC", "RK"),
    integrations: 6, intTotal: 10, changed: "synced 2h ago",
    note: "2 tracked features · avg health 80",
  },
  {
    id: "roster-compliance", workspaceId: "bball-ops", name: "Roster Compliance", kind: "Initiative", icon: "checkCircle", hue: 16,
    tagline: "Initiative to automate salary-cap and roster-rule validation.",
    step: 3, phase: "map",
    lead: PEOPLE.LO, team: team("LO", "PN"),
    integrations: 3, intTotal: 8, changed: "updated 5d ago",
    note: "4 candidate features awaiting review",
  },
];

// helpers
function phaseIndexOf(p) {
  if (p.step >= OB_STEPS.length) return PHASES.length - 1; // live
  const ph = OB_STEPS[p.step].phase;
  return PHASES.findIndex(x => x.key === ph);
}
function productById(id) { return PRODUCTS.find(p => p.id === id) || PRODUCTS[0]; }
function featuresForProduct(id) { return FEATURES.filter(f => f.productId === id); }
function workspaceById(id) { return WORKSPACES.find(w => w.id === id) || WORKSPACES[0]; }
function productsForWorkspace(id) { return PRODUCTS.filter(p => p.workspaceId === id); }
function firstLiveProduct(wsId) { const ps = productsForWorkspace(wsId); return (ps.find(p => p.phase === "live") || ps[0] || PRODUCTS[0]); }

/* ===== FIRST-PARTY EVENT INGESTION ===== */
// auto-captured on every event by the ProductOS web SDK
const AUTO_PROPS = [
  "event_name", "timestamp", "product_id", "workspace_id", "environment",
  "anonymous_id", "distinct_id", "session_id", "url", "pathname", "referrer",
  "user_agent", "browser", "os", "device_type", "screen_size", "sdk_version",
];

// SDK install snippet shown in Events + Settings
const SDK_SNIPPET = `import { ProductOS } from "@productos/web";

ProductOS.init({
  apiKey: "pos_public_7Qx…f29",
  productId: "player-tracking",
  environment: "production"
});

ProductOS.page();

ProductOS.track("load_metric_exported", {
  player_id: "p_2041",
  report_id: "r_88c1",
  format: "csv"
});`;

const SDK_METHODS = ["init()", "track()", "page()", "identify()", "reset()"];

// API keys (Settings → API keys)
const API_KEYS = [
  { id: "k1", name: "Production web", env: "production", publicKey: "pos_public_7Qx9f29", secret: "pos_secret_••••••••••••a1c4", created: "Mar 2026", lastUsed: "4m ago", events24h: "1.2M" },
  { id: "k2", name: "Staging web", env: "staging", publicKey: "pos_public_3Ka7b18", secret: "pos_secret_••••••••••••9d70", created: "Mar 2026", lastUsed: "2h ago", events24h: "44K" },
  { id: "k3", name: "Edge ingest (server)", env: "production", publicKey: "pos_public_Lp2m44", secret: "pos_secret_••••••••••••5fe2", created: "Apr 2026", lastUsed: "12s ago", events24h: "860K" },
];

// event definitions (tracking plan) — scoped to a product, mapped to a feature
// status: mapped | unmapped | unknown ; cov = % of events carrying all required props
const EVENT_DEFS = [
  { name: "frame_ingested", productId: "player-tracking", featureId: "optical-pipeline", status: "mapped", vol: "1.24M", trend: "flat",
    desc: "A single multi-camera frame was ingested and resolved to positions.",
    props: [{ n: "arena_id", t: "string", req: true, cov: 100 }, { n: "frame_index", t: "number", req: true, cov: 100 }, { n: "cameras", t: "number", req: false, cov: 99 }] },
  { name: "calibration_completed", productId: "player-tracking", featureId: "optical-pipeline", status: "mapped", vol: "2.1K", trend: "flat",
    desc: "Court calibration finished for an arena.",
    props: [{ n: "arena_id", t: "string", req: true, cov: 100 }, { n: "duration_ms", t: "number", req: false, cov: 96 }] },
  { name: "load_metric_viewed", productId: "player-tracking", featureId: "load-metrics", status: "mapped", vol: "38K", trend: "up",
    desc: "A player load metric was opened by staff.",
    props: [{ n: "player_id", t: "string", req: true, cov: 100 }, { n: "team_id", t: "string", req: true, cov: 100 }] },
  { name: "load_metric_exported", productId: "player-tracking", featureId: "load-metrics", status: "mapped", vol: "410", trend: "down",
    desc: "Staff exported a load report.", warn: ["Required property report_id missing on 12% of events"],
    props: [{ n: "player_id", t: "string", req: true, cov: 100 }, { n: "report_id", t: "string", req: true, cov: 88 }, { n: "format", t: "string", req: false, cov: 74 }] },
  { name: "live_stream_started", productId: "player-tracking", featureId: "court-vision", status: "mapped", vol: "9.7K", trend: "flat",
    desc: "A live court-vision stream session began.",
    props: [{ n: "arena_id", t: "string", req: true, cov: 100 }, { n: "surface", t: "string", req: true, cov: 100 }] },
  { name: "frame_dropped", productId: "player-tracking", featureId: "court-vision", status: "mapped", vol: "61K", trend: "up",
    desc: "A frame was dropped from the live pipeline.", warn: ["Recommended property reason missing on 41% of events"],
    props: [{ n: "arena_id", t: "string", req: true, cov: 100 }, { n: "reason", t: "string", req: false, cov: 59 }] },
  { name: "latency_breach", productId: "player-tracking", featureId: "court-vision", status: "mapped", vol: "3.3K", trend: "up",
    desc: "End-to-end latency exceeded the broadcast budget.",
    props: [{ n: "arena_id", t: "string", req: true, cov: 100 }, { n: "latency_ms", t: "number", req: true, cov: 100 }] },
  { name: "api_request", productId: "player-tracking", featureId: "tracking-api", status: "mapped", vol: "880K", trend: "flat",
    desc: "Authenticated request to the tracking data API.",
    props: [{ n: "route", t: "string", req: true, cov: 100 }, { n: "partner_id", t: "string", req: false, cov: 82 }] },
  // unmapped — strong discovery candidates
  { name: "bench_tablet_opened", productId: "player-tracking", featureId: null, status: "unmapped", vol: "4.1K", trend: "up",
    desc: "Seen on bench-tablet routes but not yet mapped to a feature.",
    props: [{ n: "device_id", t: "string", req: false, cov: 100 }] },
  { name: "heatmap_exported", productId: "player-tracking", featureId: null, status: "unmapped", vol: "620", trend: "flat",
    desc: "Fired from an analytics surface with no owning feature.",
    props: [{ n: "player_id", t: "string", req: false, cov: 100 }] },
  // unknown — not in the tracking plan
  { name: "legacy_ping", productId: "player-tracking", featureId: null, status: "unknown", vol: "12.4K", trend: "down",
    desc: "Not declared in the tracking plan. Likely deprecated client.", props: [] },
];

// live event stream (raw ingested events)
const EVENT_FEED = [
  { name: "frame_ingested",       featureId: "optical-pipeline", time: "now",    env: "prod", anon: "a_9f3c1", user: null,        session: "s_77a", path: "/tracking/ingest", props: { arena_id: "ARN-14", frame_index: 90421 } },
  { name: "latency_breach",       featureId: "court-vision",     time: "3s",     env: "prod", anon: "a_2b88e", user: null,        session: "s_91c", path: "/tracking/live",   props: { arena_id: "ARN-03", latency_ms: 932 }, flag: "warn" },
  { name: "load_metric_viewed",   featureId: "load-metrics",     time: "11s",    env: "prod", anon: "a_55d20", user: "u_tm_204", session: "s_18b", path: "/metrics/load",    props: { player_id: "p_2041", team_id: "t_09" } },
  { name: "bench_tablet_opened",  featureId: null,               time: "26s",    env: "prod", anon: "a_77f10", user: null,        session: "s_44d", path: "/bench/tablet",    props: { device_id: "d_113" }, flag: "unmapped" },
  { name: "frame_dropped",        featureId: "court-vision",     time: "38s",    env: "prod", anon: "a_2b88e", user: null,        session: "s_91c", path: "/tracking/stream", props: { arena_id: "ARN-03" }, flag: "warn" },
  { name: "load_metric_exported", featureId: "load-metrics",     time: "1m",     env: "prod", anon: "a_55d20", user: "u_tm_204", session: "s_18b", path: "/metrics/load",    props: { player_id: "p_2041", format: "csv" }, flag: "warn" },
  { name: "api_request",          featureId: "tracking-api",     time: "1m",     env: "prod", anon: "a_partner", user: null,       session: "s_api", path: "/api/v2/tracking", props: { route: "/games/118", partner_id: "pt_7" } },
  { name: "legacy_ping",          featureId: null,               time: "2m",     env: "prod", anon: "a_0c9aa", user: null,        session: "s_31e", path: "/",                props: {}, flag: "unknown" },
  { name: "live_stream_started",  featureId: "court-vision",     time: "2m",     env: "prod", anon: "a_31bb2", user: "u_jl_07",  session: "s_05a", path: "/tracking/live",   props: { arena_id: "ARN-21", surface: "broadcast" } },
  { name: "calibration_completed",featureId: "optical-pipeline", time: "4m",     env: "prod", anon: "a_9f3c1", user: null,        session: "s_77a", path: "/tracking/calibrate", props: { arena_id: "ARN-14", duration_ms: 5120 } },
];

/* ===== STANDARDS — best practices humans + agents follow ===== */
// sev: required | recommended. failIds = features currently violating the rule.
const STANDARD_GROUPS = [
  { id: "analytics", name: "Analytics", icon: "analytics", blurb: "Every feature must be measurable and instrumented to plan.",
    rules: [
      { text: "Every feature has at least one view event", sev: "required", failIds: [] },
      { text: "Every feature has at least one success / completion event", sev: "required", failIds: ["load-metrics", "scout-hub"] },
      { text: "Events use past-tense, action-completed naming", sev: "recommended", failIds: [] },
      { text: "Required properties present on ≥ 98% of events", sev: "required", failIds: ["load-metrics", "court-vision"] },
      { text: "New stories include an analytics acceptance criterion", sev: "recommended", failIds: [] },
    ] },
  { id: "ownership", name: "Ownership", icon: "owner", blurb: "Every live feature is accountable to a person and a team.",
    rules: [
      { text: "Every live feature has an owner", sev: "required", failIds: ["scout-hub"] },
      { text: "Every live feature has an owning team", sev: "required", failIds: ["scout-hub"] },
      { text: "At-risk features have an assigned reviewer", sev: "required", failIds: ["court-vision"] },
    ] },
  { id: "docs", name: "Documentation", icon: "doc", blurb: "Every feature carries enough context to act on.",
    rules: [
      { text: "Every live feature has a written summary", sev: "required", failIds: [] },
      { text: "Every feature links a PRD or spec", sev: "recommended", failIds: ["scout-hub", "rest-balancer"] },
      { text: "Major changes refresh the feature context pack", sev: "recommended", failIds: [] },
    ] },
  { id: "release", name: "Release readiness", icon: "pkg", blurb: "New features ship with metrics, rollback, and ownership.",
    rules: [
      { text: "New features define success metrics", sev: "required", failIds: ["rest-balancer"] },
      { text: "New features define rollback criteria", sev: "required", failIds: [] },
      { text: "New features have analytics events defined", sev: "required", failIds: [] },
      { text: "New features have an owner before launch", sev: "required", failIds: [] },
    ] },
  { id: "agent", name: "Agent standards", icon: "sparkle", blurb: "Rules an AI coding agent must follow before it touches a feature.",
    rules: [
      { text: "Read the feature context pack before generating a plan", sev: "required", failIds: [] },
      { text: "Preserve existing analytics events unless explicitly instructed", sev: "required", failIds: [] },
      { text: "Propose tracking updates when changing a feature", sev: "recommended", failIds: [] },
      { text: "Include acceptance criteria + analytics validation in generated stories", sev: "required", failIds: [] },
      { text: "Cite the product-graph signals used in any output", sev: "required", failIds: [] },
      { text: "Never invent missing product context — flag the gap instead", sev: "required", failIds: [] },
    ] },
];

/* ===== DRAFT APPROVAL QUEUE ===== */
// status: review | draft | approved | rejected
const DRAFT_QUEUE = [
  { id: "d1", type: "Jira story", productId: "player-tracking", featureId: "load-metrics", status: "review",
    title: "Add load_report_downloaded event to Player Load Metrics", by: "Assistant", created: "12m ago",
    summary: "Instrument the export action so we can prove sports-science staff act on load metrics.",
    body: ["As a sports scientist, I want an event when I export a load report so usage and impact are measurable.",
      "AC: load_report_downloaded fires on export with player_id, report_id, format.",
      "AC: ProductOS analytics score for Player Load Metrics improves out of Needs Data.",
      "AC: existing load_metric_viewed continues to fire unchanged."] },
  { id: "d2", type: "Analytics plan", productId: "player-tracking", featureId: "court-vision", status: "review",
    title: "Latency instrumentation plan for Real-Time Court Vision", by: "Assistant", created: "1h ago",
    summary: "Close the reliability gap by tightening latency telemetry after the edge-infer-v2 incident.",
    body: ["Require latency_ms + arena_id on every latency_breach (already 100%).",
      "Add reason to frame_dropped — currently missing on 41% of events.",
      "New event: edge_infer_version to attribute breaches to a rollout."] },
  { id: "d3", type: "Context pack", productId: "player-tracking", featureId: "optical-pipeline", status: "approved",
    title: "Context pack — Optical Tracking Pipeline", by: "Ben Irving", created: "Yesterday",
    summary: "Exported for a coding agent ahead of the edge-infer latency work.",
    body: ["Routes, events, required properties, owning team, known risks, and agent standards bundled for handoff."] },
  { id: "d4", type: "Bug report", productId: "player-tracking", featureId: "court-vision", status: "draft",
    title: "latency_breach spikes concentrated in 3 legacy-capture arenas", by: "Assistant", created: "2h ago",
    summary: "Cluster of breaches correlates with older capture hardware since the edge-infer-v2 rollout.",
    body: ["Impact: live broadcast + bench tablet latency over the 800ms budget.",
      "Suspected cause: edge-infer-v2 on arenas ARN-03, ARN-08, ARN-19.",
      "Proposed: roll edge-infer-v2 back to 20% while triaging."] },
  { id: "d5", type: "PRD section", productId: "player-tracking", featureId: "load-metrics", status: "rejected",
    title: "Success metrics — Player Load Metrics v3", by: "Assistant", created: "3d ago",
    summary: "Draft success metrics; rejected pending wearable ground-truth validation.",
    body: ["Superseded — accuracy must be validated against wearable ground truth first."] },
];

const DRAFT_STATUS = {
  review:   { label: "Awaiting review", color: "var(--warn)" },
  draft:    { label: "Draft",           color: "var(--muted-status)" },
  approved: { label: "Approved",        color: "var(--ok)" },
  rejected: { label: "Rejected",        color: "var(--risk)" },
};

const DRAFT_TYPE_ICON = { "Jira story": "jira", "Analytics plan": "analytics", "Context pack": "zap", "Bug report": "alert", "PRD section": "layers" };

// helpers
function eventDefsForProduct(id) { return EVENT_DEFS.filter(e => e.productId === id); }
function draftsForProduct(id) { return DRAFT_QUEUE.filter(d => d.productId === id); }

export const S = { STATUS, DIMS, FEATURES, SIGNAL_META, DISCOVERY, ATTENTION, DRAFTS, CHANGES, ASSISTANT_MODES, ASSISTANT_SUGGESTIONS, WORKSHOPS, STORY_STAGES, INTEGRATIONS, MATURITY, WORKSPACES, PRODUCTS, PHASES, OB_STEPS, PEOPLE, phaseIndexOf, productById, featuresForProduct, workspaceById, productsForWorkspace, firstLiveProduct,
  AUTO_PROPS, SDK_SNIPPET, SDK_METHODS, API_KEYS, EVENT_DEFS, EVENT_FEED, STANDARD_GROUPS, DRAFT_QUEUE, DRAFT_STATUS, DRAFT_TYPE_ICON, eventDefsForProduct, draftsForProduct };

export default S;
