import { prisma } from '@/infra/database/postgres/prisma/client';

import type { LoadUserRepository, SaveUserRepository } from '@/domain/contracts/repositories';

export class PgUserRepository implements LoadUserRepository, SaveUserRepository {
  async load({ email }: LoadUserRepository.Input): Promise<LoadUserRepository.Output> {
    const user = await prisma.user.findFirst({
      where: {
        email,
      },
    });
    return user;
  }

  async save(input: SaveUserRepository.Input): Promise<SaveUserRepository.Output> {
    await prisma.user.create({
      data: input,
    });
  }
}
