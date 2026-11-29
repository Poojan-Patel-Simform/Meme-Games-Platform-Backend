Status: ready-for-agent

# Production-level project setup

## Problem Statement

The backend is a freshly scaffolded NestJS app. As a developer on the team, I have no automated guardrails: lint is minimal, TypeScript is loose, commits are unchecked, there is no CI, and the app has none of the runtime hardening (config validation, security headers, health check, structured logs, rate limiting, graceful shutdown) that a production service needs. Bad code, bad commit messages and misconfigured environments can reach `main` and production unnoticed.

## Solution

Establish a production-grade baseline before any product features are built: strict static analysis and typing, local git hooks that enforce quality and commit conventions, a CI pipeline that gates every PR, and a hardened runtime bootstrap with validated configuration. Product architecture (database, auth) is deliberately left for later.

## User Stories

1. As a developer, I want lint to run on staged files at commit time, so that style and correctness problems never enter history.
2. As a developer, I want Prettier to format staged files automatically, so that I never argue about formatting in review.
3. As a developer, I want type-aware lint rules (for example floating promises), so that async bugs are caught before runtime.
4. As a developer, I want commit messages validated against Conventional Commits, so that history is readable and changelogs can be generated.
5. As a developer, I want a pre-push typecheck, so that type errors are caught before CI.
6. As a developer, I want hooks installed automatically on `npm install`, so that no one has to remember setup steps.
7. As a developer, I want TypeScript `strict` mode and extra safety flags on from day one, so that null and index-access bugs are caught while the codebase is small.
8. As a reviewer, I want CI to run lint, format check, typecheck, unit tests, e2e tests and build on every PR, so that I can trust a green check.
9. As a maintainer, I want CI pinned to Node 24 LTS matching `.nvmrc` and `engines`, so that local and CI environments agree.
10. As a maintainer, I want a coverage threshold of 80% enforced, so that test coverage cannot silently erode.
11. As an operator, I want the app to refuse to start when environment variables are missing or invalid, so that misconfiguration fails fast with a clear message.
12. As a developer, I want a `.env.example` listing every validated variable, so that I can set up a local environment quickly.
13. As a developer, I want `.editorconfig`, so that any editor matches the Prettier style.
14. As an operator, I want a `/health` endpoint, so that load balancers and orchestrators can probe liveness and readiness.
15. As an operator, I want structured JSON logs with request context, so that logs are searchable in production.
16. As an operator, I want graceful shutdown on SIGTERM, so that in-flight requests finish during deploys.
17. As a security-minded maintainer, I want standard security headers via helmet, so that common web attacks are mitigated.
18. As a security-minded maintainer, I want CORS configured from environment, so that only approved origins can call the API.
19. As a maintainer, I want rate limiting on all routes, so that the platform resists abuse and scraping.
20. As an API consumer, I want invalid request bodies rejected with HTTP 400 and a clear error shape, so that I can fix my request.
21. As an API consumer, I want unknown request fields stripped or rejected, so that clients cannot inject unexpected data.
22. As an API consumer, I want rate-limited requests answered with HTTP 429, so that I know to back off.
23. As a developer, I want a single zod schema style for env and DTOs, so that I learn one validation approach.
24. As a developer, I want the app bootstrap in a reusable factory, so that tests exercise the same setup as production.

## Implementation Decisions

- **Linting**: keep oxlint (not ESLint). Add `oxlint-tsgolint` for type-aware rules and enable the correctness, suspicious and perf categories. Prettier stays (single quotes, trailing commas).
- **TypeScript**: enable `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`. Add a standalone typecheck script (`tsc --noEmit`).
- **Git hooks (Husky)**: `pre-commit` runs lint-staged (oxlint and Prettier on staged files); `commit-msg` runs commitlint with `@commitlint/config-conventional`; `pre-push` runs the typecheck only. Hooks install via the `prepare` script.
- **CI (GitHub Actions)**: triggers on pull requests and pushes to `main`. Steps: `npm ci`, lint, format check, typecheck, unit tests with coverage, e2e tests, build. Node 24 LTS; `.nvmrc` and `engines` pinned to 24.
- **Coverage**: Vitest v8 coverage with an 80% global threshold for lines, functions, branches and statements. Bootstrap entry and module wiring files are excluded.
- **Config**: `@nestjs/config` with a zod-validated env schema. The app fails at boot on invalid env. `.env.example` documents all variables.
- **Validation**: zod via `nestjs-zod` for DTOs and the global validation pipe, replacing the class-validator `ValidationPipe`. Unknown fields are stripped or rejected. This replaces the class-validator/class-transformer default and sidesteps decorator-metadata fragility under Vitest.
- **Runtime hardening**: helmet, environment-driven CORS, `@nestjs/terminus` health endpoint at `/health`, `nestjs-pino` structured logging, shutdown hooks enabled, `@nestjs/throttler` applied globally.
- **Bootstrap factory**: extract app creation and global setup from the entry file into a shared factory used by both the entry point and tests.
- **Housekeeping**: add `.editorconfig` and `.env.example`.
- **Candidate ADR**: zod over class-validator (hard to reverse, surprising, real trade-off). Offered to the user, not yet written.

## Testing Decisions

- A good test asserts external behavior only (status codes, headers, response bodies, startup success or failure), never internal wiring.
- **Seam 1, HTTP boundary**: supertest against an app built by the shared bootstrap factory, following the existing e2e pattern in `test/`. Covers `/health`, security headers, validation 400 with clean error body, unknown-field handling, and throttling 429.
- **Seam 2, env schema**: a pure unit test of the env parser (valid env yields typed config; missing or invalid values yield a descriptive error).
- Tooling (lint, commitlint, Husky, CI) is not automatically tested. It is verified once manually (for example a bad commit message is rejected) and then by CI on every PR.
- Prior art: the existing supertest e2e spec in `test/` and unit specs beside source.

## Out of Scope

- Database and ORM selection, auth, docker-compose (each gets its own grilling session and ADR).
- Docker image, Dockerfile and `.dockerignore`.
- Swagger/OpenAPI (deferred until real endpoints exist).
- Dependabot or Renovate.
- Pre-push test or build runs (build and e2e run in CI only).

## Further Notes

- No `GLOSSARY.md` exists yet; this spec introduces no domain terms. Terms such as meme, game and player are to be defined in later sessions.
- The linter was kept as oxlint although the original request said "eslint"; this was a deliberate, confirmed decision.
- Local Node is v25 (non-LTS); the project pins 24.
