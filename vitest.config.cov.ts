import { defineConfig, mergeConfig } from 'vitest/config';
import base from './vitest.config.js';

// Coverage runs unit and e2e specs together so the thresholds reflect all code
// exercised by tests.
export default mergeConfig(
  base,
  defineConfig({
    test: { include: ['**/*.spec.ts', '**/*.e2e-spec.ts'] },
  }),
);
