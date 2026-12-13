# Agentrail Experts

A team of 26 AI agents, built with Claude Code, that advises a consultant on taking **Agentrail** — a fictional *control plane for AI agents* (tracing, evals, guardrails, budgets, agent registry) — to market and selling it. Plus a web app, the **Agentrail War Room**, to talk to them.

- [CLAUDE.md](CLAUDE.md) — how the team works and how to use it
- [docs/](docs/README.md) — research pack (Dec 2026), roster, brains, example prompts, decision log
- `.claude/agents/` (26) and `.claude/skills/` (42) — the team ([roster](docs/expert-roster.md))
- `knowledge/<agent>/` — each agent's own documents
- [web/](web/README.md) — the React + Netlify app (Experts · War Room · Buyer Simulator)
- `scripts/validate_team.py`, `scripts/export_agent_skill.py` — validate the team; package an agent as a Claude skill

Class project. Agentrail, its customers and numbers are fictional; answers are AI-generated planning advice, not legal or financial advice.
