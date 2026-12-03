import type { SaveOrderRepository } from '#/domain/contracts/repositories';
import { Order } from '#/domain/entities';

type Input = {
  userId: string;
};
type Output = {
  status: string;
  value: number;
};

export type CreateOrder = (input: Input) => Promise<Output>;
type Setup = (orderRepo: SaveOrderRepository) => CreateOrder;

export const setupCreateOrder: Setup = (orderRepo) => {
  return async (input) => {
    const order = new Order({ status: 'pending', ...input });
    const orderData = await orderRepo.save(order);
    return orderData;
  };
};
