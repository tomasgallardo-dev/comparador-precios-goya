import { Request, Response, NextFunction } from 'express';
import { verificarAccessToken, TokenPayload } from './tokens.js';

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}
export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verificarAccessToken(token);
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ error: 'Token invalido o vencido' })
  }
};

export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (req.user?.rol !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado' });
  }
  next();
};