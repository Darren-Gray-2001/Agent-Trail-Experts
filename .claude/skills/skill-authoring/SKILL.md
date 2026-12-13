---
name: skill-authoring
description: "Create or improve project skills in .claude/skills/<name>/SKILL.md."
---

# Skill authoring

1. Read https://code.claude.com/docs/en/skills if unsure of the format.
2. One skill = one reusable method. Frontmatter: `name`, `description` (what it does and when to use it).
3. Body: short numbered steps, an output format, and quality checks. Under ~60 lines.
4. Wire it into the agents that need it (`skills:` list) and update the roster.
5. Run `python3 scripts/validate_team.py`.
