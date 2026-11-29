# 02: Git hooks

**What to build:** Commits and pushes are guarded locally. Hooks install automatically on `npm install`. Committing runs oxlint and Prettier on staged files only. Commit messages must follow Conventional Commits. Pushing runs the typecheck only.

**Blocked by:** 01 (strict baseline)

**Status:** ready-for-agent

- [ ] Fresh `npm install` installs the hooks with no manual step
- [ ] Pre-commit lints and formats staged files only, and blocks on lint errors
- [ ] A non-conventional commit message is rejected; a conventional one is accepted
- [ ] Pre-push runs the typecheck and blocks on type errors; it does not run tests or build
- [ ] Verified manually once for each hook (bad message rejected, clean commit passes)
