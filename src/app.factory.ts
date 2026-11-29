import { NestFactory } from '@nestjs/core';
import type { INestApplication } from '@nestjs/common';
import { AppModule } from './app.module.js';

/**
 * Builds the application with all global setup applied. Shared by the entry
 * point and the e2e tests so both exercise the same configuration.
 */
export async function createApp(): Promise<INestApplication> {
  const app = await NestFactory.create(AppModule, { abortOnError: false });
  return app;
}
