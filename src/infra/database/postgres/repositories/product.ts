import { prisma } from '@/infra/database/postgres/prisma/client';

import type { CreateProductRepository, LoadProductsListRepository } from '@/domain/contracts/repositories';

export class PgProductRepository implements CreateProductRepository, LoadProductsListRepository {
  async create(input: CreateProductRepository.Input): Promise<void> {
    await prisma.product.create({ data: input });
  }

  async loadList({ ids }: LoadProductsListRepository.Input): Promise<LoadProductsListRepository.Output> {
    const products = await prisma.product.findMany({
      where: {
        id: { in: ids },
      },
    });
    const productsFormatted = products.map((product) => ({
      ...product,
      price: Number(product.price),
    }));
    return productsFormatted;
  }
}
