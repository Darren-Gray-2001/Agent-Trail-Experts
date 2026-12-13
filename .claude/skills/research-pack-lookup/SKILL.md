---
name: research-pack-lookup
description: "Find facts in the Agentrail research pack (docs/) and the agent's knowledge folder before going anywhere else."
---

# Research pack lookup

1. Read `knowledge/<your-agent-name>/` first (every file). Newer and more specific than docs/; prefer it on conflict and say so.
2. Open `docs/README.md` to find the right file, then read only the files you need:
   - product and company → `00-product-brief.md`; market → `01`; customers → `02`; competitors → `03`; pricing → `04`; channels → `05`; money → `06`; legal/security → `07`; hiring → `08`; risks → `09`; sources → `10`.
3. Check `docs/decision-log.md`. Don't reopen a decided item without new evidence; if you do, say what the new evidence is.
4. Cite what you use as `(docs/04-pricing-and-packaging.md)` or `(knowledge/<agent>/file.md)`.
5. If the pack doesn't answer the question, say so, then use `web-research` if you have web tools, or mark the gap "not verified".
