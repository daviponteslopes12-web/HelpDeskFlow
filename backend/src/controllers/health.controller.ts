import type { Request, Response } from "express";

export const healthController = {
    verificar(req: Request, res: Response) {
    
        return res.status(200).json({
            status: "ok",
            mensagem: "HelpDeskFlow API está funcionando."
        });
    }
};

