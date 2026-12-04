# Payment E2E design (prep only)

**Do not run against production payments — none exist.**

## Cases (when Owner unlocks)
1. Success path (402 → pay → retry → 200)  
2. Decline / fail  
3. Replay / idempotency  
4. Honest `/pricing` copy  
5. Flag off → still 404  

## Gate
Quality Go required before any “payments work” statement.
