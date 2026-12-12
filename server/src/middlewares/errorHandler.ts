import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    _next: NextFunction
) => {
    if (err instanceof mongoose.Error.CastError) {
        return res.status(400).json({ error: 'ID con formato invalido' });
    }

    if (err instanceof mongoose.Error.ValidationError) {
        return res.status(400).json({ error: err.message });
    }

    if (err?.code === 11000) {
        return res.status(409).json({ error: 'Ya existe un registro con este valor' });
    }

    console.error(err);
    return res.status(500).json({ error: 'Error interno del servidor' });
};