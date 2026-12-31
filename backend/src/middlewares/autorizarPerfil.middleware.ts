import type { RequestHandler } from "express";
import type { Perfil } from "../generated/prisma/enums.js";
import { criarErro } from "../utils/criarErro.js";

export function autorizarPerfil(...perfisPermitidos: Perfil[]): RequestHandler {
    return (req, res, next) => {
        if (!req.usuario) {
            return next(criarErro(401, "Usuário não autenticado."));
        }

        if (!perfisPermitidos.includes(req.usuario.perfil)) {
            return next(criarErro(403, "Você não tem permissão para acessar este recurso."));
        }

        next();
    };
}