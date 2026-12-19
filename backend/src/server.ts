import app from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./config/prisma.js";

const PORT = env.PORT;

async function iniciarServidor() {
    await prisma.$connect();

    console.log("Conexão com PostgreSQL estabelecida.");

    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT} - [${env.NODE_ENV}]`);
    });
}

iniciarServidor();