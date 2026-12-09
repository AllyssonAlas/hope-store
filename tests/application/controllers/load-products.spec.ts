import { LoadProductsController, Controller } from '#/application/controllers';

describe('LoadProductsController', () => {
  let sut: LoadProductsController;

  beforeEach(() => {
    sut = new LoadProductsController();
  });

  it('Should extend controller', () => {
    expect(sut).toBeInstanceOf(Controller);
  });
});
