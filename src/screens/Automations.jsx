import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, SignalChip, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";

function Automations({ nav }) {
  const autos = [
    { name: "Daily standup digest", desc: "What changed yesterday across PRs, tickets, flags & analytics", when: "Weekdays · 8:30 AM", on: true, ch: "#performance-lab" },
    { name: "Weekly feature health report", desc: "Which features improved, declined, or lack data", when: "Mondays · 9:00 AM", on: true, ch: "Library + Slack" },
    { name: "Jira hygiene audit", desc: "Stories missing required fields, acceptance, or analytics plans", when: "Wednesdays · 10:00 AM", on: true, ch: "Assignees" },
    { name: "Analytics coverage audit", desc: "Features with routes but no analytics events", when: "Fridays · 4:00 PM", on: true, ch: "Library" },
    { name: "Feature flag cleanup", desc: "Flags fully rolled out but still in code", when: "Monthly · 1st", on: false, ch: "Performance Lab" },
    { name: "Release readiness check", desc: "Flags off, PRs unmerged, docs & events missing", when: "On release branch cut", on: false, ch: "Release captain" },
  ];
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: 18 }}>
      <header className="fade-up" style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "var(--h1)", fontWeight: 700, letterSpacing: "-0.025em" }}>Automations</h1>
          <p style={{ margin: "6px 0 0", color: "var(--text-3)", fontSize: 14 }}>Reusable product rituals that run on a schedule — like a product ops teammate that never sleeps.</p>
        </div>
        <Btn variant="primary" icon="plus">New automation</Btn>
      </header>
      <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
        {autos.map((a, i) => (
          <Card key={i} className="fade-up" pad={false} style={{ animationDelay: `${i * 0.03}s`, padding: "15px 18px", display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ width: 40, height: 40, borderRadius: 10, background: a.on ? "var(--accent-soft)" : "var(--surface-hi)", color: a.on ? "var(--accent)" : "var(--text-4)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name="automations" size={20} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14.5, fontWeight: 650 }}>{a.name}</div>
              <div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 2 }}>{a.desc}</div>
              <div style={{ display: "flex", gap: 14, marginTop: 7, fontSize: 11.5, color: "var(--text-4)" }}>
                <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Icon name="clock" size={12} />{a.when}</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Icon name="send" size={12} />{a.ch}</span>
              </div>
            </div>
            <Toggle on={a.on} />
          </Card>
        ))}
      </div>
      <div style={{ height: 8 }} />
    </div>
  );
}
export { Automations };
