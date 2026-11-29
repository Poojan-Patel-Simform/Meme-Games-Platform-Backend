# 03: CI and coverage gate

**What to build:** Every PR and every push to `main` is gated by CI on Node 24: install, lint, format check, typecheck, unit tests with coverage, e2e tests, build. Coverage is enforced at 80% globally (lines, functions, branches, statements), excluding the entry file and module wiring files.

**Blocked by:** 01 (strict baseline)

**Status:** ready-for-agent

- [ ] Workflow triggers on pull requests and pushes to `main`
- [ ] All seven steps run in order, using `npm ci` and the pinned Node version
- [ ] Dropping coverage below 80% fails the coverage run locally and in CI
- [ ] Entry file and module wiring files are excluded from coverage
- [ ] Workflow passes on the current codebase
