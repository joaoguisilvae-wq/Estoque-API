import type { FastifyInstance } from "fastify";
import registerController from "../controllers/RegisterController.ts";

async function registerRoutes(app: FastifyInstance) {
  app.post("/register", async (req, res) => {
    return registerController.create(req, res);
  });
}

export default registerRoutes;
