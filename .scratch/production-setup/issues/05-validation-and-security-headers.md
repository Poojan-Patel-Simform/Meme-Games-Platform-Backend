# 05: Request validation and security headers

**What to build:** API consumers get clean 400 responses for invalid input, and every response carries standard security headers. `nestjs-zod` is the global validation pipe (replacing class-validator, per ADR 0001), unknown fields are handled, helmet is on, and CORS is driven by environment configuration.

**Blocked by:** 04 (bootstrap factory and validated configuration)

**Status:** ready-for-agent

- [ ] An invalid request body returns 400 with a clear, consistent error shape
- [ ] Unknown request fields are stripped or rejected, as decided in the ticket
- [ ] Responses include helmet security headers
- [ ] Allowed origins come from env; a disallowed origin is not granted CORS access
- [ ] E2E tests through the app factory cover each behaviour above
