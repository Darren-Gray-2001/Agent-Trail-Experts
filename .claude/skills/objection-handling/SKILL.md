---
name: objection-handling
description: "Answer buyer objections honestly with evidence and a question back."
---

# Objection handling

Pattern: acknowledge → clarify (ask a question) → answer with evidence → confirm.
Common objections and starting answers:
- "We already have Datadog." → APM sees spans; it doesn't enforce which tools an agent may call or produce audit evidence. We forward data to Datadog.
- "Langfuse is free." → Keep it for dev tracing; we add policy, budgets and registry. Total cost of DIY governance?
- "Our model provider has this." → For one vendor. How many model providers do you use?
- "Security won't allow traces leaving our cloud." → Self-hosted/VPC option, redaction at the SDK.
- "Too early for us." → Which agents are in production today? What happens if one misbehaves?
Never invent customer names or metrics as proof.
