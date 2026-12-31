import { prisma } from "../config/prisma.js";

export const authRepository = {
    buscarPorEmail(email: string) {
        return prisma.usuario.findUnique({
            where: { email },
        });
    },

    cadastrar(dados: {
        nome: string;
        email: string;
        senha: string;
    }) {
        return prisma.usuario.create({
            data: {
                ...dados,
                perfil: "SOLICITANTE",
            },
            select: {
                id: true,
                nome: true,
                email: true,
                perfil: true,
                ativo: true,
                criadoEm: true,
                atualizadoEm: true,
            },
        });
    },
};