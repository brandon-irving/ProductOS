import React from "react";
import { useState, useEffect, useRef, StatusPill, Card, SectionTitle, Btn, Owner, SignalChip, HealthViz, HealthRing, Trend, Kbd, useHealthMode, healthColor, overallHealth, ProductAvatar, KindBadge, TeamStack, PhaseTrack, PhasePill, Toggle } from "../primitives.jsx";
import { Icon } from "../icons.jsx";
import { S } from "../data.js";
/* ===== ASSISTANT — conversational interface over the product graph ===== */

const AUDIT_ANSWER = {
  role: "ai", mode: "Audit",
  text: "Three features have routes and active usage but incomplete analytics coverage. Here's what's missing for each:",
  refs: [
    { id: "load-metrics", note: "Load metrics are viewed, but no event confirms staff export or act on them", missing: ["load_report_downloaded"] },
    { id: "scout-hub", note: "Reports are filed &amp; searched, but nothing measures report quality", missing: ["report_quality_rated"] },
    { id: "prospect-model", note: "Rankings are viewed &amp; overridden, but scout agreement isn't captured", missing: ["scout_agreement"] },
  ],
  foot: "Player Load Metrics is the highest priority — strong usage, but it can't prove staff act on the numbers.",
  actions: ["Draft analytics plan", "Create Jira stories", "Schedule a coverage audit"],
};

const SEED_CHATS = [
  { id: "c-analytics", title: "Missing analytics audit", time: "2h ago",
    thread: [{ role: "user", text: "Which features are missing analytics?" }, AUDIT_ANSWER] },
  { id: "c-risk", title: "What's at risk for next release", time: "Yesterday",
    thread: [{ role: "user", text: "What's at risk for the next release?" }, { role: "ai", mode: "Analyze", ...cannedAnswer("risk") }] },
  { id: "c-flags", title: "Stale flag cleanup", time: "Mon",
    thread: [{ role: "user", text: "Which flags are stale?" }, { role: "ai", mode: "Audit", ...cannedAnswer("flag stale") }] },
  { id: "c-tracking", title: "Tracking Pipeline this week", time: "Mon",
    thread: [{ role: "user", text: "What changed in the Tracking Pipeline this week?" }, { role: "ai", mode: "Research", ...cannedAnswer("tracking week") }] },
];

function trimTitle(t) { return t.length > 38 ? t.slice(0, 38).trim() + "…" : t; }

