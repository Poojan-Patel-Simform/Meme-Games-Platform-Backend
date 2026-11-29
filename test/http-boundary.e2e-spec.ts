import { Body, Controller, Post, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

class EchoDto extends createZodDto(z.object({ name: z.string().min(1) })) {}

@Controller('echo')
class EchoController {
  @Post()
  echo(@Body() body: EchoDto) {
    return body;
  }
}

describe('HTTP boundary (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    process.env.CORS_ORIGINS = 'https://allowed.example';
    vi.resetModules();
    const { AppModule } = await import('./../src/app.module.js');
    const { configureApp } = await import('./../src/app.factory.js');
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
      controllers: [EchoController],
    }).compile();
    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
    delete process.env.CORS_ORIGINS;
  });

  it('rejects an invalid body with 400 and a clear error shape', async () => {
    const res = await request(app.getHttpServer())
      .post('/echo')
      .send({ name: '' })
      .expect(400);

    expect(res.body).toMatchObject({ statusCode: 400 });
    expect(res.body.message).toBeDefined();
  });

  it('strips unknown fields', async () => {
    const res = await request(app.getHttpServer())
      .post('/echo')
      .send({ name: 'x', admin: true })
      .expect(201);

    expect(res.body).toEqual({ name: 'x' });
  });

  it('sends helmet security headers', async () => {
    const res = await request(app.getHttpServer()).get('/').expect(200);

    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });

  it('grants CORS to an allowed origin only', async () => {
    const allowed = await request(app.getHttpServer())
      .get('/')
      .set('Origin', 'https://allowed.example');
    const denied = await request(app.getHttpServer())
      .get('/')
      .set('Origin', 'https://evil.example');

    expect(allowed.headers['access-control-allow-origin']).toBe(
      'https://allowed.example',
    );
    expect(denied.headers['access-control-allow-origin']).toBeUndefined();
  });
});
