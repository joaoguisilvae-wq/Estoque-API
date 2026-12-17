import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("Defina DATABASE_URL no ambiente ou no arquivo .env.");
}

export const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});
