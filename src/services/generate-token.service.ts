import { compareSync } from "bcryptjs";
import jwt from "jsonwebtoken";

import { prisma } from "../lib/prisma";

export interface GenerateTokenData {
  email: string;
  password: string;
}

export class GenerateTokenService {
  public async execute({ email, password }: GenerateTokenData) {
    const user = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    if (!user || !compareSync(password, user.password))
      return {
        statusCode: 401,
        success: false,
        message: "Email ou senha incorretos.",
      };

    const token = jwt.sign(
      {
        email: user.email,
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "7d",
        subject: user.id,
      },
    );

    return {
      statusCode: 200,
      success: true,
      message: "Token gerado com sucesso.",
      token,
    };
  }
}
