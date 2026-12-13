# 01 Market overview

## Size and growth
Forecasts for the AI agent market vary a lot because firms define "agents" differently. Narrow definitions count enterprise agent platforms and runtimes; broad ones add consumer assistants and any software with agent features.

| Source (as reported) | 2026 estimate | Later estimate |
|---|---|---|
| MarketsandMarkets, agentic AI market | $19.33B | $205.88B by 2033 (40.2% CAGR) |
| GMI (Global Market Insights), AI agents market | $14.68B | $126.02B by 2035 |
| Fortune Business Insights, agentic AI (via secondary summary) | $9.14B | ~$139B by 2034 |
| Grand View Research, enterprise agentic AI (via secondary summary) | $5.3B | $24.5B by 2030 |

**Read:** most 2026 estimates sit between about $5B and $20B, growing 30 to 45% a year. Several are quoted from secondary aggregators; check the original report before putting a number in front of an investor.

## The segment Agentrail sells into
Agentrail does not sell agents; it sells the tooling teams need to run agents safely: observability, evaluation, guardrails, cost control and governance. Call this the **agent operations (AgentOps) layer**. No reliable analyst figure exists for this segment yet (December 2026).

Working assumption **(estimate)**: tooling spend runs at 5 to 10% of what companies spend building and running agents, similar to how observability spend relates to cloud spend. On a $10–20B agent market that suggests a $0.5–2B AgentOps layer in 2026, growing with the market.

## Signals that the layer is real
- **Money is flowing in.** Braintrust raised an $80M round (Feb 2026); Dash0 raised a $110M Series B at a $1B valuation and markets itself as "agentic observability" (Mar 2026); Tsuga raised a $35M Series A (Jun 2026).
- **Incumbents are buying.** Dynatrace agreed to acquire Arize (reported at ~$915M); Cisco acquired Galileo (Apr 2026) to pair agent evaluation with Splunk; Dash0 acquired Lumigo (Feb 2026).
- **Standards are settling.** The Model Context Protocol (MCP) moved to the Linux Foundation's new Agentic AI Foundation (Dec 2025), co-founded by Anthropic, Block and OpenAI with support from Google, Microsoft and AWS; it cited more than 10,000 published MCP servers at launch. OpenTelemetry has GenAI semantic conventions for model and agent spans.

## Why buyers need it
- Gartner predicts **over 40% of agentic AI projects will be canceled by end of 2027** due to escalating costs, unclear business value or inadequate risk controls (25 Jun 2025). Each of those three is a problem Agentrail addresses: Budget, Evaluate, Guard.
- Gartner also estimated only about 130 of the thousands of vendors claiming agentic features offer genuine ones ("agent washing") — buyers are skeptical, so proof matters more than claims.
- Adoption is early: one summary of Gartner data reports 17% of organizations had deployed AI agents, with over 60% expecting to within two years (secondary source, 2026).
- Regulation adds evidence needs: the EU AI Act's high-risk obligations, deferred under the Digital Omnibus to 2 Dec 2027 (Annex III) and 2 Aug 2028 (Annex I) per the agreed text, require logging, human oversight and documentation (see 07).

## Implications for the plan
1. Lead with outcomes buyers already fear: runaway cost, an agent doing something it shouldn't, and failing an audit.
2. The category is crowded and consolidating; Agentrail needs a sharp wedge (governance plus self-hosting) rather than "another tracing tool."
3. Acquisitions show an exit path, but also mean Agentrail will compete with Datadog, Dynatrace and Cisco/Splunk bundles.
