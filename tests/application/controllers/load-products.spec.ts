import { mock, type MockProxy } from 'jest-mock-extended';

import type { LoadProductsListRepository } from '#/domain/contracts/repositories';
import { LoadProductsController, Controller } from '#/application/controllers';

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
});
