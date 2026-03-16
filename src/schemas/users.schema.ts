import * as zod from "zod";

export const createUserSchema = zod.object({
  body: zod.object({
    name: zod.string().min(3).max(35),
    email: zod.email().max(255),
    password: zod.string().min(8).max(120),
  }),
});

export const generateTokenSchema = zod.object({
  body: zod.object({
    email: zod.email().max(255),
    password: zod.string().min(8).max(120),
  }),
});
