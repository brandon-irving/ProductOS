# ProductOS

The AI product-operations workspace for product teams — built from the Claude Design
handoff bundle as a real, modern web app.

ProductOS connects a team's engineering, design, and analytics tools into one
**product graph**, then layers feature-health scoring, first-party event ingestion,
an AI assistant, guided authoring workshops, standards/audits, and scheduled rituals
on top. The demo data models **NBA R&D** — player tracking, draft & scouting analytics,
and league scheduling — across two workspaces.

## Stack

- **React 18** + **Vite 6** — ES modules and a real bundler instead of the prototype's
  CDN `<script>` tags and in-browser Babel.
- **No CSS framework** — the design-token system (OKLCH color, light/dark, density,
  accent, sidebar layout) lives in `src/index.css` and is driven by `data-*` attributes
  on `<html>`, exactly as designed.
- **Zero runtime dependencies** beyond React. State is local React state; this is a
  faithful, fully-interactive front-end (no backend).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Project layout

```
index.html            # entry; loads /src/main.jsx, sets the initial theme attrs
src/
  index.css           # design tokens, themes, density, utilities, keyframes
  main.jsx            # React root
  App.jsx             # app shell: sidebar, workspace + product switchers, router
  data.js             # the mock product graph (features, events, standards, drafts…)
  icons.jsx           # original stroke icon set
  primitives.jsx      # shared UI: Card, Btn, StatusPill, HealthViz, PhaseTrack, …
  tweaks.jsx          # live appearance controls (theme / accent / density / layout)
  tweaks-panel.jsx    # floating tweaks panel shell + form controls
  screens/            # one module per screen
    Home, Products, Assistant, Features, Events, Standards, Drafts,
    Workshop, Reports, Library, Automations, Settings,
    Onboarding, WorkspaceOnboarding, ContextPack
```

## What's implemented

- **Home cockpit** — avg-health ring, portfolio distribution, needs-attention feed,
  daily product brief, drafts queue, scheduled automations.
- **Products hub** + workspace/product switchers — apps & initiatives across a
  Connect → Map → Measure → Live lifecycle.
- **Features** — list / grid / map views, status filters, discovery banner, and the
  rich Feature Card (7-dimension health, assistant read, connected signals, context pack).
- **Events** — first-party tracking plan (mapped / unmapped / unknown), property
  coverage, validation warnings, live stream, and an Install-SDK modal.
- **Assistant** — modal conversational interface with thread history and grounded,
  feature-linked answers.
- **Workshops** — typed 3-step wizards (Ideate → Build → Confirm) with per-type CTAs.
- **Standards** — analytics / ownership / docs / release + agent standards, with a
  Run-audit mode that flags failing features.
- **Reports / Library / Automations / Drafts** — generate flow, master-detail library
  with visibility controls, scheduled rituals, and a draft-approval queue.
- **Onboarding** (per product) and **Workspace onboarding** (new tenant).
- **Settings** — workspaces, team, integrations, API keys & SDK, workshop rules, members.
- **Live tweaks** — light/dark, accent color, density, sidebar rail/expanded, and four
  feature-health visualizations.

## Notes

This is an MVP-scoped front-end with mock data — there is no real ingestion or backend,
matching the design's intent. The visual system, layouts, and interactions are ported
faithfully from the handoff bundle.
