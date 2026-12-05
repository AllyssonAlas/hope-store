import { prisma } from '#/infra/database/postgres/prisma/client';

import type { LoadBrandByNameRepository } from '#/domain/contracts/repositories';

export class PgBrandRepository implements LoadBrandByNameRepository {
  async loadByName(input: LoadBrandByNameRepository.Input): Promise<LoadBrandByNameRepository.Output> {
    const brand = await prisma.brand.findFirst({ where: input });
    return brand;
  }
}
