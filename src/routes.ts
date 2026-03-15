import express from "express";

import { validateSchema } from "./middlewares/validate-schema.middleware";

import { createUserSchema } from "./schemas/create-user.schema";

import { CreateUserController } from "./controllers/create-user.controller";

const routes = express.Router();

const createUserController = new CreateUserController();

routes.post(
  "/users",
  validateSchema(createUserSchema),
  createUserController.execute,
);

export default routes;
