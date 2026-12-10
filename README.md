# meeting
Townhall Records: meeting product (separate repo; see PLAN-townhall-five-repos)

## Meetings gateway (M2, 0.1.0)
One gateway for HOA (USA, market US) and RWA (India, market IN). Market rules live in one table (`src/market.ts`); the gateway (`src/meetings.ts`) validates every meeting the same way. Tests: `bun test`. Spec: ops-register audit-reports/2026-12-10/P5-P6-P7/DECISION-3-MEETINGS-ELECTIONS-SPEC.md.
