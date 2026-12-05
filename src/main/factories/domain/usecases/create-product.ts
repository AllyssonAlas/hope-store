import { setupCreateProduct, type CreateProduct } from '#/domain/usecases';
import { makePgBrandRepo, makePgProductRepo } from '#/main/factories/infra/repositories/postgres';

export const makeCreateProductUsecase = (): CreateProduct => {
  return setupCreateProduct(makePgBrandRepo(), makePgProductRepo());
};
