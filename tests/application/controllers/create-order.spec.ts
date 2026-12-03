import { CreateOrderController, Controller } from '#/application/controllers';

describe('CreateOrderController', () => {
  let sut: CreateOrderController;
  let createOrder: jest.Mock;
  let request: {
    userId: string;
  };

  beforeAll(() => {
    createOrder = jest.fn().mockResolvedValue({
      status: 'pending',
      value: 0,
    });
    request = {
      userId: 'any_user_id',
    };
  });

  beforeEach(() => {
    sut = new CreateOrderController(createOrder);
  });

  it('Should extend controller', () => {
    expect(sut).toBeInstanceOf(Controller);
  });

  it('Should call CreateOrder with correct input', async () => {
    await sut.handle(request);

    expect(createOrder).toHaveBeenCalledWith({
      userId: 'any_user_id',
    });
    expect(createOrder).toHaveBeenCalledTimes(1);
  });

  it('Should return 200 on success', async () => {
    const response = await sut.handle(request);

    expect(response).toEqual({
      data: {
        status: 'pending',
        value: 0,
      },
      statusCode: 200,
    });
  });
});
