import type { UsuarioAutenticado } from "../middlewares/auth.middleware.js";

declare global {
    namespace Express {
        interface Request {
            usuario?: UsuarioAutenticado;
        }
    }
}

export {};