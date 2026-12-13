import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import TEAM from "./generated/team.json";
import { ApiError, postJson, stream, setPassword } from "./api.js";

const BY_NAME = Object.fromEntries(TEAM.map((a) => [a.name, a]));
const BUYER_ORDER = ["buyer-vp-engineering", "buyer-ciso", "buyer-procurement"];
const BUYERS = TEAM.filter((a) => a.domain === "Buyer simulator").sort((a, b) => BUYER_ORDER.indexOf(a.name) - BUYER_ORDER.indexOf(b.name));
const EXPERTS = TEAM.filter((a) => a.domain !== "Buyer simulator");
const DOMAIN_ORDER = ["Coordination", "Strategy & market", "Product & technical", "Sales", "Marketing", "Finance", "Legal & trust", "People", "Quality control", "Team building"];
const WAR_ROOM_EXAMPLES = [
  "Brightwell Insurance wants 30% off, a 3-year price lock and uncapped breach liability to sign a $96K deal before their fiscal year ends. What should we offer?",
  "We can afford three go-to-market hires in Q1 2027. Which three, in what order, and what does it do to runway?",
  "Plan the Q1 2027 launch of Guard + Registry: audience, message, channels and success metrics.",
  "A health-tech prospect needs SOC 2 Type II, a BAA and self-hosting before a pilot. What can we commit to, and when?",
];
const TABS = [
  { id: "experts", label: "Experts", hint: "Ask one specialist" },
  { id: "war", label: "War Room", hint: "Ask the whole team" },
  { id: "buyers", label: "Buyer Simulator", hint: "Practice your pitch" },
];

const initials = (s) => s.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

function Markdown({ children }) {
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}

function Avatar({ agent, size = "md" }) {
  return (
    <span className={`avatar avatar-${size} c-${agent.color}`} aria-hidden="true">
      {initials(agent.persona)}
    </span>
  );
}

function ModelBadge({ model }) {
  return <span className={`badge badge-${model}`}>{model}</span>;
}

// ---------- Password gate (only when APP_PASSWORD is set in Netlify) ----------
function PasswordDialog({ onDone }) {
  const [value, setValue] = useState("");
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="pw-title">
      <form
        className="dialog"
        onSubmit={(e) => {
          e.preventDefault();
          setPassword(value);
          onDone();
        }}
      >
        <h2 id="pw-title">Password required</h2>
        <p>This War Room is private. Enter the password the owner gave you, then send your message again.</p>
        <input type="password" autoFocus value={value} onChange={(e) => setValue(e.target.value)} aria-label="Password" />
        <button className="btn btn-primary" type="submit">Unlock</button>
      </form>
    </div>
  );
}

