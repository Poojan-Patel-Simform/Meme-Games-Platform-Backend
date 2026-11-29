# 04: Bootstrap factory and validated configuration

**What to build:** The app boots through a shared factory used by both the entry point and tests, and refuses to start when environment variables are missing or invalid. Configuration comes from `@nestjs/config` with a zod-validated schema (see ADR 0001). `.env.example` documents every variable.

**Blocked by:** 01 (strict baseline)

**Status:** ready-for-agent

- [ ] Entry point delegates app creation and global setup to a shared factory; behaviour unchanged
- [ ] Existing e2e test builds its app through the same factory
- [ ] Valid env yields typed config; missing or invalid values fail boot with a descriptive message
- [ ] Unit tests cover the env parser (valid, missing, invalid)
- [ ] `.env.example` lists every validated variable
