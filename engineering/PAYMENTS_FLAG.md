# Payments feature flag (off)

**Status:** Scaffold only — **payments remain disabled**

```ts
// Conceptual; do not enable without Owner + Quality E2E
export const PAYMENTS_ENABLED = false;
```

When false: `/pricing` and `/.well-known/x402` stay honest 404s.  
When Owner unlocks: implement behind this flag on preview first.
