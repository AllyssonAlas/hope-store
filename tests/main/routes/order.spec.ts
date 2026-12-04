import request from 'supertest';
import { prisma } from '#/infra/database/postgres/prisma/client';

import { app } from '#/main/config/app';

import { mockAuthorizationToken } from '#/tests/main/mocks';

describe('Order Routes', () => {
  afterEach(async () => {
    await prisma.user.deleteMany({});
    await prisma.role.deleteMany({});
    await prisma.permission.deleteMany({});
    await prisma.order.deleteMany({});
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('/POST /order/create', () => {
    it('Should return 200 on success', async () => {
      const authorization = await mockAuthorizationToken('create_order');

      const { body, status } = await request(app).post('/api/order/create').set('authorization', authorization);

      expect(status).toBe(200);
      expect(body.id).toBeTruthy();
      expect(body.status).toBe('pending');
    });
  });
});
