import { prisma } from '@/infra/database/postgres/prisma/client';

import type { LoadRoleRepository } from '@/domain/contracts/repositories';

export class PgRoleRepository implements LoadRoleRepository {
  async load({ name }: LoadRoleRepository.Input): Promise<LoadRoleRepository.Output> {
    const role = await prisma.role.findFirst({
      where: { name },
      include: { permissions: true },
    });
    if (!role) {
      return null;
    }
    return { ...role, permissions: role.permissions.map(({ name }) => name) };
  }
}