function Assistant({ nav }) {
  const [chats, setChats] = useState(SEED_CHATS);
  const [activeId, setActiveId] = useState(SEED_CHATS[0].id);
  const [mode, setMode] = useState("Ask");
  const [input, setInput] = useState("");
  const endRef = useRef(null);
  const active = chats.find(c => c.id === activeId) || chats[0];
  const thread = active ? active.thread : [];

  useEffect(() => { if (endRef.current) endRef.current.scrollTop = endRef.current.scrollHeight; }, [thread, activeId]);

  const newChat = () => {
    const id = "c" + Date.now();
    setChats(cs => [{ id, title: "New chat", time: "now", thread: [] }, ...cs]);
    setActiveId(id);
    setInput("");
  };

  const ask = (text) => {
    if (!text.trim()) return;
    setChats(cs => cs.map(c => c.id === activeId
      ? { ...c, title: c.thread.length ? c.title : trimTitle(text), time: "now",
          thread: [...c.thread, { role: "user", text }, { role: "ai", mode, ...cannedAnswer(text) }] }
      : c));
    setInput("");
  };

  return (
    <div style={{ display: "flex", height: "100%" }}>
      {/* history panel */}
      <aside style={{ width: 256, flexShrink: 0, borderRight: "1px solid var(--line)", background: "var(--bg-2)", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "16px 14px 12px" }}>
          <button onClick={newChat} className="hov ring" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 12px", borderRadius: "var(--r-md)", background: "var(--accent)", color: "var(--accent-fg)", fontSize: 13.5, fontWeight: 600 }}>
            <Icon name="plus" size={16} sw={2} /> New chat
          </button>
        </div>
        <div style={{ padding: "0 14px 6px", fontSize: 10.5, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-4)" }}>Recent chats</div>
        <div style={{ flex: 1, overflowY: "auto", padding: "0 8px 12px", display: "flex", flexDirection: "column", gap: 2 }}>
          {chats.map(c => {
            const act = c.id === activeId;
            return (
              <button key={c.id} onClick={() => { setActiveId(c.id); setInput(""); }} className="hov" style={{ display: "flex", alignItems: "flex-start", gap: 9, padding: "9px 10px", borderRadius: "var(--r-md)", textAlign: "left",
                background: act ? "var(--surface)" : "transparent", border: act ? "1px solid var(--line)" : "1px solid transparent" }}
                onMouseEnter={e => { if (!act) e.currentTarget.style.background = "var(--surface-2)"; }} onMouseLeave={e => { if (!act) e.currentTarget.style.background = "transparent"; }}>
                <Icon name="assistant" size={15} style={{ color: act ? "var(--accent)" : "var(--text-4)", marginTop: 2, flexShrink: 0 }} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: act ? 650 : 550, color: act ? "var(--text)" : "var(--text-2)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.title}</div>
                  <div className="mono" style={{ fontSize: 10.5, color: "var(--text-4)", marginTop: 1 }}>{c.time}</div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* chat column */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* header */}
        <div style={{ padding: "16px var(--gap) 14px", borderBottom: "1px solid var(--line)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, maxWidth: 880, margin: "0 auto", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11, minWidth: 0 }}>
              <span style={{ color: "var(--accent)", flexShrink: 0 }}><Icon name="sparkle" size={20} /></span>
              <div style={{ minWidth: 0 }}>
                <h1 style={{ margin: 0, fontSize: 16, fontWeight: 650, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{thread.length ? active.title : "New chat"}</h1>
                <div style={{ fontSize: 12, color: "var(--text-3)", whiteSpace: "nowrap" }}>9 features · 6 tools · NBA R&amp;D graph</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 4, padding: 4, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 999, flexShrink: 0 }}>
              {S.ASSISTANT_MODES.map(m => (
                <button key={m} onClick={() => setMode(m)} className="hov" style={{ padding: "5px 11px", borderRadius: 999, fontSize: 12, fontWeight: 600,
                  color: mode === m ? "var(--accent-fg)" : "var(--text-3)", background: mode === m ? "var(--accent)" : "transparent" }}>{m}</button>
              ))}
            </div>
          </div>
        </div>

        {/* thread or empty state */}
        {thread.length === 0 ? (
          <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "var(--gap)", textAlign: "center" }}>
            <div className="fade-up" style={{ maxWidth: 560 }}>
              <span style={{ width: 52, height: 52, borderRadius: 14, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", margin: "0 auto 18px" }}><Icon name="sparkle" size={26} /></span>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", whiteSpace: "normal" }}>Ask across your product graph</h2>
              <p style={{ margin: "10px 0 22px", color: "var(--text-3)", fontSize: 14.5, lineHeight: 1.5 }}>Research, analyze, and create work across features, code, flags, events, docs &amp; designs — all connected.</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
                {S.ASSISTANT_SUGGESTIONS.map((s, i) => (
                  <button key={i} onClick={() => ask(s)} className="hov" style={{ padding: "8px 14px", borderRadius: 999, fontSize: 13, color: "var(--text-2)", background: "var(--surface)", border: "1px solid var(--line)" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent-line)"; e.currentTarget.style.color = "var(--text)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--line)"; e.currentTarget.style.color = "var(--text-2)"; }}>{s}</button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div ref={endRef} style={{ flex: 1, overflowY: "auto", padding: "var(--gap)" }}>
            <div style={{ maxWidth: 880, margin: "0 auto", display: "flex", flexDirection: "column", gap: 22 }}>
              {thread.map((m, i) => m.role === "user" ? <UserMsg key={i} text={m.text} /> : <AiMsg key={i} m={m} nav={nav} />)}
              <div style={{ height: 4 }} />
            </div>
          </div>
        )}

        {/* composer */}
        <div style={{ padding: "0 var(--gap) var(--gap)" }}>
          <div style={{ maxWidth: 880, margin: "0 auto", display: "flex", alignItems: "flex-end", gap: 10, padding: "10px 10px 10px 16px", background: "var(--surface)", border: "1px solid var(--line-2)", borderRadius: "var(--r-lg)", boxShadow: "var(--shadow-sm)" }}>
            <span className="mono" style={{ fontSize: 11, color: "var(--accent)", padding: "5px 0", fontWeight: 600 }}>{mode}</span>
            <textarea value={input} onChange={e => setInput(e.target.value)} rows={1} placeholder="Ask across your product graph…"
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(input); } }}
              style={{ flex: 1, border: "none", background: "none", outline: "none", color: "var(--text)", fontSize: 14.5, resize: "none", lineHeight: 1.5, padding: "4px 0", fontFamily: "var(--font-ui)" }} />
            <button onClick={() => ask(input)} className="hov" style={{ width: 36, height: 36, borderRadius: 9, background: input.trim() ? "var(--accent)" : "var(--surface-hi)", color: input.trim() ? "var(--accent-fg)" : "var(--text-4)", display: "grid", placeItems: "center", flexShrink: 0 }}>
              <Icon name="send" size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function UserMsg({ text }) {
  return (
    <div className="fade-up" style={{ alignSelf: "flex-end", maxWidth: "76%" }}>
      <div style={{ padding: "11px 15px", borderRadius: "14px 14px 4px 14px", background: "var(--accent-soft)", border: "1px solid var(--accent-line)", fontSize: 14.5, color: "var(--text)" }}>{text}</div>
    </div>
  );
}

function AiMsg({ m, nav }) {
  return (
    <div className="fade-up" style={{ display: "flex", gap: 12, maxWidth: "92%" }}>
      <span style={{ width: 30, height: 30, borderRadius: 8, background: "var(--accent-soft)", color: "var(--accent)", display: "grid", placeItems: "center", flexShrink: 0, marginTop: 2 }}><Icon name="sparkle" size={16} /></span>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 13 }}>
        {m.mode && <span className="mono" style={{ fontSize: 10, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-4)" }}>{m.mode} mode</span>}
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: "var(--text)" }} dangerouslySetInnerHTML={{ __html: m.text }} />
        {m.refs && (
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {m.refs.map((r, i) => {
              const f = S.FEATURES.find(x => x.id === r.id);
              return (
                <div key={i} className="hov" onClick={() => nav("feature", r.id)} style={{ padding: "13px 15px", borderRadius: "var(--r-md)", background: "var(--surface)", border: "1px solid var(--line)", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--line-2)"} onMouseLeave={e => e.currentTarget.style.borderColor = "var(--line)"}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: r.missing ? 9 : 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 9, minWidth: 0 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 650, whiteSpace: "nowrap" }}>{f.name}</span>
                      <StatusPill status={f.status} size="sm" />
                    </div>
                    <Icon name="arrowUpRight" size={15} style={{ color: "var(--text-4)" }} />
                  </div>
                  {r.note && <div style={{ fontSize: 12.5, color: "var(--text-3)", marginBottom: r.missing ? 9 : 0 }} dangerouslySetInnerHTML={{ __html: r.note }} />}
                  {r.missing && (
                    <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                      {r.missing.map((ev, j) => (
                        <span key={j} className="mono" style={{ fontSize: 11.5, padding: "3px 8px", borderRadius: 6, background: "color-mix(in oklch, var(--risk) 12%, transparent)", color: "var(--risk)", border: "1px solid color-mix(in oklch, var(--risk) 26%, transparent)" }}>+ {ev}</span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
        {m.foot && <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--text-2)" }} dangerouslySetInnerHTML={{ __html: m.foot }} />}
        {m.actions && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 2 }}>
            {m.actions.map((a, i) => <Btn key={i} size="sm" variant={i === 0 ? "primary" : "ghost"} icon={i === 0 ? "sparkle" : null} onClick={() => nav("workshop")}>{a}</Btn>)}
          </div>
        )}
      </div>
    </div>
  );
}

function cannedAnswer(q) {
  const lower = q.toLowerCase();
  if (lower.includes("flag") && lower.includes("stale")) return {
    text: "One flag looks stale — fully rolled out but still gating code with no recent change:",
    refs: [{ id: "tracking-api", note: "Flag <span class='mono'>api-rate-limit-v2</span> at 100% for 16 days", missing: null }],
    foot: "I can open a cleanup task to remove the flag from <span class='mono'>tracking-api</span>.",
    actions: ["Draft cleanup ticket", "View all flags"],
  };
  if (lower.includes("risk") || lower.includes("release")) return {
    text: "One feature is at risk heading into the next release:",
    refs: [{ id: "court-vision", note: "<span class='mono'>latency_breach</span> up 14% since the edge-infer-v2 rollout", missing: null }],
    foot: "Reliability is the blocker. I'd hold the release or roll edge-infer-v2 back to 20% while it's triaged.",
    actions: ["Open release readiness", "Draft incident note"],
  };
  if (lower.includes("load") || lower.includes("validate")) return {
    text: "Here's a draft story to make Player Load Metrics measurable:",
    refs: [{ id: "load-metrics", note: "Add export instrumentation and validate accuracy against wearable ground truth", missing: ["load_report_downloaded"] }],
    foot: "I've pre-filled the problem, acceptance criteria, and analytics plan in the Story Workshop.",
    actions: ["Open in Story Workshop"],
  };
  if (lower.includes("tracking") || lower.includes("pipeline") || lower.includes("week")) return {
    text: "Tracking Pipeline this week: 3 PRs merged into <span class='mono'>edge-infer</span>, frame loss within tolerance, throughput steady across all 30 arenas.",
    refs: [{ id: "optical-pipeline", note: "No reliability regressions — healthy and well-instrumented", missing: null }],
    actions: ["Open feature", "Add to weekly brief"],
  };
  if (lower.includes("analytics") || lower.includes("missing") || lower.includes("coverage") || lower.includes("instrument")) return {
    text: AUDIT_ANSWER.text, refs: AUDIT_ANSWER.refs, foot: AUDIT_ANSWER.foot, actions: AUDIT_ANSWER.actions,
  };
  if (lower.includes("owner") || lower.includes("unowned")) return {
    text: "One live feature has no configured owner:",
    refs: [{ id: "scout-hub", note: "Used by every regional scout, but no team is accountable", missing: null }],
    foot: "Assigning an owning team would also give search-relevance complaints somewhere to route.",
    actions: ["Assign owner", "Open feature"],
  };
  return {
    text: "I searched the NBA R&D graph across routes, flags, events, Jira, code, and docs. Here's the most relevant feature:",
    refs: [{ id: "load-metrics", note: "Matched on routes, analytics events, and a recent epic", missing: null }],
    actions: ["Refine search", "Create a story"],
  };
}

/* ===== DISCOVERY QUEUE ===== */
function Discovery({ nav }) {
  const [items, setItems] = useState(S.DISCOVERY.map(d => ({ ...d, state: "pending" })));
  const set = (i, state) => setItems(arr => arr.map((x, j) => j === i ? { ...x, state } : x));
  return (
    <div style={{ maxWidth: 880, margin: "0 auto", padding: "var(--gap)", display: "flex", flexDirection: "column", gap: 18 }}>
      <button onClick={() => nav("features")} className="hov fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "var(--text-3)", fontSize: 13, fontWeight: 600, marginTop: 8, alignSelf: "flex-start" }}>
        <Icon name="arrowRight" size={15} style={{ transform: "rotate(180deg)" }} /> Features
      </button>
      <header className="fade-up" style={{ animationDelay: ".03s" }}>
        <h1 style={{ margin: 0, fontSize: "var(--h1)", fontWeight: 700, letterSpacing: "-0.025em" }}>Discovery queue</h1>
        <p style={{ margin: "6px 0 0", color: "var(--text-3)", fontSize: 14 }}>ProductOS scanned routes, code, flags, events &amp; docs and proposed these features. Approve, rename, or reject.</p>
      </header>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {items.map((d, i) => (
          <Card key={i} className="fade-up" style={{ animationDelay: `${0.05 + i * 0.04}s`, opacity: d.state === "rejected" ? 0.5 : 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 16, fontWeight: 650 }}>{d.name}</span>
                  <span className="mono" style={{ fontSize: 10.5, color: "var(--text-4)", padding: "1px 6px", borderRadius: 5, border: "1px solid var(--line)" }}>{d.category}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                  <div style={{ width: 80, height: 5, borderRadius: 99, background: "var(--track)", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${d.confidence * 100}%`, background: "var(--accent)", borderRadius: 99 }} />
                  </div>
                  <span className="tnum" style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 600 }}>{Math.round(d.confidence * 100)}% confidence</span>
                </div>
              </div>
              {d.state === "approved" ? <StatusPill status="healthy" size="sm" />
                : d.state === "rejected" ? <span style={{ fontSize: 12, color: "var(--text-4)", fontWeight: 600 }}>Rejected</span>
                : <span className="mono" style={{ fontSize: 11, color: "var(--text-4)" }}>needs review</span>}
            </div>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 14 }}>
              {d.evidence.map((e, j) => <span key={j} className="mono" style={{ fontSize: 11.5, padding: "3px 9px", borderRadius: 6, background: "var(--surface-2)", border: "1px solid var(--line)", color: "var(--text-3)" }}>{e}</span>)}
            </div>
            {d.state === "pending" && (
              <div style={{ display: "flex", gap: 8 }}>
                <Btn size="sm" variant="primary" icon="check" onClick={() => set(i, "approved")}>Approve</Btn>
                <Btn size="sm" variant="ghost">Rename</Btn>
                <Btn size="sm" variant="bare" onClick={() => set(i, "rejected")} style={{ color: "var(--text-4)" }}>Reject</Btn>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

export { Assistant, Discovery };
