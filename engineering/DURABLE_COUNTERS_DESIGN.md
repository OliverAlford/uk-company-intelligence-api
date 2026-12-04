# Durable usage counters (design only)

**Dept:** Engineering · **Auto:** Yes · **Implement storage:** later (may need CF binding Owner OK if free)

## Today
`/metrics` = per-isolate memory Map. Lost on evacuate; not cross-colo.

## Target (no PII)
- Key: route pathname only  
- Value: count  
- Store options: Workers Analytics Engine, or KV with coarse keys  
- Never store `number=`, IPs, User-Agents in clear text  

## Rollout
1. Keep `/metrics` isolate view  
2. Add optional Analytics Engine write behind env flag  
3. QA: assert no company numbers in exported series  

Owner only needed if enabling a **paid** CF feature; free Analytics Engine preferred.
