
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma.js";
import { env } from "../config/env.js";
import { criarErro } from "../utils/criarErro.js";

export async function autenticar(
    req: Request,
    _res: Response,
    next: NextFunction,
) {
    try {
        const autorizacao = req.headers.authorization;

        if (!autorizacao?.startsWith("Bearer ")) {
            throw criarErro(401, "Token não informado.");
        }

        const token = autorizacao.slice(7);
        const payload = jwt.verify(token, env.JWT_SECRET);

        if (typeof payload !== "object" || !payload.sub) {
            throw criarErro(401, "Token inválido.");
        }

        const usuarioId = Number(payload.sub);

        if (!Number.isSafeInteger(usuarioId) || usuarioId <= 0) {
            throw criarErro(401, "Token inválido.");
        }

        const usuario = await prisma.usuario.findUnique({
            where: { id: usuarioId },
            select: {
                id: true,
                perfil: true,
                ativo: true,
            },
        });

        if (!usuario || !usuario.ativo) {
            throw criarErro(401, "Usuário não encontrado ou inativo.");
        }

        req.usuario = {
            id: usuario.id,
            perfil: usuario.perfil,
        };

        next();
    } catch (erro) {
        next(erro);
    }
}
