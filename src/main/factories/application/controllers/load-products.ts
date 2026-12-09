import { LoadProductsController } from '#/application/controllers';
import { makePgProductRepo } from '#/main/factories/infra/repositories/postgres';

export const makeLoadProductsController = (): LoadProductsController => {
  return new LoadProductsController(makePgProductRepo());
};
