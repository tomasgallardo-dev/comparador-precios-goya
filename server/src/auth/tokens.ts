// hago 4 funciones 2 para crear tokens y dos para verificar

import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

// defino la interfaz del payload que voy a usar para generar el token
export interface TokenPayload {
    id: string;
    rol: 'user' | 'admin';
}
// funcion para generar el token de acceso  
export const generarAccessToken = (payload: TokenPayload): string => {
    return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_MINUTES * 60,
    });
};

// funcion para generar el token de refresh
export const generarRefreshToken = (payload: TokenPayload): string => {
    return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_DAYS * 24 * 60 * 60,
    });
}

// funcion para verificar el token de acceso
export const verificarAccessToken = (token: string): TokenPayload => {
    try {
        const decoded = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
        return decoded;
    } catch (error) {
        throw new Error("Token de acceso inválido");
    }
};

// funcion para verificar el token de refresh
export const verificarRefreshToken = (token: string): TokenPayload => {
    try {
        const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET) as TokenPayload;
        return decoded;
    } catch (error) {
        throw new Error("Token de refresh inválido");
    }
};
