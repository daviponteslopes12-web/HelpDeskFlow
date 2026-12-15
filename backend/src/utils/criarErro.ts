type ErroAplicacao = Error & {
    status: number;
};

export function criarErro(status: number, mensagem: string): ErroAplicacao {
    const error = new Error(mensagem) as ErroAplicacao;
    error.status = status;

    return error;
};