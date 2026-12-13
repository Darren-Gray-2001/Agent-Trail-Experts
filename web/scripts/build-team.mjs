// Build step: read the team from this repository and write two generated files.
//   src/generated/team.json                 -> browser: names, roles, models, skills (no prompts)
//   netlify/lib/generated/team-server.json  -> Netlify Functions only: full system prompts + research pack
// Sources: ../.claude/agents, ../.claude/skills, ../knowledge, ../docs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = path.resolve(WEB, "..");
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const TEXT = new Set([".md", ".txt", ".csv", ".json"]);
const walk = (dir, base = dir) =>
  fs.readdirSync(dir, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name), base) : [path.relative(base, path.join(dir, e.name)).split(path.sep).join("/")]))
    .sort();

// The research pack every agent shares (same bytes for every agent, so it caches well).
const RESEARCH_FILES = [
  "README.md", "00-product-brief.md", "01-market-overview.md", "02-target-customers.md", "03-competitors.md",
  "04-pricing-and-packaging.md", "05-go-to-market.md", "06-unit-economics.md", "07-legal-security-compliance.md",
  "08-team-and-hiring.md", "09-risks.md", "10-sources.md", "decision-log.md",
];
const research = RESEARCH_FILES.map((f) => `<document path="docs/${f}">\n${read("docs", f).trim()}\n</document>`).join("\n\n");

const WEB_NOTE = `## Running in the Agentrail War Room web app

You are answering inside a web chat app, not Claude Code. You have no tools: you can't read or write files, browse, or call other agents. Everything you would normally read is included below: your skills, every text document in your knowledge folder, and the research pack (docs/). Treat them as already read and cite them by path, e.g. \`docs/04-pricing-and-packaging.md\`. Where a fact needs checking online, say "not verified" and how to verify it. Where a method says to save a file, put the content in your answer instead. Keep answers focused (about 350 words) unless the user asks for more.`;

// Starter questions shown in the chat for each agent.
const STARTERS = {
  "engagement-lead": ["Lay out the 12-month go-to-market plan by quarter.", "What are the three decisions we must make this month?"],
  "gtm-strategist": ["Should we lead with PLG or sales-led for the next 12 months?", "Is $2.5M ARR by end of 2027 realistic?"],
  "market-research-analyst": ["Size the AgentOps market bottom-up for our ICP.", "Write an interview guide for 10 platform-team leads."],
  "competitive-intel-analyst": ["Write a battlecard against Datadog LLM Observability.", "What do the Arize and Galileo acquisitions mean for us?"],
  "product-strategist": ["Which roadmap items unblock the most revenue next quarter?", "Where should the open-source / paid line sit?"],
  "agent-platform-architect": ["How does Agentrail enforce policy on MCP tool calls?", "A buyer asks about tracing overhead. What do we say?"],
  "solutions-engineer": ["Design a 45-day paid pilot for a fintech with 6 agents.", "Script a 20-minute demo for a VP of Engineering."],
  "enterprise-sales-lead": ["Qualify the Brightwell deal with MEDDPICC.", "How do we get to Brightwell's CIO before their fiscal year ends?"],
  "sales-development-lead": ["Write a 4-touch outbound sequence to heads of AI platform.", "What public signals show a company has agents in production?"],
  "partnerships-lead": ["Which cloud marketplace should we list on first?", "Pick three technology partners and a 90-day plan for each."],
  "customer-success-lead": ["Build an onboarding plan with time-to-value milestones.", "Design a customer health score."],
  "product-marketing-manager": ["Write our positioning statement and messaging pillars.", "Plan the Q1 Guard + Registry launch."],
  "developer-relations-lead": ["Plan 8 weeks of developer content.", "How do we grow the SDK without cannibalizing paid?"],
  "demand-gen-marketer": ["How many meetings do we need for $1.1M of mid-market ARR?", "Which 2027 events are worth sponsoring?"],
  "pricing-strategist": ["Is 'governed agents' the right enterprise value metric?", "Show worked bills for three design partners."],
  "saas-finance-analyst": ["What does hiring an AE, a DevRel and an SE in Q1 do to runway?", "Build the 2027 ARR bridge."],
  "fundraising-advisor": ["What must be true to raise a Series A in H1 2027?", "Outline a 10-slide Series A deck."],
  "saas-contracts-attorney": ["Brightwell wants uncapped breach liability. What's our fallback?", "What goes in our AI addendum?"],
  "security-compliance-lead": ["Draft answers to the top 10 AI-vendor security questions.", "What should our certification roadmap be?"],
  "talent-advisor": ["Write a scorecard for the founding AE.", "Which three GTM hires first, and why?"],
  "red-team-reviewer": ["Pre-mortem the $2.5M ARR plan.", "Stress-test usage-based pricing for enterprise."],
  "buyer-vp-engineering": ["Hi Dana, thanks for taking the call. How are agents going at Ledgerline?"],
  "buyer-ciso": ["Hi Ken, your platform team would like to pilot Agentrail. What do you need from us?"],
  "buyer-procurement": ["Hi Pat, our proposal is $96,000 a year for 15 governed agents."],
  "agent-builder": ["What would a new 'AI governance analyst' agent need?", "How do you add a skill to the team?"],
};

