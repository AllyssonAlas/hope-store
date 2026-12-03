import { prisma } from '#/infra/database/postgres/prisma/client';

import type { SaveOrderRepository } from '#/domain/contracts/repositories';

export class PgOrderRepository implements SaveOrderRepository {
  async save(input: SaveOrderRepository.Input): Promise<SaveOrderRepository.Output> {
    const order = await prisma.order.create({
      data: input,
    });
    return {
      id: order.id,
      value: Number(order.value),
      status: order.status,
    };
  }
}
