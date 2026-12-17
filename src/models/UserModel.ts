import z from "zod";

export const userModel = z.object({
  id: z.string(),
  name: z
    .string()
    .min(3, "Nome deve ter pelo menos 3 caracteres")
    .max(30, "Nome deve ter no maximo 30 caracteres"),
  email: z.string().email(),
  telefone: z
    .string()
    .regex(/^[0-9]+$/, "Telefone deve conter apenas números")
    .min(11, "Telefone deve ter apenas 11 caracteres")
    .max(11, "Telefone deve ter apenas 11 caracteres")
    .optional(),
  foto: z.string().url("Foto deve ser uma URL válida").optional(),
});
