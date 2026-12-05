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
});
