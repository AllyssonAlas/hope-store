import request from 'supertest';
import { prisma } from '#/infra/database/postgres/prisma/client';

import { app } from '#/main/config/app';

import { mockAuthorizationToken } from '#/tests/main/mocks';

describe('Product Routes', () => {
  afterEach(async () => {
    await prisma.user.deleteMany({});
    await prisma.role.deleteMany({});
    await prisma.permission.deleteMany({});
    await prisma.product.deleteMany({});
    await prisma.brand.deleteMany({});
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('/POST /product/create', () => {
    it('Should return 204 on success', async () => {
      await prisma.brand.create({
        data: {
          name: 'any_brand_name',
          description: 'any_brand_description',
        },
      });

      const authorization = await mockAuthorizationToken('create_product');

      const { body, status } = await request(app).post('/api/product/create').set('authorization', authorization).send({
        name: 'any_product_name',
        description: 'any_product_description',
        brand: 'any_brand_name',
        price: 10.5,
        quantity: 50,
      });

      expect(status).toBe(204);
      expect(body).toEqual({});
    });

    it('Should return 401 on user unauthenticated', async () => {
      const { body, status } = await request(app).post('/api/product/create').send({
        name: 'any_product_name',
        description: 'any_product_description',
        brand: 'any_brand_name',
        price: 10.5,
        quantity: 50,
      });

      expect(status).toBe(401);
      expect(body).toEqual({ error: 'Unauthorized' });
    });
  });

  describe('/GET /products', () => {
    it('Should return 204 on success', async () => {
      const date = new Date();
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
            createdAt: date,
            updatedAt: date,
          },
          {
            id: 'product_id_2',
            name: 'any_product_name',
            description: 'any_product_description',
            brandName: 'any_brand_name',
            price: 10,
            quantity: 50,
            createdAt: date,
            updatedAt: date,
          },
        ],
      });

      const { body, status } = await request(app).get('/api/products');

      expect(status).toBe(200);
      expect(body).toEqual([
        {
          id: 'product_id_1',
          name: 'any_product_name',
          description: 'any_product_description',
          brand: 'any_brand_name',
          price: 50,
          quantity: 10,
          createdAt: date.toISOString(),
          updatedAt: date.toISOString(),
        },
        {
          id: 'product_id_2',
          name: 'any_product_name',
          description: 'any_product_description',
          brand: 'any_brand_name',
          price: 10,
          quantity: 50,
          createdAt: date.toISOString(),
          updatedAt: date.toISOString(),
        },
      ]);
    });
  });
});
