import { prisma } from '#/infra/database/postgres/prisma/client';

import type { CreateProductRepository, LoadProductsListRepository } from '#/domain/contracts/repositories';

export class PgProductRepository implements CreateProductRepository, LoadProductsListRepository {
  async create({ brand, ...input }: CreateProductRepository.Input): Promise<void> {
    await prisma.product.create({
      data: {
        ...input,
        brand: { connect: { name: brand } },
      },
    });
  }

  async loadList({ ids }: LoadProductsListRepository.Input): Promise<LoadProductsListRepository.Output> {
    const products = await prisma.product.findMany({
      where: {
        id: { in: ids },
      },
    });
    const productsFormatted = products.map(({ brandName, price, ...product }) => ({
      ...product,
      brand: brandName,
      price: Number(price),
    }));
    return productsFormatted;
  }
}
