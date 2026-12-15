import type { ErrorRequestHandler } from "express";

export const errorMiddleware: ErrorRequestHandler = (
    error,
    req,
    res,
    next
) => {
    const status = 
        error instanceof Error && "status" in error
            ? Number(error.status)
            : 500;

    const mensagem = 
        status === 500
            ? "Erro interno do servidor."
            : error.message;

    return res.status(status).json({
        status: status,
        mensagem
    });
};