# 02 Target customers

## Ideal customer profile (ICP), first 12 months (estimate)
| Attribute | Fit |
|---|---|
| Company size | 500–10,000 employees; mid-market and lower enterprise |
| Industry | Financial services, insurance, health tech, B2B SaaS, legal tech — regulated or customer-data-heavy |
| Agent maturity | At least 2 agents in production or a committed launch date; a platform or "AI enablement" team exists |
| Stack | Mix of model providers; uses or plans MCP; has OpenTelemetry or a modern observability stack |
| Trigger events | An agent incident (wrong action, data leak, cost spike), an audit or customer security review asking about AI, a new AI governance policy, a budget overrun on model spend |
| Poor fit (for now) | Hobbyists, one-agent startups (serve with free tier), Fortune 100 with 12-month procurement (later), companies on one closed vendor stack that bundles everything |

## Buyer personas
| Persona | Title examples | What they care about | What they fear |
|---|---|---|---|
| **Economic buyer** | VP Engineering, Head of Platform, CTO | Shipping agents faster without incidents; one tool instead of five | A public agent failure; runaway model bills |
| **Champion / user** | Staff ML engineer, AI platform lead, agent developer | Fast debugging, evals in CI, good SDK and docs | Another heavy tool that slows them down |
| **Risk owner** | CISO, Head of AI governance, Chief Risk Officer | Inventory, audit trail, policy enforcement, evidence for regulators | Unknown "shadow agents" with access to systems |
| **Finance** | FinOps lead, CFO's office | Cost per agent / per customer; caps | Unpredictable usage-based bills (including Agentrail's own) |
| **Procurement & security review** | Procurement, vendor risk | SOC 2 report, DPA, data residency, AI terms | Vendor that trains on their data or can't pass a questionnaire |

## Buying committee and cycle (estimate)
- Mid-market deal: champion + VP Eng + security review; 45–90 days; average first-year contract value (ACV) $30–60K.
- Enterprise deal: adds CISO, procurement, legal; 4–9 months; ACV $100–250K; often starts with a paid pilot.
- Developers adopt bottom-up via the open-source SDK and free tier; sales converts teams to paid when usage or governance needs appear.

## Jobs to be done (from design-partner interviews — assumed)
1. "Show me why the agent did that" (debugging and incident review).
2. "Tell me before release if the new prompt or model made it worse" (evals).
3. "Stop the agent from calling tools it shouldn't, and log approvals" (guardrails).
4. "Tell me what each agent costs and stop it at a limit" (budget).
5. "Give our auditors a list of every agent and its controls" (registry and evidence).
