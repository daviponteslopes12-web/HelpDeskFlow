
import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

export const errorMiddleware: ErrorRequestHandler = (
    error,
    _req,
    res,
    _next,
) => {
    if (error instanceof ZodError) {
        return res.status(400).json({
            status: 400,
            mensagem: "Dados inválidos.",
            erros: error.issues.map((issue) => ({
                campo: issue.path.join("."),
                mensagem: issue.message,
            })),
        });
    }

    const status =
        error instanceof Error && "status" in error
            ? Number(error.status)
            : 500;

    const mensagem =
        status === 500
            ? "Erro interno do servidor."
            : error.message;

    return res.status(status).json({
        status,
        mensagem,
    });
};
