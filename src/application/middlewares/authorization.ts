import type { Authorization as Authorize } from '@/domain/usecases';
import { unauthorized, forbidden, type HttpResponse, ok } from '@/application/helpers';
import type { Middleware } from '@/application/middlewares';
import { RequiredStringValidator } from '@/application/validation';

type HttpRequest = {
  authorization: string;
};

export class AuthorizationMiddleware implements Middleware {
  constructor(
    private readonly authorize: Authorize,
    private readonly requiredPermission: string,
  ) {}

  async handle({ authorization }: HttpRequest): Promise<HttpResponse> {
    try {
      if (this.validate({ authorization })) {
        return unauthorized();
      }
      const { userId } = await this.authorize({
        token: authorization,
        requiredPermission: this.requiredPermission,
      });
      return ok({ userId });
    } catch {
      return forbidden();
    }
  }

  private validate({ authorization }: HttpRequest): boolean {
    const error = new RequiredStringValidator(authorization, 'authorization').validate();
    return !!error;
  }
}
