import bcrypt from "bcrypt";
import { authRepository } from "../repositories/auth.repository.js";
import { criarErro } from "../utils/criarErro.js";
import { gerarToken } from "../config/jwt.js";

export const authService = {
    async cadastrar(dados: {
        nome: string;
        email: string;
        senha: string;
    }) {
        const usuarioExistente = await authRepository.buscarPorEmail(dados.email);

        if (usuarioExistente) {
            throw criarErro(409, "E-mail já cadastrado.");
        }

        const senhaHash = await bcrypt.hash(dados.senha, 12);
        
        return authRepository.cadastrar({
            ...dados,
            senha: senhaHash,
        });
    },

    async login(dados: {
        email: string;
        senha: string;
    }) {
        const usuario = await authRepository.buscarPorEmail(dados.email);

        if (!usuario || !usuario.ativo) {
            throw criarErro(401, "E-mail ou senha inválidos.");
        }

        const senhaValida = await bcrypt.compare(dados.senha, usuario.senha);

        if (!senhaValida) {
            throw criarErro(401, "E-mail, ou senha inválidos.");
        }

        const token = gerarToken(usuario.id);

        return {
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                perfil: usuario.perfil,
            },
            token,
        };
    }
}