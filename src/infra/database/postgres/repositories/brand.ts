import type { LoadBrandByNameRepository } from '#/domain/contracts/repositories';

export class PgBrandRepository implements LoadBrandByNameRepository {
  async loadByName(input: LoadBrandByNameRepository.Input): Promise<LoadBrandByNameRepository.Output> {
    return null;
  }
}
