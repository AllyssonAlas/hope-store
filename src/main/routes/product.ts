import type { Router } from 'express';
import { makeCreateProductController, makeLoadProductsController } from '#/main/factories/application/controllers';
import { makeAuthorizationMiddleware } from '#/main/factories/application/middlewares';
import { adaptExpressRoute as adaptRoute, adaptExpressMiddleware as adaptMiddleware } from '#/main/adapters';

export default (router: Router): void => {
  router.post(
    '/product/create',
    adaptMiddleware(makeAuthorizationMiddleware('create_product')),
    adaptRoute(makeCreateProductController()),
  );
  router.get('/products', adaptRoute(makeLoadProductsController()));
};
