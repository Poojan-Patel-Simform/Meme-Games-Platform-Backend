import type { INestApplication } from '@nestjs/common';
import request from 'supertest';

describe('Runtime hardening (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    process.env.THROTTLE_LIMIT = '3';
    process.env.THROTTLE_TTL_MS = '60000';
    vi.resetModules();
    const { createApp } = await import('./../src/app.factory.js');
    app = await createApp();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
    delete process.env.THROTTLE_LIMIT;
    delete process.env.THROTTLE_TTL_MS;
  });

  it('/health reports ok', async () => {
    const res = await request(app.getHttpServer()).get('/health').expect(200);

    expect(res.body.status).toBe('ok');
  });

  it('answers 429 once the throttle limit is exceeded', async () => {
    const server = app.getHttpServer();
    for (let i = 0; i < 3; i++) {
      await request(server).get('/').expect(200);
    }

    await request(server).get('/').expect(429);
  });

  it('never throttles /health probes', async () => {
    const server = app.getHttpServer();
    for (let i = 0; i < 6; i++) {
      await request(server).get('/health').expect(200);
    }
  });
});
