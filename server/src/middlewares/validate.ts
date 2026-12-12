import { Request, Response, NextFunction } from "express";
import { z } from 'zod';

export const validate = (schema: z.ZodType<any>) => (req: Request, res: Response, next: NextFunction) => {
    const resultado = schema.safeParse(req.body);

    if (!resultado.success) {
        return res.status(400).json({
            error: 'Datos inválidos',
            detalles: resultado.error.issues,
        });
    }
    req.body = resultado.data;
    next();
};