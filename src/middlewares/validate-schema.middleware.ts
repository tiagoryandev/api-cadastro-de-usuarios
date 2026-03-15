import * as zod from "zod";

import type { NextFunction, Request, Response } from "express";

export function validateSchema(schema: Record<string, any>) {
  return async function (
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const data = await schema.parseAsync({
        body: request.body,
        params: request.params,
      });

      request.body = {
        ...request.body,
        ...data.body,
      };

      return next();
    } catch (error) {
      if (error instanceof zod.ZodError) {
        return response.status(400).json({
          success: false,
          message: "Corpo da requisição inválido.",
        });
      }

      return response.status(500).json({
        success: false,
        message: "Erro interno no servidor.",
      });
    }
  };
}
