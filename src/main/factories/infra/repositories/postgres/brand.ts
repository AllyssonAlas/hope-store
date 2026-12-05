import { PgBrandRepository } from '#/infra/database/postgres/repositories';

export const makePgBrandRepo = (): PgBrandRepository => {
  return new PgBrandRepository();
};
