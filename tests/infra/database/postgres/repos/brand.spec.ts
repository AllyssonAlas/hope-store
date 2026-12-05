import { PgBrandRepository } from '#/infra/database/postgres/repositories';

describe('PgBrandRepository', () => {
  let sut: PgBrandRepository;

  beforeEach(() => {
    sut = new PgBrandRepository();
  });

  describe('loadByName', () => {
    it('Should return return null if brand name is not found', async () => {
      const brand = await sut.loadByName({ name: 'any_brand_name' });

      expect(brand).toBeNull();
    });
  });
});
