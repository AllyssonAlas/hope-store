import { mock, type MockProxy } from 'jest-mock-extended';

import type { LoadProductsListRepository } from '#/domain/contracts/repositories';
import { LoadProductsController, Controller } from '#/application/controllers';
import { ServerError } from '#/application/errors';

describe('LoadProductsController', () => {
  let sut: LoadProductsController;
  let productRepository: MockProxy<LoadProductsListRepository>;

  beforeAll(() => {
    productRepository = mock();
  });

  beforeEach(() => {
    sut = new LoadProductsController(productRepository);
  });

  it('Should extend controller', () => {
    expect(sut).toBeInstanceOf(Controller);
  });

  it('Should call LoadProductsListRepository once', async () => {
    await sut.handle(null);

    expect(productRepository.loadList).toHaveBeenCalledTimes(1);
  });

  it('Should rethrow if LoadProductsListRepository throws', async () => {
    productRepository.loadList.mockRejectedValueOnce(new Error('product_repository_error'));

    const response = await sut.handle(null);

    expect(response).toEqual({
      data: new ServerError(),
      statusCode: 500,
    });
  });

  it('Should return 204 if LoadProductsListRepository returns empty list', async () => {
    productRepository.loadList.mockResolvedValueOnce([]);

    const response = await sut.handle(null);

    expect(response).toEqual({
      data: null,
      statusCode: 204,
    });
  });
});
