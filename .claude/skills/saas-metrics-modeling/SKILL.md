---
name: saas-metrics-modeling
description: "Build and check SaaS financial models: ARR bridge, CAC payback, NRR, burn multiple, runway."
---

# SaaS metrics modeling

- ARR bridge: starting ARR + new + expansion − contraction − churn = ending ARR, by month or quarter.
- CAC payback = S&M spend ÷ (new ARR × gross margin) in months.
- Burn multiple = net burn ÷ net new ARR.
- Runway = cash ÷ monthly burn, re-computed after each planned hire.
- Show inputs, formulas and outputs as tables; label every input estimate or sourced.
- Run a base / downside / upside case; downside = conversion and ramp 30% worse.
If asked to save a model, write a CSV to `deliverables/finance/` with formulas described in a README.
