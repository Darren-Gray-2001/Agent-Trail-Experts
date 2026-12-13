# 03 Competitors

The space splits into five groups. Most buyers already own something from groups 3 or 5, so Agentrail must coexist or replace a piece, not everything.

| Group | Examples | Strength | Gap Agentrail can use |
|---|---|---|---|
| 1. LLM/agent observability and evals (independent) | LangSmith (LangChain), Langfuse (open source, MIT), Braintrust, Arize Phoenix, Helicone, AgentOps, Traceloop/OpenLLMetry | Developer love, fast tracing and evals | Weaker on governance, policy enforcement and audit evidence; some tied to one framework |
| 2. Acquired by observability/security incumbents | Arize (Dynatrace, ~$915M reported), Galileo (Cisco/Splunk, Apr 2026), Lumigo (Dash0, Feb 2026) | Bundled into suites buyers already pay for | Roadmaps follow the parent; less neutral; slower |
| 3. General observability platforms with LLM features | Datadog LLM Observability, Dynatrace, New Relic, Grafana, Dash0 | Already installed; one bill | Agent-specific evals and policy are add-ons; priced per span/GB |
| 4. Model provider and cloud consoles | Anthropic Console and Claude Managed Agents tooling, OpenAI platform tracing, AWS Bedrock AgentCore, Google Vertex AI Agent Builder, Azure AI Foundry | Free or bundled, deep for their own models | Single-vendor; multi-model shops need a neutral layer |
| 5. AI gateways and guardrails / AI security | Portkey, Kong AI Gateway, Cloudflare AI Gateway, Lakera (Check Point), Protect AI (Palo Alto Networks), guardrail libraries | Strong at runtime blocking and routing | Little on evals, cost-by-agent and inventory |
| 6. AI governance (GRC) | Credo AI, IBM watsonx.governance, OneTrust AI governance | Policy, risk registers, regulatory mapping | Disconnected from live agent traces — evidence is manual |

## Funding and M&A in 2026 (as reported)
- Braintrust: $80M round, Feb 2026 (SiliconANGLE).
- Dash0: $110M Series B at $1B valuation, Mar 2026; acquired Lumigo (BuiltIn; Dash0).
- Tsuga: $35M Series A, Jun 2026 (The Next Web).
- Smaller: Traceloop $6.1M seed; Respan $5M seed; Voker $2.2M pre-seed (secondary tracker — verify).
- Dynatrace–Arize (~$915M) and Cisco–Galileo show incumbents buying rather than building.

## Positioning map (assumed)
- X axis: developer debugging → enterprise governance.
- Y axis: single-vendor → neutral/multi-model.
- Agentrail target: **top-right** — neutral and governance-grade, with developer-grade tracing as the entry point.

## How to win against each (starting hypotheses for competitive-intel and sales)
- **vs. Langfuse/LangSmith:** "Keep your tracing; add policy, budgets and audit evidence." Offer import from OpenTelemetry.
- **vs. Datadog/Dynatrace:** "Your APM sees spans; it doesn't know which tools an agent is allowed to call." Integrate and forward data rather than fight.
- **vs. cloud consoles:** multi-model and multi-cloud neutrality; one registry across vendors.
- **vs. GRC tools:** evidence collected from live runs, not spreadsheets.

Competitive claims must be checked against vendor pages before use in sales material; features change monthly.
