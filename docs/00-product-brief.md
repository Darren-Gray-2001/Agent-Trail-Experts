# Agentrail product brief (fictional company, December 2026)

> Agentrail is invented for this project. Its features, team and numbers are assumptions the experts plan around, not facts about a real company.

## One line
**Agentrail is the control plane for AI agents: see every step an agent takes, test it before it ships, set the rules it must follow, and cap what it can spend.**

## The problem
Companies moved from chatbots to *agents* that call tools, browse, write code and act in business systems. Each team wires its own logging, evals and guardrails, so nobody can answer simple questions: Which agents are running? What did this one do, and why? What did it cost? Who approved the tools it can use? Gartner expects over 40% of agentic AI projects to be canceled by the end of 2027 because of cost, unclear value or weak risk controls (Gartner, 25 Jun 2025).

## Product modules (version 1, assumed)
| Module | What it does |
|---|---|
| **Trace** | OpenTelemetry-based tracing of every agent run: model calls, tool calls, MCP servers, handoffs between agents, latency and tokens |
| **Evaluate** | Test suites and LLM-as-judge scoring before a release; regression checks in CI; online scoring of live traffic |
| **Guard** | Policies on which tools and MCP servers an agent may call, PII redaction, human-approval steps for risky actions, audit log |
| **Budget** | Cost per agent, per team and per customer; hard spend caps and alerts across model providers |
| **Registry** | Inventory of every agent, owner, model, tools and risk tier; exportable evidence for audits (SOC 2, ISO 42001, EU AI Act) |

## Differentiation (the thesis the experts should test)
1. **Governance first, not only debugging.** Most tools in the space started as developer debugging; Agentrail sells to the platform team and the risk owner as well.
2. **Model- and framework-neutral.** Works with Claude, OpenAI, Gemini and open models; with the Claude Agent SDK, LangGraph, CrewAI, OpenAI Agents SDK and custom code; MCP-aware.
3. **Deploy anywhere.** Cloud SaaS or self-hosted in the customer's VPC for regulated buyers.

## Company today (assumptions)
- Founded 2025; 14 employees, 10 in engineering; founders: a former platform engineering lead (CEO) and an ML infrastructure engineer (CTO).
- Seed round of $6M closed (estimate); about 20 months of runway at current burn.
- Open-source SDK with ~3,000 GitHub stars (estimate); 9 paying design partners, ~$310K ARR (estimate).
- No dedicated sales or marketing staff yet; the CEO sells.
- SOC 2 Type I complete; Type II observation window in progress (estimate).

## What the consultant has been asked
Build a 12-month plan to take Agentrail from founder-led sales to a repeatable go-to-market motion: who to sell to, how to price it, how to reach buyers, what to hire, how to pass security reviews, and what it costs. Target: $2.5M ARR by the end of 2027 (estimate, to be stress-tested).
