# 09 Risks

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| 1 | **Bundling by incumbents** (Datadog, Dynatrace+Arize, Cisco/Splunk+Galileo) makes "good enough" free | High | High | Lead with governance and neutrality; integrate with and forward data to APM tools instead of competing on tracing |
| 2 | **Model providers ship native tooling** (consoles, managed agents) | High | Medium | Multi-model registry and policy; be the neutral layer |
| 3 | **Agent projects get canceled** (Gartner: 40%+ by 2027) shrinking demand | Medium | High | Sell cost and risk controls that keep projects alive; target companies with agents already in production |
| 4 | **Data-security incident** in customer traces | Low | Very high | Redaction, encryption, self-host, SOC 2 Type II, pen tests, incident plan |
| 5 | **Usage pricing surprises customers** → churn | Medium | Medium | Caps, alerts, committed-use plans, agent-based value metric |
| 6 | **Open source cannibalizes paid** | Medium | Medium | Keep governance, SSO, registry and hosting in paid tiers; clear open-core line |
| 7 | **Running out of runway before Series A** | Medium | Very high | Milestones: $1M+ ARR, NRR > 115%, 3 enterprise logos by mid-2027; stage hiring to milestones |
| 8 | **Regulatory timeline shifts** (EU AI Act Omnibus) weaken urgency | Medium | Low | Message on security reviews and cost, not only regulation |
| 9 | **Standards churn** (MCP, OpenTelemetry GenAI conventions) | Medium | Medium | Track specs; contribute upstream; abstract integrations |
| 10 | **Founder-led sales doesn't transfer** to hires | Medium | High | Document playbook, call recordings, win/loss reviews before scaling |
