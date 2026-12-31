import type { Request, Response, NextFunction } from "express";
import { authService } from "../services/auth.service.js";

export const authController = {
    async cadastrar(req: Request, res: Response, next: NextFunction) {
        try {
            const dados = req.body;
            const usuario = await authService.cadastrar(dados);

            res.status(201).json({
                mensagem: "Usuário cadastro com sucesso",
                usuario,
            });
        } catch (erro) {
            next(erro);
        }
    },

    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const dados = req.body;
            const resultado = await authService.login(dados);

            res.status(200).json(resultado);
        } catch (erro) {
            next(erro);
        }
    },

    perfil(req: Request, res: Response) {
        res.status(200).json({
            usuario: req.usuario,
        })
    },
};