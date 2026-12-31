
import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { validarSchema } from "../middlewares/validarSchema.middleware.js";
import { autenticar } from "../middlewares/auth.middleware.js";
import { autorizarPerfil } from "../middlewares/autorizarPerfil.middleware.js";
import { cadastroSchema, loginSchema } from "../schemas/auth.schema.js";


const router = Router();

router.get("/perfil", autenticar, authController.perfil);
router.post("/cadastro", validarSchema(cadastroSchema), authController.cadastrar);
router.post("/login", validarSchema(loginSchema), authController.login);

export default router;
