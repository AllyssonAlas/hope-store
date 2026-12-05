import { Product } from '#/domain/entities';
import type { LoadBrandByNameRepository, CreateProductRepository } from '#/domain/contracts/repositories';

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
    await brandRepo.loadByName({ name: input.brand });
    const product = new Product(input);
    await productRepo.create(product);
  };
};