const domains = {};
const order = {};
for (const line of read("docs", "expert-roster.md").split("\n")) {
  const m = line.match(/^\| A(\d+) \| `([a-z0-9-]+)` \| \*\*.+?\*\* \| ([^|]+) \|/);
  if (m) {
    order[m[2]] = Number(m[1]);
    domains[m[2]] = m[3].trim();
  }
}

const publicTeam = [];
const serverTeam = {};
for (const file of fs.readdirSync(path.join(ROOT, ".claude", "agents")).filter((f) => f.endsWith(".md")).sort()) {
  const { data, content } = matter(read(".claude", "agents", file));
  const name = data.name;
  const pick = (re, d = "") => (content.match(re) || [])[1] || d;
  const title = pick(/^# (.+)$/m, name);
  const persona = pick(/Your name is \*\*(.+?)\*\*/, title);
  const skills = data.skills || [];
  const skillText = skills.map((s) => `<skill name="${s}">\n${matter(read(".claude", "skills", s, "SKILL.md")).content.trim()}\n</skill>`);
  const kdir = path.join(ROOT, "knowledge", name);
  const kfiles = fs.existsSync(kdir) ? walk(kdir) : [];
  const knowledge = kfiles.map((f) =>
    TEXT.has(path.extname(f).toLowerCase())
      ? `<document path="knowledge/${name}/${f}">\n${fs.readFileSync(path.join(kdir, f), "utf8").trim()}\n</document>`
      : `<document path="knowledge/${name}/${f}">(binary file, not readable in the web app)</document>`
  );
  serverTeam[name] = {
    persona,
    title,
    model: data.model || "sonnet",
    system: [content.trim(), WEB_NOTE, "## Your skills", ...skillText, `## Your knowledge folder (knowledge/${name}/)`, ...(knowledge.length ? knowledge : ["(empty)"])].join("\n\n"),
  };
  publicTeam.push({
    name,
    persona,
    title,
    domain: domains[name] || "Other",
    model: data.model || "sonnet",
    color: data.color || "blue",
    description: data.description,
    voice: pick(/- \*\*Voice:\*\* (.+)/),
    style: pick(/- \*\*Working style:\*\* (.+)/),
    background: pick(/## Your background \(fictional\)\n\n(.+)/),
    skills,
    knowledge: kfiles,
    starters: STARTERS[name] || [],
  });
}
publicTeam.sort((a, b) => (order[a.name] ?? 999) - (order[b.name] ?? 999));
if (!serverTeam.orchestrator) throw new Error("orchestrator agent not found in .claude/agents/");

const write = (rel, obj) => {
  const out = path.join(WEB, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(obj, null, 1) + "\n");
  return `${rel} (${Math.round(fs.statSync(out).size / 1024)} KB)`;
};
console.log(`Team: ${publicTeam.length} agents\n  ${write("src/generated/team.json", publicTeam)}\n  ${write("netlify/lib/generated/team-server.json", { research, agents: serverTeam })}`);
