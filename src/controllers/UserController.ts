import type { FastifyReply, FastifyRequest } from "fastify";
import type { z } from "zod";
import { userModel } from "../models/UserModel.ts";
import { prisma } from "../prisma.ts";

const updateUserSchema = userModel.omit({ id: true });

class UserController {
  errors: string[] = [];

  private data({
    name,
    email,
    foto,
    telefone,
  }: z.infer<typeof updateUserSchema>) {
    return {
      nome: name,
      email,
      ...(foto !== undefined && { foto }),
      ...(telefone !== undefined && { telefone }),
    };
  }

  async index(req: FastifyRequest, res: FastifyReply) {
    try {
      const users = await prisma.users.findMany();

      if (users.length === 0) {
        const message = "Users not found";
        this.errors.push(message);
        console.log(this.errors);
        return res.code(404).send({ error: message });
      }

      return res.send(users);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error listing users";
      this.errors = [message];
      return res.code(500).send({ errors: this.errors });
    }
  }

  async show(req: FastifyRequest, res: FastifyReply) {
    try {
      const { id } = req.params as { id: number };

      if (!id) {
        const message = "ID is required";
        this.errors.push(message);
        return res.code(400).send({ error: message });
      }

      const user = await prisma.users.findUnique({ where: { id } });

      if (!user) {
        const message = "User not found";
        this.errors.push(message);
        return res.code(404).send({ error: message });
      }

      return res.send(user);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error founding user";
      this.errors = [message];
      return res.code(500).send({ errors: this.errors });
    }
  }

  async delete(req: FastifyRequest, res: FastifyReply) {
    try {
      const { id } = req.params as { id: number };

      if (!id) {
        const message = "ID is required";
        this.errors.push(message);
        return res.code(400).send({ error: message });
      }

      const user = await prisma.users.findUnique({ where: { id } });

      if (!user) {
        const message = "User not found";
        this.errors.push(message);
        return res.code(404).send({ error: message });
      }

      await prisma.users.delete({ where: { id } });

      return res.send({ message: "User deleted successfully" });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error deleting user";
      this.errors = [message];
      return res.code(500).send({ errors: this.errors });
    }
  }

  async update(req: FastifyRequest, res: FastifyReply) {
    try {
      const { id } = req.params as { id: number };

      if (!id) {
        const message = "ID is required";
        this.errors.push(message);
        return res.code(400).send({ error: message });
      }

      const result = updateUserSchema.safeParse(req.body);

      if (!result.success) {
        return res.code(400).send({ errors: result.error.issues });
      }

      const user = await prisma.users.findUnique({ where: { id } });

      if (!user) {
        const message = "User not found";
        this.errors.push(message);
        return res.code(404).send({ error: message });
      }

      const updatedUser = await prisma.users.update({
        where: { id },
        data: this.data(result.data),
      });

      return res.send(updatedUser);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error updating user";
      this.errors = [message];
      return res.code(500).send({ errors: this.errors });
    }
  }
}

export default new UserController();
