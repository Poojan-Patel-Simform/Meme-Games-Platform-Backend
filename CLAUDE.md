# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Status

Freshly scaffolded NestJS 12 starter (only `AppModule`, `AppController`, `AppService` exist). The README is the stock Nest boilerplate and says nothing project-specific.

## Commands

- `npm run start:dev` — run with watch mode (`start`, `start:debug`, `start:prod` also exist; port is `PORT` or 3000)
- `npm run build` — `nest build` (deletes `dist/` first)
- `npm run lint` — `oxlint src/ test/` (config in `oxlint.json`; not ESLint)
- `npm run format` — Prettier (single quotes, trailing commas)
- `npm test` — Vitest unit tests (`**/*.spec.ts`)
- `npx vitest run src/app.controller.spec.ts` — single test file; add `-t "name"` for a single test
- `npm run test:e2e` — e2e tests (`**/*.e2e-spec.ts`, separate config `vitest.config.e2e.ts`, uses supertest)
- `npm run test:cov` — coverage via v8

## Architecture / gotchas

- **ESM project** (`"type": "module"`, `module: nodenext`). Relative imports must include the `.js` extension, e.g. `import { AppModule } from './app.module.js'` (see `src/main.ts`), even though the files are `.ts`.
- **Tests use Vitest, not Jest**, with `globals: true` and `vite-tsconfig-paths` for tsconfig path aliases. Unit specs live beside source (`src/*.spec.ts`); e2e specs live in `test/`.
- Decorators rely on `experimentalDecorators` + `emitDecoratorMetadata`; Vitest's default esbuild transform doesn't emit decorator metadata, so check how existing specs build their `Test.createTestingModule` setup if DI injection comes back `undefined`.
- `main.ts` uses top-level `await` for bootstrap.

## Agent skills

### Issue tracker

Issues and specs are local markdown files under `.scratch/<feature-slug>/`. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
