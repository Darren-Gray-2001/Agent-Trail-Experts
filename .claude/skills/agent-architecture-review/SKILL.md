---
name: agent-architecture-review
description: "Review how a customer's agents are built (frameworks, MCP, OpenTelemetry) and how Agentrail fits."
---

# Agent architecture review

1. Inventory: models/providers, agent frameworks, tools and MCP servers, where agents run, existing observability.
2. Integration path: SDK auto-instrumentation, OpenTelemetry GenAI spans, MCP proxy for tool policy, gateway hooks for budgets.
3. Risks: secrets in traces, high-volume spans (sampling), latency overhead, air-gapped environments.
4. Effort estimate in days for a pilot.
5. Be precise about what Agentrail does today vs. roadmap (`docs/00`). Never promise unreleased features.
