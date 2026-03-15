import { hashSync } from "bcryptjs";

import { prisma } from "../lib/prisma";

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
}

export class CreateUserService {
  public async execute({ name, email, password }: CreateUserData) {
    const emailExists = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (emailExists) {
      return {
        success: false,
        statusCode: 409,
        message: "E-mail já existente.",
      };
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashSync(password, 8),
      },
    });

    return {
      success: true,
      statusCode: 201,
      message: "Usuário criado com sucesso.",
    };
  }
}
