import { setupCreateOrder, type CreateOrder } from '#/domain/usecases';
import { makePgOrderRepo } from '#/main/factories/infra/repositories/postgres';

export const makeCreateOrderUsecase = (): CreateOrder => {
  return setupCreateOrder(makePgOrderRepo());
};
