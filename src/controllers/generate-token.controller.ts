import { Request, Response } from "express";

import {
  GenerateTokenData,
  GenerateTokenService,
} from "../services/generate-token.service";

export class GenerateTokenController {
  public async execute(request: Request, response: Response) {
    const { email, password }: GenerateTokenData = request.body;

    const generateTokenService = new GenerateTokenService();

    const { statusCode, ...result } = await generateTokenService.execute({
      email,
      password,
    });

    return response.status(statusCode).json(result);
  }
}
