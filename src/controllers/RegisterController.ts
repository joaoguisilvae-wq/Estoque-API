import type { FastifyReply, FastifyRequest } from "fastify";
import type { z } from "zod";
import { loginModel } from "../models/LoginModel.ts";
import { prisma } from "../prisma.ts";
import bcrypt from "bcryptjs";

const updateloginSchema = loginModel.omit({ id: true });

class LoginController {
  errors: string[] = [];

  private data({ email, password }: z.infer<typeof updateloginSchema>) {
    return {
      email,
      password,
    };
  }

  async create(req: FastifyRequest, res: FastifyReply) {
    try {
      const result = updateloginSchema.safeParse(req.body);
      if (!result.success) {
        return res.code(400).send({ errors: result.error.issues });
      }
      const { email, password } = this.data(result.data);

      const userExists = await prisma.login.findUnique({ where: { email } });

      if (userExists) {
        const message = "User already exists";
        this.errors.push(message);
        return res.status(400).send({ error: message });
      }

      const passwordHash = await bcrypt.hash(password, 8);
      const user = await prisma.login.create({
        data: { email, passwordHash },
        omit: { passwordHash: true },
      });

      return res.send({ user });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error registering user";
      this.errors = [message];
      return res.code(500).send({ errors: this.errors });
    }
  }
}

export default new LoginController();
