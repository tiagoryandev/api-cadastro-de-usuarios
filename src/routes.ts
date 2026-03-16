import express from "express";

import { validateSchema } from "./middlewares/validate-schema.middleware";

import { createUserSchema, generateTokenSchema } from "./schemas/users.schema";

import { CreateUserController } from "./controllers/create-user.controller";
import { GenerateTokenController } from "./controllers/generate-token.controller";

const routes = express.Router();

const createUserController = new CreateUserController();
const generateTokenController = new GenerateTokenController();

routes.post(
  "/users",
  validateSchema(createUserSchema),
  createUserController.execute,
);

routes.post(
  "/users/token",
  validateSchema(generateTokenSchema),
  generateTokenController.execute,
);

export default routes;