// ---------- A reusable chat thread ----------
function useChat(agentName, onAuth) {
  const [threads, setThreads] = useState({});
  const [busy, setBusy] = useState(false);
  const abortRef = useRef(null);
  const messages = threads[agentName] || [];

  async function send(text, target = agentName) {
    const content = text.trim();
    if (!content || busy) return;
    const history = [...(threads[target] || []), { role: "user", content }];
    setThreads((t) => ({ ...t, [target]: [...history, { role: "assistant", content: "", pending: true }] }));
    setBusy(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const update = (fn) =>
      setThreads((t) => {
        const list = [...(t[target] || [])];
        list[list.length - 1] = fn(list[list.length - 1]);
        return { ...t, [target]: list };
      });
    try {
      const done = await stream(
        "/api/chat",
        { agent: target, messages: history.map(({ role, content }) => ({ role, content })) },
        (chunk) => update((m) => ({ ...m, content: m.content + chunk })),
        ctrl.signal
      );
      update((m) => ({ ...m, pending: false, model: done.model }));
    } catch (err) {
      if (err.name === "AbortError") update((m) => ({ ...m, pending: false, content: m.content + "\n\n_(stopped)_" }));
      else {
        if (err instanceof ApiError && err.code === "password_required") onAuth();
        update((m) => ({ ...m, pending: false, error: err.message }));
      }
    } finally {
      setBusy(false);
    }
  }

  return {
    messages,
    busy,
    send,
    stop: () => abortRef.current?.abort(),
    clear: () => setThreads((t) => ({ ...t, [agentName]: [] })),
  };
}

function Thread({ agent, chat, placeholder, extraActions }) {
  const [draft, setDraft] = useState("");
  const endRef = useRef(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [chat.messages]);

  const submit = (e) => {
    e?.preventDefault();
    if (!draft.trim()) return;
    chat.send(draft);
    setDraft("");
  };

  return (
    <div className="thread">
      <div className="thread-scroll" aria-live="polite">
        {chat.messages.length === 0 && (
          <div className="empty">
            <Avatar agent={agent} size="lg" />
            <h2>
              {agent.persona} <span className="muted">· {agent.title}</span>
            </h2>
            <p className="muted">{agent.description}</p>
            {agent.starters.length > 0 && (
              <div className="starters">
                {agent.starters.map((s) => (
                  <button key={s} className="chip" onClick={() => chat.send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        {chat.messages.map((m, i) => (
          <div key={i} className={`msg msg-${m.role}`}>
            {m.role === "assistant" && <Avatar agent={agent} size="sm" />}
            <div className="bubble">
              {m.role === "assistant" ? <Markdown>{m.content || (m.pending ? "…" : "")}</Markdown> : <p>{m.content}</p>}
              {m.pending && <span className="typing">{agent.persona} is thinking</span>}
              {m.error && <p className="error">⚠ {m.error}</p>}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form className="composer" onSubmit={submit}>
        <textarea
          rows={2}
          value={draft}
          placeholder={placeholder || `Ask ${agent.persona}…`}
          aria-label={`Message ${agent.persona}`}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) submit(e);
          }}
        />
        <div className="composer-actions">
          {extraActions}
          {chat.messages.length > 0 && !chat.busy && (
            <button type="button" className="btn btn-ghost" onClick={chat.clear}>
              New chat
            </button>
          )}
          {chat.busy ? (
            <button type="button" className="btn" onClick={chat.stop}>
              Stop
            </button>
          ) : (
            <button type="submit" className="btn btn-primary" disabled={!draft.trim()}>
              Send
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

// ---------- Experts tab ----------
function Dossier({ agent, onWarRoom }) {
  return (
    <aside className="dossier" aria-label={`${agent.persona}'s profile`}>
      <div className="dossier-head">
        <Avatar agent={agent} size="lg" />
        <div>
          <div className="eyebrow">{agent.domain}</div>
          <h3>{agent.persona}</h3>
          <div className="muted">{agent.title}</div>
        </div>
      </div>
      <dl>
        <dt>Brain</dt>
        <dd>
          <ModelBadge model={agent.model} />
        </dd>
        <dt>Voice</dt>
        <dd>{agent.voice}</dd>
        <dt>Working style</dt>
        <dd>{agent.style}</dd>
        <dt>Skills</dt>
        <dd className="tags">
          {agent.skills.map((s) => (
            <code key={s}>{s}</code>
          ))}
        </dd>
        <dt>Knowledge folder</dt>
        <dd>
          <ul className="files">
            {agent.knowledge.map((f) => (
              <li key={f}>
                <code>knowledge/{agent.name}/{f}</code>
              </li>
            ))}
          </ul>
        </dd>
      </dl>
      {agent.name === "orchestrator" && (
        <button className="btn btn-primary wide" onClick={onWarRoom}>
          Open the War Room
        </button>
      )}
    </aside>
  );
}

function ExpertsView({ onAuth, goWar }) {
  const [selected, setSelected] = useState("pricing-strategist");
  const [query, setQuery] = useState("");
  const chat = useChat(selected, onAuth);
  const agent = BY_NAME[selected];

  const groups = useMemo(() => {
    const q = query.toLowerCase();
    const list = EXPERTS.filter((a) => !q || `${a.persona} ${a.title} ${a.name} ${a.description}`.toLowerCase().includes(q));
    return DOMAIN_ORDER.map((d) => [d, list.filter((a) => a.domain === d)]).filter(([, l]) => l.length);
  }, [query]);

  return (
    <div className="experts">
      <nav className="roster" aria-label="Experts">
        <input className="search" placeholder="Search 23 experts…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search experts" />
        {groups.map(([domain, list]) => (
          <section key={domain}>
            <h4 className="eyebrow">{domain}</h4>
            {list.map((a) => (
              <button
                key={a.name}
                className={`roster-item ${a.name === selected ? "active" : ""}`}
                onClick={() => (a.name === "orchestrator" ? goWar() : setSelected(a.name))}
                aria-current={a.name === selected}
              >
                <Avatar agent={a} size="sm" />
                <span className="roster-text">
                  <strong>{a.persona}</strong>
                  <span>{a.title}</span>
                </span>
                <ModelBadge model={a.model} />
              </button>
            ))}
          </section>
        ))}
      </nav>
      <main className="pane">
        <Thread key={selected} agent={agent} chat={chat} />
      </main>
      <Dossier agent={agent} onWarRoom={goWar} />
    </div>
  );
}

// ---------- War Room tab ----------
function WarRoomView({ onAuth }) {
  const [question, setQuestion] = useState("");
  const [run, setRun] = useState(null); // {question, stage, plan, experts:[{agent,brief,answer,status}], redTeam, review, synthesis, error}
  const busy = run && !["done", "error"].includes(run.stage);
  const marisol = BY_NAME.orchestrator;
  const bram = BY_NAME["red-team-reviewer"];

  const patch = (fn) => setRun((r) => ({ ...r, ...fn(r) }));
  const patchExpert = (agent, fields) => setRun((r) => ({ ...r, experts: r.experts.map((e) => (e.agent === agent ? { ...e, ...fields(e) } : e)) }));

  async function start(q) {
    const text = (q ?? question).trim();
    if (!text || busy) return;
    setQuestion(text);
    setRun({ question: text, stage: "routing", experts: [] });
    try {
      const plan = await postJson("/api/route", { question: text });
      setRun((r) => ({ ...r, stage: "experts", plan: plan.plan, redTeam: plan.red_team, experts: plan.experts.map((e) => ({ ...e, answer: "", status: "working" })) }));

      // Every expert works at the same time.
      const results = await Promise.all(
        plan.experts.map(async (e) => {
          let answer = "";
          try {
            await stream("/api/chat", { agent: e.agent, messages: [{ role: "user", content: `Brief from ${marisol.persona} (orchestrator):\n\n${e.brief}\n\nOriginal question from the consultant:\n${text}` }] }, (c) => {
              answer += c;
              patchExpert(e.agent, () => ({ answer }));
            });
            patchExpert(e.agent, () => ({ status: "done" }));
            return { agent: e.agent, answer };
          } catch (err) {
            if (err.code === "password_required") onAuth();
            patchExpert(e.agent, () => ({ status: "error", error: err.message }));
            return null;
          }
        })
      );
      const findings = results.filter(Boolean);
      if (!findings.length) throw new ApiError("No expert could answer. Check the error on each card.");

      let review = "";
      if (plan.red_team) {
        patch(() => ({ stage: "review", review: "" }));
        const memo = findings.map((f) => `### ${BY_NAME[f.agent].persona} (${f.agent})\n${f.answer}`).join("\n\n");
        await stream("/api/chat", { agent: "red-team-reviewer", messages: [{ role: "user", content: `Stress-test these expert memos before ${marisol.persona} combines them.\n\nQuestion: ${text}\n\n${memo}` }] }, (c) => {
          review += c;
          patch(() => ({ review }));
        });
      }

      patch(() => ({ stage: "synthesis", synthesis: "" }));
      let synthesis = "";
      await stream("/api/synthesize", { question: text, findings, review }, (c) => {
        synthesis += c;
        patch(() => ({ synthesis }));
      });
      patch(() => ({ stage: "done" }));
    } catch (err) {
      if (err.code === "password_required") onAuth();
      patch(() => ({ stage: "error", error: err.message }));
    }
  }

  const steps = [
    ["routing", `${marisol.persona} picks the experts`],
    ["experts", "Experts work in parallel"],
    ...(run?.redTeam ? [["review", `${bram.persona} red-teams the memos`]] : []),
    ["synthesis", `${marisol.persona} combines one answer`],
  ];
  const stageIndex = run ? (run.stage === "done" ? steps.length : steps.findIndex(([s]) => s === run.stage)) : -1;

  return (
    <div className="war">
      <section className="war-ask">
        <div className="eyebrow">War Room · whole-team question</div>
        <h1>Bring the whole team to one decision.</h1>
        <p className="muted">
          {marisol.persona}, the orchestrator, picks the right experts, runs them at the same time, sends big or hard-to-undo calls to the red team, and returns one recommendation.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            start();
          }}
        >
          <textarea rows={3} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask a question that spans pricing, sales, legal, finance, marketing…" aria-label="Question for the whole team" />
          <button className="btn btn-primary" disabled={busy || !question.trim()}>
            {busy ? "Team at work…" : "Convene the team"}
          </button>
        </form>
        {!run && (
          <div className="starters">
            {WAR_ROOM_EXAMPLES.map((q) => (
              <button key={q} className="chip" onClick={() => start(q)}>
                {q}
              </button>
            ))}
          </div>
        )}
      </section>

      {run && (
        <>
          <ol className="steps" aria-label="Progress">
            {steps.map(([id, label], i) => (
              <li key={id} className={i < stageIndex ? "done" : i === stageIndex && run.stage !== "error" ? "now" : ""}>
                <span>{i + 1}</span>
                {label}
              </li>
            ))}
          </ol>
          {run.error && <p className="error banner">⚠ {run.error}</p>}
          {run.plan && (
            <p className="plan">
              <Avatar agent={marisol} size="sm" /> <strong>{marisol.persona}:</strong> {run.plan}
            </p>
          )}
          <div className="cards">
            {run.experts.map((e) => {
              const a = BY_NAME[e.agent];
              return (
                <article key={e.agent} className={`card status-${e.status}`}>
                  <header>
                    <Avatar agent={a} size="sm" />
                    <div>
                      <strong>{a.persona}</strong>
                      <span className="muted"> · {a.title}</span>
                    </div>
                    <ModelBadge model={a.model} />
                  </header>
                  <details className="brief">
                    <summary>Brief</summary>
                    <p>{e.brief}</p>
                  </details>
                  <div className="card-body">
                    {e.answer ? <Markdown>{e.answer}</Markdown> : <span className="typing">working</span>}
                    {e.error && <p className="error">⚠ {e.error}</p>}
                  </div>
                </article>
              );
            })}
            {run.redTeam && (run.review !== undefined) && (
              <article className="card card-red">
                <header>
                  <Avatar agent={bram} size="sm" />
                  <div>
                    <strong>{bram.persona}</strong>
                    <span className="muted"> · {bram.title}</span>
                  </div>
                  <ModelBadge model={bram.model} />
                </header>
                <div className="card-body">{run.review ? <Markdown>{run.review}</Markdown> : <span className="typing">reviewing</span>}</div>
              </article>
            )}
          </div>
          {run.synthesis !== undefined && (
            <article className="synthesis">
              <header>
                <Avatar agent={marisol} />
                <div>
                  <div className="eyebrow">Combined answer</div>
                  <strong>{marisol.persona}</strong> <span className="muted">· {marisol.title}</span>
                </div>
              </header>
              {run.synthesis ? <Markdown>{run.synthesis}</Markdown> : <span className="typing">combining</span>}
            </article>
          )}
        </>
      )}
    </div>
  );
}

// ---------- Buyer Simulator tab ----------
function BuyersView({ onAuth }) {
  const [buyer, setBuyer] = useState(BY_NAME["buyer-vp-engineering"] ? "buyer-vp-engineering" : BUYERS[0]?.name);
  const chat = useChat(buyer, onAuth);
  const [coaching, setCoaching] = useState(null);
  const agent = BY_NAME[buyer];
  const marcus = BY_NAME["enterprise-sales-lead"];

  async function coach() {
    const transcript = chat.messages.map((m) => `${m.role === "user" ? "SELLER" : agent.persona.toUpperCase() + " (buyer)"}: ${m.content}`).join("\n\n");
    let text = "";
    setCoaching({ text: "", busy: true });
    try {
      await stream("/api/chat", { agent: "enterprise-sales-lead", messages: [{ role: "user", content: `Coach me on this practice conversation with a simulated buyer (${agent.title}). Use your pitch-feedback skill: scores, best moments, top three fixes with better lines, and what to do next.\n\n${transcript}` }] }, (c) => {
        text += c;
        setCoaching({ text, busy: true });
      });
      setCoaching({ text, busy: false });
    } catch (err) {
      if (err.code === "password_required") onAuth();
      setCoaching({ text, busy: false, error: err.message });
    }
  }

  const hasTalk = chat.messages.some((m) => m.role === "assistant" && m.content);

  return (
    <div className="buyers">
      <section className="buyer-picker" aria-label="Choose a buyer">
        {BUYERS.map((b) => (
          <button key={b.name} className={`buyer ${b.name === buyer ? "active" : ""}`} onClick={() => { setBuyer(b.name); setCoaching(null); }} aria-pressed={b.name === buyer}>
            <Avatar agent={b} />
            <span>
              <strong>{b.persona}</strong>
              <span className="muted">{b.title.replace("Simulated Buyer: ", "")}</span>
              <span className="buyer-desc">{b.description}</span>
            </span>
          </button>
        ))}
      </section>
      <div className="buyer-stage">
        <main className="pane">
          <Thread
            key={buyer}
            agent={agent}
            chat={chat}
            placeholder={`Pitch ${agent.persona}… (type /feedback for a scorecard)`}
            extraActions={
              hasTalk && !chat.busy ? (
                <>
                  <button type="button" className="btn" onClick={() => chat.send("/feedback")}>
                    {agent.persona}'s scorecard
                  </button>
                  <button type="button" className="btn" onClick={coach} disabled={coaching?.busy}>
                    Coach me ({marcus.persona})
                  </button>
                </>
              ) : null
            }
          />
        </main>
        <aside className="dossier">
          <div className="eyebrow">Scenario (fictional)</div>
          <p>{agent.background}</p>
          {coaching && (
            <div className="coaching">
              <div className="eyebrow">Coaching from {marcus.persona}</div>
              {coaching.text ? <Markdown>{coaching.text}</Markdown> : <span className="typing">reviewing your call</span>}
              {coaching.error && <p className="error">⚠ {coaching.error}</p>}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

// ---------- Shell ----------
export default function App() {
  const [tab, setTab] = useState(() => (location.hash.slice(1) in { experts: 1, war: 1, buyers: 1 } ? location.hash.slice(1) : "experts"));
  const [askPassword, setAskPassword] = useState(false);
  useEffect(() => {
    history.replaceState(null, "", `#${tab}`);
  }, [tab]);
  const onAuth = () => setAskPassword(true);

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#experts" onClick={() => setTab("experts")}>
          <span className="logo" aria-hidden="true">▲</span>
          <span>
            Agentrail <em>War Room</em>
          </span>
        </a>
        <nav className="tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? "active" : ""} onClick={() => setTab(t.id)}>
              {t.label}
              <small>{t.hint}</small>
            </button>
          ))}
        </nav>
        <nav className="links">
          <a href="/guide/">How it was built</a>
          <a href="/resources.html">Resources</a>
        </nav>
      </header>
      <div className="notice">
        26 AI agents advising on how to sell <strong>Agentrail</strong>, a fictional control plane for AI agents. Class project: answers are AI-generated planning advice, not facts or legal advice.
      </div>
      {tab === "experts" && <ExpertsView onAuth={onAuth} goWar={() => setTab("war")} />}
      {tab === "war" && <WarRoomView onAuth={onAuth} />}
      {tab === "buyers" && <BuyersView onAuth={onAuth} />}
      {askPassword && <PasswordDialog onDone={() => setAskPassword(false)} />}
    </div>
  );
}
