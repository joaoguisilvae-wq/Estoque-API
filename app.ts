import dotenv from "dotenv";
dotenv.config();

import fastify from "fastify";

import userRoutes from "./src/routes/userRoute.ts";
import loginRoutes from "./src/routes/loginRouter.ts";
import registerRoutes from "./src/routes/registerRouter.ts";

const app = fastify();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.register(userRoutes, { prefix: "/user" });
app.register(loginRoutes, { prefix: "/auth" });
app.register(registerRoutes, { prefix: "/auth" });
export default app;
