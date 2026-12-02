import { Product } from '#/domain/entities';
import type { CreateProductRepository } from '#/domain/contracts/repositories';

type Input = {
  name: string;
  description: string;
  price: number;
  quantity: number;
};
export type CreateProduct = (input: Input) => Promise<void>;
type Setup = (productRepo: CreateProductRepository) => CreateProduct;

export const setupCreateProduct: Setup = (productRepo) => {
  return async (input) => {
    const product = new Product(input);
    await productRepo.create(product);
  };
};
