import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";
import { env } from "./env.js";

export function gerarToken(usuarioId: number) {
    const opcoes: SignOptions = {
        subject: String(usuarioId),
        expiresIn: env.JWT_EXPIRES_IN as NonNullable<SignOptions["expiresIn"]>,
    };

    return jwt.sign({}, env.JWT_SECRET, opcoes);
}
