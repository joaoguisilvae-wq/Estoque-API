import dotenv from "dotenv";
dotenv.config();

import fastify from "fastify";

const app = fastify();

app.get("/", (req, res) => {
  res.send("Hello World!");
});
export default app;
