import { prisma } from '#/infra/database/postgres/prisma/client';

import type {
  CreateProductRepository,
  LoadProductsListByIdRepository,
  LoadProductsListRepository,
} from '#/domain/contracts/repositories';

export class PgProductRepository
  implements CreateProductRepository, LoadProductsListByIdRepository, LoadProductsListRepository
{
  async create({ brand, ...input }: CreateProductRepository.Input): Promise<void> {
    await prisma.product.create({
      data: {
        ...input,
        brand: { connect: { name: brand } },
      },
    });
  }

  async loadListById({ ids }: LoadProductsListByIdRepository.Input): Promise<LoadProductsListByIdRepository.Output> {
    const products = await prisma.product.findMany({
      where: {
        id: { in: ids },
      },
    });
    const productsFormatted = products.map(({ createdAt, updatedAt, brandName, price, ...product }) => ({
      ...product,
      brand: brandName,
      price: Number(price),
    }));
    return productsFormatted;
  }

  async loadList(): Promise<LoadProductsListRepository.Output> {
    const products = await prisma.product.findMany();
    const productsFormatted = products.map(({ createdAt, updatedAt, brandName, price, ...product }) => ({
      ...product,
      brand: brandName,
      price: Number(price),
    }));
    return productsFormatted;
  }
}
