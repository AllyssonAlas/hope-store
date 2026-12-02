import { type Express, Router } from 'express';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

export const setupRoutes = (app: Express): void => {
  const router = Router();
  readdirSync(join(import.meta.dirname, '../routes'))
    .filter((file) => !file.endsWith('map'))
    .map(async (file) => {
      (await import(`../routes/${file}`)).default(router);
    });
  app.use('/api', router);
};
