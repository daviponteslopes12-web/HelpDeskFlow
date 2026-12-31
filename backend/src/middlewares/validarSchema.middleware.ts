import type { RequestHandler } from "express";
import { z } from "zod";

export function validarSchema(schema: z.ZodType): RequestHandler {
    return (req, _res, next) => {
        try {
            req.body = schema.parse(req.body);
            next();
        } catch (erro) {
            next(erro);
        }
    };
}
