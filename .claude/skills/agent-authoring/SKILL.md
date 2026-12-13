---
name: agent-authoring
description: "Create or improve project subagents in .claude/agents/ following the team's conventions."
---

# Agent authoring

1. Read the official subagent docs (https://code.claude.com/docs/en/sub-agents) if unsure of the format.
2. Frontmatter: `name` (kebab-case), `description` (when to use it), `model` (opus/sonnet/haiku), `color`, `tools`, `skills`.
3. Body: title, "Who you are" (first name, Voice, Working style), mission, what you own, process (always read `knowledge/<name>/` first), output format, guardrails, sign-off.
4. Create `knowledge/<name>/README.md`.
5. Update `docs/expert-roster.md` and `docs/agent-brains.md`; run `python3 scripts/validate_team.py`.
