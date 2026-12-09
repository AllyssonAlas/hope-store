import type { LoadProductsListRepository } from '#/domain/contracts/repositories';
import { Controller } from '#/application/controllers';
import { type HttpResponse, noContent } from '#/application/helpers';

export class LoadProductsController extends Controller {
  constructor(private readonly productRepository: LoadProductsListRepository) {
    super();
  }

  async perform(): Promise<HttpResponse<null>> {
    await this.productRepository.loadList();
    return noContent();
  }
}
