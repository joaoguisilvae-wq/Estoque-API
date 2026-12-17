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

      if (!userExists) {
        const message = "Credentials incorrect";
        this.errors.push(message);
        return res.status(400).send({ error: message });
      }

      const { passwordHash, ...login } = userExists;
      const passwordMatch = await bcrypt.compare(password, passwordHash);

      if (!passwordMatch) {
        const message = "Credentials incorrect";
        this.errors.push(message);
        return res.status(400).send({ error: message });
      }

      return res.send({ userExists: login });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Credentials incorrect";
      this.errors = [message];
      return res.code(500).send({ errors: this.errors });
    }
  }
}

export default new LoginController();
