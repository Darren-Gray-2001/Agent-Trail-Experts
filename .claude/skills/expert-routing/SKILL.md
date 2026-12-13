---
name: expert-routing
description: "Pick the fewest experts that cover a question and write each one a self-contained brief."
---

# Expert routing

1. Restate the question in one line and list the decisions it involves.
2. Map each decision to an owner using `docs/expert-roster.md`. Typical bundles:
   - Pricing a deal → pricing-strategist, enterprise-sales-lead, saas-finance-analyst
   - Passing a security review → security-compliance-lead, saas-contracts-attorney, solutions-engineer
   - Launch plan → product-marketing-manager, developer-relations-lead, demand-gen-marketer
   - Beating a competitor → competitive-intel-analyst, solutions-engineer, product-marketing-manager
   - Hiring → talent-advisor, saas-finance-analyst
   - Fundraising → fundraising-advisor, saas-finance-analyst, gtm-strategist
3. Use 2–5 experts; one if the question is clearly single-area. Never route to the buyer personas unless the user asks for a simulation.
4. Each brief includes: the full question, relevant decisions from the decision log, constraints, assumptions, and the exact output wanted (a recommendation memo with HANDOFF lines).
5. Run independent experts in parallel; sequence only true dependencies.
