import { prisma } from '#/infra/database/postgres/prisma/client';

import { PgOrderRepository } from '#/infra/database/postgres/repositories';

describe('PgProductRepository', () => {
  let sut: PgOrderRepository;

  beforeEach(async () => {
    sut = new PgOrderRepository();
  });

  afterEach(async () => {
    await prisma.user.deleteMany({});
    await prisma.permission.deleteMany({});
    await prisma.role.deleteMany({});
    await prisma.order.deleteMany({});
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('save', () => {
    it('Should save an order', async () => {
      await prisma.role.create({
        data: {
          id: 'any_role_id',
          name: 'any_role_name',
          permissions: {
            create: [{ name: 'any_permission_1' }, { name: 'any_permission_2' }],
          },
        },
      });
      await prisma.user.create({
        data: {
          id: 'any_user_id',
          name: 'any_name',
          email: 'any_existing_email@mail.com',
          password: 'any_password',
          role: 'any_role_name',
        },
      });

      const order = await sut.save({
        userId: 'any_user_id',
        status: 'pending',
        value: 0,
      });

      expect(order.id).toBeTruthy();
      expect(order.status).toBe('pending');
      expect(order.value).toBe(0);
    });
  });
});
