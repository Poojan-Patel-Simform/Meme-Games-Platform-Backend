import { parseEnv } from './env.js';

describe('parseEnv', () => {
  it('returns typed config for a valid environment', () => {
    const env = parseEnv({
      NODE_ENV: 'production',
      PORT: '4000',
      CORS_ORIGINS: 'https://a.example,https://b.example',
      THROTTLE_TTL_MS: '30000',
      THROTTLE_LIMIT: '50',
    });

    expect(env).toEqual({
      NODE_ENV: 'production',
      PORT: 4000,
      CORS_ORIGINS: ['https://a.example', 'https://b.example'],
      THROTTLE_TTL_MS: 30000,
      THROTTLE_LIMIT: 50,
    });
  });

  it('applies defaults when optional variables are missing', () => {
    const env = parseEnv({});

    expect(env.NODE_ENV).toBe('development');
    expect(env.PORT).toBe(3000);
    expect(env.CORS_ORIGINS).toEqual([]);
    expect(env.THROTTLE_LIMIT).toBe(100);
  });

  it('fails with a descriptive message for invalid values', () => {
    expect(() => parseEnv({ PORT: 'abc', NODE_ENV: 'staging' })).toThrow(
      /Invalid environment configuration/,
    );
    expect(() => parseEnv({ PORT: 'abc', NODE_ENV: 'staging' })).toThrow(
      /PORT/,
    );
    expect(() => parseEnv({ PORT: 'abc', NODE_ENV: 'staging' })).toThrow(
      /NODE_ENV/,
    );
  });
});
