import type { CreateOrder } from '#/domain/usecases';
import { Controller } from '#/application/controllers';
import { type HttpResponse, ok } from '#/application/helpers';

type HttpRequest = {
  userId: string;
};

type Model =
  | {
      status: string;
      value: number;
    }
  | Error;

export class CreateOrderController extends Controller {
  constructor(private readonly createOrder: CreateOrder) {
    super();
  }

  async perform(httpRequest: HttpRequest): Promise<HttpResponse<Model>> {
    const result = await this.createOrder(httpRequest);
    return ok(result);
  }
}
