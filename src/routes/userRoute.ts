import type { FastifyInstance } from "fastify";
import userController from "../controllers/UserController.ts";

async function userRoutes(app: FastifyInstance) {
  app.get("/", async (req, res) => {
    return userController.index(req, res);
  });

  app.get("/:id", async (req, res) => {
    return userController.show(req, res);
  });

  app.put("/:id", async (req, res) => {
    return userController.update(req, res);
  });

  app.delete("/:id", async (req, res) => {
    return userController.delete(req, res);
  });
}

export default userRoutes;
