import type { RequestHandler } from 'express';

import type { Controller } from '#/application/controllers';

export const adaptExpressRoute = (controller: Controller): RequestHandler => {
  return async (req, res) => {
    const { data, statusCode } = await controller.handle({
      ...req.body,
      ...req.locals,
    });
    const json = [200, 204].includes(statusCode) ? data : { error: data.message };
    res.status(statusCode).json(json);
  };
};
