import { mock, type MockProxy } from 'jest-mock-extended';

import { Order } from '#/domain/entities';
import { setupCreateOrder, type CreateOrder } from '#/domain/usecases';
import type { SaveOrderRepository } from '#/domain/contracts/repositories';

describe('CreateProduct', () => {
  let sut: CreateOrder;
  let orderRepository: MockProxy<SaveOrderRepository>;
  let input: {
    userId: string;
    contact: string;
  };

  beforeAll(() => {
    input = {
      userId: 'any_user_id',
      contact: 'any_contact_@gmail.com',
    };
    orderRepository = mock();
    orderRepository.save.mockResolvedValue({
      id: 'any_order_id',
      status: 'pending',
      value: 0,
    });
  });

  beforeEach(() => {
    sut = setupCreateOrder(orderRepository);
  });

  it('Should call SaveOrderRepository with correct input', async () => {
    await sut(input);

    expect(orderRepository.save).toHaveBeenCalledWith(expect.any(Order));
    expect(orderRepository.save).toHaveBeenCalledTimes(1);
  });

  it('Should rethrow if SaveOrderRepository throws', async () => {
    orderRepository.save.mockRejectedValueOnce(new Error('save_order_repository_error'));

    const promise = sut(input);

    await expect(promise).rejects.toThrow(new Error('save_order_repository_error'));
  });

  it('Should return order data', async () => {
    const result = await sut(input);

    expect(result).toEqual({
      id: 'any_order_id',
      status: 'pending',
      value: 0,
    });
  });
});
