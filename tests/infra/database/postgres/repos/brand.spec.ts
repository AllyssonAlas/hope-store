import { prisma } from '#/infra/database/postgres/prisma/client';

import { PgBrandRepository } from '#/infra/database/postgres/repositories';

describe('PgBrandRepository', () => {
  let sut: PgBrandRepository;

  beforeEach(() => {
    sut = new PgBrandRepository();
  });

  afterEach(async () => {
    await prisma.brand.deleteMany({});
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('loadByName', () => {
    it('Should return return null if brand name is not found', async () => {
      const brand = await sut.loadByName({ name: 'any_brand_name' });

      expect(brand).toBeNull();
    });

    it('Should return a brand by name', async () => {
      await prisma.brand.create({
        data: {
          id: 'any_brand_id',
          name: 'any_brand_name',
          description: 'any_brand_description',
        },
      });

      const brand = await sut.loadByName({ name: 'any_brand_name' });

      expect(brand?.id).toBe('any_brand_id');
      expect(brand?.name).toBe('any_brand_name');
      expect(brand?.description).toBe('any_brand_description');
    });
  });
});
