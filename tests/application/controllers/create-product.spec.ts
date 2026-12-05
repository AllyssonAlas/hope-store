import { CreateProductController, Controller } from '#/application/controllers';
import {
  RequiredStringValidator,
  RequiredMinLengthValidator,
  RequiredNumberValidator,
  RequiredMinValueValidator,
  RequiredIntegerValidator,
} from '#/application/validation';
import { BrandNotExistsError } from '#/domain/errors';
import { ForbiddenError } from '#/application/errors';

describe('CreateProductController', () => {
  let sut: CreateProductController;
  let createProduct: jest.Mock;
  let request: {
    name: string;
    description: string;
    brand: string;
    price: number;
    quantity: number;
  };

  beforeAll(() => {
    createProduct = jest.fn();
    request = {
      name: 'any_product_name',
      description: 'any_product_description',
      brand: 'any_brand_name',
      price: 10.5,
      quantity: 50,
    };
  });

  beforeEach(() => {
    sut = new CreateProductController(createProduct);
  });

  it('Should extend controller', () => {
    expect(sut).toBeInstanceOf(Controller);
  });

  it('Should build validators correctly', () => {
    const validators = sut.buildValidators(request);

    expect(validators).toEqual([
      new RequiredStringValidator(request.name, 'name'),
      new RequiredStringValidator(request.description, 'description'),
      new RequiredMinLengthValidator(10, request.description, 'description'),
      new RequiredStringValidator(request.brand, 'brand'),
      new RequiredNumberValidator(request.price, 'price'),
      new RequiredIntegerValidator(request.quantity, 'quantity'),
      new RequiredMinValueValidator(1, request.quantity, 'quantity'),
    ]);
  });

  it('Should call CreateUser with correct input', async () => {
    await sut.handle(request);

    expect(createProduct).toHaveBeenCalledWith({
      name: 'any_product_name',
      description: 'any_product_description',
      brand: 'any_brand_name',
      price: 10.5,
      quantity: 50,
    });
    expect(createProduct).toHaveBeenCalledTimes(1);
  });

  it('Should return 403 if CreateUser throws BrandNotExistsError', async () => {
    createProduct.mockRejectedValueOnce(new BrandNotExistsError());

    const response = await sut.handle(request);

    expect(response).toEqual({
      data: new ForbiddenError(),
      statusCode: 403,
    });
  });

  it('Should return 204 on success', async () => {
    const response = await sut.handle(request);

    expect(response).toEqual({
      data: null,
      statusCode: 204,
    });
  });
});
