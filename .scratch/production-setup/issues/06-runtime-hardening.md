# 06: Runtime hardening (health, logging, shutdown, rate limiting)

**What to build:** Operators can probe, observe and safely deploy the service. `/health` reports status via terminus, requests produce structured pino logs with request context, SIGTERM triggers graceful shutdown, and a global throttler answers over-limit requests with 429. Throttle limits are env-configurable.

**Blocked by:** 04 (bootstrap factory and validated configuration)

**Status:** ready-for-agent

- [ ] `/health` returns healthy status; an e2e test covers it
- [ ] Logs are structured JSON including request context
- [ ] Shutdown hooks are enabled so in-flight requests finish on SIGTERM
- [ ] Exceeding the throttle limit returns 429; an e2e test covers it
- [ ] Throttle limits are set via validated env vars and listed in `.env.example`
