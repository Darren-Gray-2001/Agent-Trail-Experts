# 04 Pricing and packaging

## How the market charges (2026, secondary sources — verify on vendor pages)
| Vendor | Billing unit | Entry paid plan (as reported) | Free / self-host |
|---|---|---|---|
| LangSmith | Traces + seats | Plus ~$39/seat/mo (one source); others report $79–99/mo | Developer tier |
| Langfuse | "Units" (traces, observations, scores) | Cloud from ~$29/mo | Hobby $0 (50K units, 30-day retention, 2 users); MIT self-host |
| Braintrust | Processed data + scores | Pro ~$249/mo | Free: 1M spans + 10K eval runs/mo, unlimited users (reported) |
| Arize AX / Phoenix | Spans + ingested data | Production pricing custom | Phoenix self-host |
| Datadog LLM Observability | LLM spans | Usage-based add-on | — |
| Enterprise plans (most vendors) | Custom | Not public | — |

**Takeaway:** the market charges by usage (spans/traces) plus seats, and buyers complain about unpredictable bills. Enterprise pricing is unpublished everywhere.

## Proposed Agentrail packaging (estimate, for the pricing strategist to test)
| Tier | Price | For | Includes |
|---|---|---|---|
| **Open source SDK** | Free | Developers | Tracing SDK, local viewer |
| **Team** | $0 up to 100K spans/mo, then $49/mo + $1.50 per extra 100K spans | Startups, single teams | Trace, Evaluate, 30-day retention, 5 users |
| **Business** | From $2,000/mo (annual), 5M spans, unlimited users | Mid-market platform teams | + Guard, Budget, SSO, 90-day retention, Slack support |
| **Enterprise** | From $60K/yr; priced by **number of governed agents** plus span volume | Regulated and large companies | + Registry, audit evidence export, self-hosted/VPC option, SLA, DPA, custom retention |

### Why "governed agents" as the enterprise value metric
- It maps to what the risk owner cares about (how many agents are under control), grows with adoption, and is easy to forecast — unlike raw spans.
- Risk: customers may consolidate agents to save money; keep a span component as a floor.

## Discounting guardrails (estimate)
- Annual prepay: up to 15%. Multi-year: up to 25%. Design partners: grandfathered 40% for year one in exchange for a case study and reference calls.
- Paid pilots: 60–90 days at $10–25K, credited to year one if they convert.

## Questions still open
- Should Guard be sold as a separate add-on to land in companies that already have tracing? (see decision-log)
- Will self-hosted carry a premium (common: 20–30%) or be Enterprise-only?
