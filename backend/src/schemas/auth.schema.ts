import { z } from "zod";

export const cadastroSchema = z.object({
    nome: z.string().trim().min(3).max(100),
    email: z.string().trim().email().max(255),
    senha: z.string().min(8).max(72),
});

export const loginSchema = z.object({
    email: z.string().trim().email(),
    senha: z.string().min(1),
});