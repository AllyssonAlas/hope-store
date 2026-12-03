import { Order } from '#/domain/entities';

describe('Order', () => {
  let orderData: any;

  beforeAll(() => {
    orderData = {
      userId: 'any_user_id',
      status: 'pending',
    };
  });

  it('Should create an order with value', () => {
    const sut = new Order({ ...orderData, value: 50 });

    expect(sut).toEqual({
      userId: 'any_user_id',
      status: 'pending',
      value: 50,
    });
  });

  it('Should create an order without value', () => {
    const sut = new Order(orderData);

    expect(sut).toEqual({
      userId: 'any_user_id',
      status: 'pending',
      value: 0,
    });
  });
});
