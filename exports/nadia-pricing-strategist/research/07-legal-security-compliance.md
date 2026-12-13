# 07 Legal, security and compliance

General information for planning, not legal advice. Contracts, privacy and regulatory questions go to a licensed attorney.

## What buyers will ask for in a security review
| Item | Status (assumed) | Notes |
|---|---|---|
| SOC 2 Type II report | Type I done; Type II window in progress | Most mid-market buyers accept Type I + bridge letter for a pilot; enterprises want Type II |
| ISO/IEC 27001 | Not started | Common for European enterprise buyers |
| ISO/IEC 42001 (AI management system) | Not started | Increasingly requested for AI vendors; Agentrail's Registry can also help *customers* prepare for it |
| Data Processing Agreement (DPA) + subprocessor list | Draft | Required under GDPR when processing EU personal data |
| Data residency (EU/US) | US only | EU region likely needed for EU deals |
| Pen test report | Planned | Annual third-party test |
| AI-specific questionnaire | — | "Do you train on our data?", "Which models process our data?", "Where are prompts and traces stored?" |

## Sensitive data in traces
Agent traces can contain prompts, tool inputs and outputs, and therefore customer personal data, secrets and source code. Controls Agentrail needs: PII redaction at the SDK, field-level encryption, configurable retention, customer-managed keys for Enterprise, no training on customer data (state it in the contract), and a self-hosted option.

## Contracts
- **MSA + order form**, **DPA**, **SLA** (Enterprise: 99.9% uptime), **AI addendum** (no training on customer data, model subprocessors listed, responsibility for agent actions stays with the customer).
- Open-source licence for the SDK (Apache-2.0 is common for SDKs; check trademark policy for the name).
- Limit of liability: buyers will push for uncapped liability on data breaches; set a "super cap" (e.g., 2–3× annual fees) as the fallback **(common practice, estimate)**.

## EU AI Act (as of Dec 2026 — verify)
- In force since Aug 2024. Prohibited practices apply from Feb 2025; general-purpose AI model obligations from Aug 2025.
- The **Digital Omnibus on AI** (proposed 19 Nov 2025) defers high-risk obligations: per the agreed text, **2 Dec 2027** for stand-alone Annex III systems and **2 Aug 2028** for Annex I (embedded in regulated products). Sources in mid-2026 disagreed on whether formal adoption had completed before 2 Aug 2026 — check the Official Journal.
- Agentrail itself is unlikely to be a high-risk AI system; its customers' agents may be. Agentrail's value: logging (Art. 12-style record keeping), human oversight hooks, and documentation evidence for deployers.

## US
No single federal AI law; state laws (e.g., Colorado AI Act, effective date pushed to June 2026 — verify current status) and sector rules (financial services model-risk guidance, HIPAA for health data) drive buyer requirements.
