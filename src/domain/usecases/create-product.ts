import { Product } from '#/domain/entities';
import type { LoadBrandByNameRepository, CreateProductRepository } from '#/domain/contracts/repositories';
import { BrandNotExistsError } from '#/domain/errors';

type Input = {
  name: string;
  description: string;
  price: number;
  brand: string;
  quantity: number;
};
export type CreateProduct = (input: Input) => Promise<void>;
type Setup = (brandRepo: LoadBrandByNameRepository, productRepo: CreateProductRepository) => CreateProduct;

export const setupCreateProduct: Setup = (brandRepo, productRepo) => {
  return async (input) => {
    const brand = await brandRepo.loadByName({ name: input.brand });
    if (!brand) {
      throw new BrandNotExistsError();
    }
    const product = new Product(input);
    await productRepo.create(product);
  };
};
