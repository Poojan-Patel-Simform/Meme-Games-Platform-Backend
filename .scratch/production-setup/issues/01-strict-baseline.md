# 01: Strict baseline

**What to build:** A developer can run lint, typecheck and tests against a strictly typed, type-aware-linted codebase on a pinned Node 24 toolchain. Strict TypeScript flags (`strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`) are on and existing code is fixed. oxlint runs type-aware (via `oxlint-tsgolint`) with the correctness, suspicious and perf categories enabled. A standalone typecheck script exists. `.editorconfig` is added, and Node 24 is pinned via `.nvmrc` and `engines`.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Strict flags enabled; `npm run build` passes
- [ ] A typecheck script runs `tsc --noEmit` cleanly
- [ ] `npm run lint` runs type-aware rules and passes (floating promises flagged)
- [ ] `.editorconfig` present and consistent with Prettier settings
- [ ] `.nvmrc` and `engines` pin Node 24
- [ ] Existing unit and e2e tests still pass
