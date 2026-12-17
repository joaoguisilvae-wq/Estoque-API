import type { FastifyInstance } from "fastify";
import loginController from "../controllers/LoginController.ts";

async function loginRoutes(app: FastifyInstance) {
  app.post("/", async (req, res) => {
    return loginController.create(req, res);
  });
}

export default loginRoutes;
