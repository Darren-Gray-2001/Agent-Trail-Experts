# SOC 2 and security status (fictional sample document, Dec 2026)

- SOC 2 Type I report issued 15 Sep 2026 (Security + Confidentiality criteria). Auditor: a mid-size CPA firm.
- Type II observation window: 1 Oct 2026 – 31 Mar 2027; report expected May 2027.
- Pen test: scheduled Feb 2027.
- Data: traces stored in AWS us-east-1; encrypted at rest (AES-256) and in transit (TLS 1.2+). Default retention 30 days (Team), 90 days (Business), configurable (Enterprise).
- SDK redaction: regex and named-entity PII redaction before data leaves the customer's process (opt-in per field).
- LLM-as-judge evals use the customer's own model keys by default; no Agentrail-held model subprocessor sees trace content unless the customer enables hosted evals.
- No training on customer data — stated in the draft AI addendum.
- Not yet: HIPAA BAA, ISO 27001, ISO 42001, EU data region, customer-managed keys.
