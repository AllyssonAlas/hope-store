import { prisma } from '#/infra/database/postgres/prisma/client';

import { PgProductRepository } from '#/infra/database/postgres/repositories';

describe('PgProductRepository', () => {
  let sut: PgProductRepository;

  beforeEach(async () => {
    sut = new PgProductRepository();
  });

  afterEach(async () => {
    await prisma.product.deleteMany({});
    await prisma.brand.deleteMany({});
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('create', () => {
    it('Should create a product', async () => {
      await prisma.brand.create({
        data: {
          name: 'any_brand_name',
          description: 'any_brand_description',
        },
      });

      await sut.create({
        name: 'any_product_name',
        description: 'any_product_description',
        brand: 'any_brand_name',
        price: 10,
        quantity: 2,
      });

      const product = await prisma.product.findFirst({
        where: {
          name: 'any_product_name',
        },
      });

      expect(product?.id).toBeTruthy();
      expect(product?.name).toBe('any_product_name');
      expect(product?.description).toBe('any_product_description');
      expect(JSON.stringify(product?.price)).toBe(JSON.stringify('10'));
      expect(product?.quantity).toBe(2);
    });
  });

  describe('loadListById', () => {
    it('Should return a product list', async () => {
      const newDate = new Date();

      await prisma.brand.create({
        data: {
          name: 'any_brand_name',
          description: 'any_brand_description',
        },
      });

      await prisma.product.createMany({
        data: [
          {
            id: 'product_id_1',
            name: 'any_product_name',
            description: 'any_product_description',
            brandName: 'any_brand_name',
            price: 50,
            quantity: 10,
            createdAt: newDate,
            updatedAt: newDate,
          },
          {
            id: 'product_id_2',
            name: 'any_product_name',
            description: 'any_product_description',
            brandName: 'any_brand_name',
            price: 10,
            quantity: 50,
            createdAt: newDate,
            updatedAt: newDate,
          },
        ],
      });

      const productsList = await sut.loadListById({
        ids: ['product_id_1', 'product_id_2'],
      });

      expect(productsList).toEqual([
        {
          id: 'product_id_1',
          name: 'any_product_name',
          description: 'any_product_description',
          brand: 'any_brand_name',
          price: 50,
          quantity: 10,
          createdAt: newDate,
          updatedAt: newDate,
        },
        {
          id: 'product_id_2',
          name: 'any_product_name',
          description: 'any_product_description',
          brand: 'any_brand_name',
          price: 10,
          quantity: 50,
          createdAt: newDate,
          updatedAt: newDate,
        },
      ]);
      expect(productsList).toHaveLength(2);
    });

    it('Should return an empty product list', async () => {
      await prisma.brand.create({
        data: {
          name: 'any_brand_name',
          description: 'any_brand_description',
        },
      });

      await prisma.product.create({
        data: {
          id: 'product_id_1',
          name: 'any_product_name',
          description: 'any_product_description',
          brandName: 'any_brand_name',
          price: 50,
          quantity: 10,
        },
      });

      const productsList = await sut.loadListById({
        ids: ['product_id_2', 'product_id_3'],
      });

      expect(productsList).toEqual([]);
      expect(productsList).toHaveLength(0);
    });
  });

  describe('loadList', () => {
    it('Should return a product list', async () => {
      const newDate = new Date();

      await prisma.brand.create({
        data: {
          name: 'any_brand_name',
          description: 'any_brand_description',
        },
      });

      await prisma.product.createMany({
        data: [
          {
            id: 'product_id_1',
            name: 'any_product_name',
            description: 'any_product_description',
            brandName: 'any_brand_name',
            price: 50,
            quantity: 10,
            createdAt: newDate,
            updatedAt: newDate,
          },
          {
            id: 'product_id_2',
            name: 'any_product_name',
            description: 'any_product_description',
            brandName: 'any_brand_name',
            price: 10,
            quantity: 50,
            createdAt: newDate,
            updatedAt: newDate,
          },
        ],
      });

      const productsList = await sut.loadList();

      expect(productsList).toEqual([
        {
          id: 'product_id_1',
          name: 'any_product_name',
          description: 'any_product_description',
          brand: 'any_brand_name',
          price: 50,
          quantity: 10,
          createdAt: newDate,
          updatedAt: newDate,
        },
        {
          id: 'product_id_2',
          name: 'any_product_name',
          description: 'any_product_description',
          brand: 'any_brand_name',
          price: 10,
          quantity: 50,
          createdAt: newDate,
          updatedAt: newDate,
        },
      ]);
      expect(productsList).toHaveLength(2);
    });
  });
});
