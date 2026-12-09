import type { LoadProductsListRepository } from '#/domain/contracts/repositories';
import { Controller } from '#/application/controllers';

export class LoadProductsController extends Controller {
  constructor(private readonly productRepository: LoadProductsListRepository) {
    super();
  }

  async perform(): Promise<any> {
    await this.productRepository.loadList();
  }
}
