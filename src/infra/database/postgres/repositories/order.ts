import { prisma } from '#/infra/database/postgres/prisma/client';

import type { SaveOrderRepository } from '#/domain/contracts/repositories';

export class PgOrderRepository implements SaveOrderRepository {
  async save({ address, ...rest }: SaveOrderRepository.Input): Promise<SaveOrderRepository.Output> {
    const addressData = await prisma.address.create({
      data: address,
    });
    const order = await prisma.order.create({
      data: {
        ...rest,
        addressId: addressData.id,
      },
    });
    return {
      id: order.id,
      products: order.products as any,
      value: Number(order.value),
      status: order.status,
    };
  }
}
