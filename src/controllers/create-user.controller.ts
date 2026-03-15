import { Request, Response } from "express";

import {
  CreateUserData,
  CreateUserService,
} from "../services/create-user.service";

export class CreateUserController {
  public async execute(request: Request, response: Response) {
    const { name, email, password }: CreateUserData = request.body;

    const createUserService = new CreateUserService();

    const { statusCode, ...result } = await createUserService.execute({
      name,
      email,
      password,
    });

    return response.status(statusCode).json(result);
  }
}
