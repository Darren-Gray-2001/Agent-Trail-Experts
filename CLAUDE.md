# Agentrail Experts — go-to-market expert team

This project is a team of AI expert agents advising a consultant who is helping the founders of **Agentrail** (a fictional "control plane for AI agents": tracing, evals, guardrails, budgets and an agent registry) take their software to market and sell it. Most of the work is research, analysis and recommendations; the `web/` folder is a chat app for the team.

## Layout

| Path | What it is |
|---|---|
| `docs/` | Research pack (Dec 2026): product brief, market, customers, competitors, pricing, channels, unit economics, legal/security, hiring, risks, sources. Start at `docs/README.md` |
| `docs/expert-roster.md` | Every agent, its job, and its skills |
| `docs/agent-brains.md` | Each agent's model, first name, voice and working style |
| `docs/how-to-talk-to-your-experts.md` | Example prompts for one expert, the whole team, and the buyer simulator |
| `docs/decision-log.md` | Decisions made and pending. Check before advising |
| `knowledge/<agent-name>/` | Each agent's own documents; the agent reads them before every answer |
| `.claude/agents/` | 26 subagents: 22 experts/coordinators, 3 simulated buyers, 1 agent builder |
| `.claude/skills/` | 42 skills (4 core + 38 specialist), wired via each agent's `skills:` list |
| `deliverables/` | Outputs the agents produce |
| `scripts/validate_team.py` | Checks agents and skills are valid and wired correctly |
| `scripts/export_agent_skill.py` | Packages one agent as an uploadable Claude skill (.zip) into `exports/` |
| `web/`, `netlify.toml` | React chat app ("Agentrail War Room") with Netlify Functions for the Claude API |

## The team

| Area | Agents |
|---|---|
| Coordination | `orchestrator` (Marisol), `engagement-lead` (Theo) |
| Strategy & market | `gtm-strategist` (Priya), `market-research-analyst` (Jonah), `competitive-intel-analyst` (Kenji) |
| Product & technical | `product-strategist` (Adaeze), `agent-platform-architect` (Rafael) |
| Sales | `enterprise-sales-lead` (Marcus), `solutions-engineer` (Lena), `sales-development-lead` (Zoe), `partnerships-lead` (Omar), `customer-success-lead` (Grace) |
| Marketing | `product-marketing-manager` (Ines), `developer-relations-lead` (Sam), `demand-gen-marketer` (Bianca) |
| Finance | `pricing-strategist` (Nadia), `saas-finance-analyst` (Hugo), `fundraising-advisor` (Celeste) |
| Legal & trust | `saas-contracts-attorney` (Ruth), `security-compliance-lead` (Dev) |
| People | `talent-advisor` (Monique) |
| Quality control | `red-team-reviewer` (Bram, read-only) |
| Buyer simulator | `buyer-vp-engineering` (Dana), `buyer-ciso` (Ken), `buyer-procurement` (Pat) — practice pitches, security reviews and negotiation |
| Team building | `agent-builder` (Iris) |

Only the `orchestrator` calls other agents; experts return `HANDOFF → agent-name: question` lines.

## How to use it

- **Cross-area questions:** `@agent-orchestrator Should we offer a 35% discount to close Brightwell this quarter?`
- **One expert:** `@agent-pricing-strategist Is "governed agents" the right enterprise value metric?`
- **Practice selling:** `@agent-buyer-vp-engineering Hi Dana, thanks for taking the call…` then `/feedback` for a scorecard; or ask the orchestrator to have `enterprise-sales-lead` coach the transcript.
- **Whole session as the orchestrator:** `claude --agent orchestrator`
- **Give an expert documents:** add files to `knowledge/<agent-name>/`.
- **Grow or fix the team:** ask `agent-builder`, then run `python3 scripts/validate_team.py`.

## Working rules (all agents)

1. Read your own `knowledge/<agent-name>/` folder first, then `docs/` and `docs/decision-log.md`.
2. Cite every external number with source and date; label estimates; never invent facts, customers, prices, laws or sources.
3. Agentrail's company facts are fictional planning assumptions; say so when it matters.
4. Lead with a recommendation in plain language (`recommendation-memo`).
5. Legal, security-certification and regulatory answers are general information; point to licensed professionals.
6. Research is dated December 2026; flag anything that may have changed.
7. Keep personal details out of web searches and outside services.
8. After adding or editing agents or skills, update `docs/expert-roster.md` and `docs/agent-brains.md`, add `knowledge/<name>/README.md`, and run `python3 scripts/validate_team.py`.
