import z from "zod";

export const loginModel = z.object({
  id: z.string(),
  email: z.string().email(),
  password: z.string().min(6).max(12),
});
