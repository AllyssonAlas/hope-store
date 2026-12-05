import { mock, type MockProxy } from 'jest-mock-extended';

import { Product } from '#/domain/entities';
import { setupCreateProduct, type CreateProduct } from '#/domain/usecases';
import type { LoadBrandByNameRepository, CreateProductRepository } from '#/domain/contracts/repositories';
import { BrandNotExistsError } from '#/domain/errors';

describe('CreateProduct', () => {
  let sut: CreateProduct;
  let brandRepository: MockProxy<LoadBrandByNameRepository>;
  let productRepository: MockProxy<CreateProductRepository>;
  let input: {
    name: string;
    description: string;
    brand: string;
    price: number;
    quantity: number;
  };

  beforeAll(() => {
    brandRepository = mock();
    brandRepository.loadByName.mockResolvedValue({
      id: 'any_brand_id',
      name: 'any_brand_name',
      description: 'any_brand_description',
    });
    productRepository = mock();
    input = {
      name: 'any_product_name',
      description: 'any_product_description',
      brand: 'any_brand_name',
      price: 10,
      quantity: 2,
    };
  });

  beforeEach(() => {
    sut = setupCreateProduct(brandRepository, productRepository);
  });

  it('Should call LoadBrandByNameRepository with correct input', async () => {
    await sut(input);

    expect(brandRepository.loadByName).toHaveBeenCalledWith({ name: input.brand });
    expect(brandRepository.loadByName).toHaveBeenCalledTimes(1);
  });

  it('Should rethrow if LoadBrandByNameRepository throws', async () => {
    brandRepository.loadByName.mockRejectedValueOnce(new Error('load_brand_by_name_repository_error'));

    const promise = sut(input);

    await expect(promise).rejects.toThrow('load_brand_by_name_repository_error');
  });

  it('Should throw BrandNameAlreadyExistsError if LoadBrandByNameRepository returns a brand', async () => {
    brandRepository.loadByName.mockResolvedValueOnce(null);

    const promise = sut(input);

    await expect(promise).rejects.toThrow(new BrandNotExistsError());
  });

  it('Should call CreateProductRepository with correct input', async () => {
    await sut(input);

    expect(productRepository.create).toHaveBeenCalledWith(expect.any(Product));
    expect(productRepository.create).toHaveBeenCalledTimes(1);
  });

  it('Should rethrow if CreateProductRepository throws', async () => {
    productRepository.create.mockRejectedValueOnce(new Error('create_product_repository_error'));

    const promise = sut(input);

    await expect(promise).rejects.toThrow(new Error('create_product_repository_error'));
  });
});
