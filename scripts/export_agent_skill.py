#!/usr/bin/env python3
"""Package one agent as a standalone Claude skill you can upload under Customize > Skills.

Usage: python3 scripts/export_agent_skill.py pricing-strategist
Writes exports/<persona>-<agent>/ and exports/<persona>-<agent>.zip
"""
import os, re, shutil, sys, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
agent = sys.argv[1] if len(sys.argv) > 1 else "pricing-strategist"
src = open(os.path.join(ROOT, ".claude", "agents", f"{agent}.md"), encoding="utf-8").read()
fm, body = re.match(r"^---\n(.*?)\n---\n(.*)$", src, re.S).groups()
persona = re.search(r"Your name is \*\*(.+?)\*\*", body).group(1)
title = re.search(r"^# (.+)$", body, re.M).group(1)
desc = re.search(r'^description: "?(.*?)"?$', fm, re.M).group(1)
skills = re.findall(r"^\s+-\s+(\S+)$", fm, re.M)

slug = f"{persona.lower()}-{agent}"
out = os.path.join(ROOT, "exports", slug)
shutil.rmtree(out, ignore_errors=True)
os.makedirs(os.path.join(out, "skills"))
for s in skills:
    shutil.copy(os.path.join(ROOT, ".claude", "skills", s, "SKILL.md"), os.path.join(out, "skills", f"{s}.md"))
shutil.copytree(os.path.join(ROOT, "docs"), os.path.join(out, "research"))
shutil.copytree(os.path.join(ROOT, "knowledge", agent), os.path.join(out, "knowledge"))

body = body.replace(f"knowledge/{agent}/", "knowledge/").replace("`docs/", "`research/").replace("(docs/", "(research/")
skill_md = f"""---
name: {slug}
description: "Ask {persona}, the {title} from the Agentrail expert team. {desc} Use when the user asks for {persona} or for this kind of advice."
---

# {persona} — {title} (standalone skill)

This skill packages one agent from the Agentrail expert team. Files in this folder:
- `knowledge/` — {persona}'s own documents. Read all of them first.
- `research/` — the shared research pack (start at `research/README.md`).
- `skills/` — {persona}'s methods: {", ".join(skills)}.

Outside the team there is no orchestrator: answer HANDOFF needs yourself where you can, and list the rest as questions for the user.

{body.strip()}
"""
open(os.path.join(out, "SKILL.md"), "w", encoding="utf-8").write(skill_md)
zpath = out + ".zip"
with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
    for d, _, files in os.walk(out):
        for f in files:
            full = os.path.join(d, f)
            z.write(full, os.path.join(slug, os.path.relpath(full, out)))
print(f"Wrote {os.path.relpath(zpath, ROOT)} ({len(skills)} skills). Check it for anything private before uploading.")
