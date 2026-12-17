import app from "./app.ts";
import dotenv from "dotenv";
dotenv.config();

const port = Number(process.env.PORT || 3000);
const address = await app.listen({ port });

async function closeServer() {
  try {
    await app.close();
  } catch (error) {
    app.log.error(error, "Erro ao encerrar o servidor");
    process.exitCode = 1;
  }
}

process.once("SIGINT", closeServer);
process.once("SIGTERM", closeServer);

console.log(`Servidor rodando em ${address}`);
