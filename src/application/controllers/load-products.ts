import type { Product } from '#/domain/entities';
import type { LoadProductsListRepository } from '#/domain/contracts/repositories';
import { Controller } from '#/application/controllers';
import { type HttpResponse, noContent, ok } from '#/application/helpers';

type Model = Product[] | null;

export class LoadProductsController extends Controller {
  constructor(private readonly productRepository: LoadProductsListRepository) {
    super();
  }

  async perform(): Promise<HttpResponse<Model>> {
    const result = await this.productRepository.loadList();
    return result.length ? ok(result) : noContent();
  }
}
