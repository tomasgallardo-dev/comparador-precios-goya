import { hash, compare } from "bcryptjs";

// aca se define el número de rondas para el hash de la contraseña
const RONDAS = 10;

export const hashearPassword = async (password: string): Promise<string> => {
    return await hash(password, RONDAS);
};

//aca hago la verificación de la contraseña ingresada por el usuario con la contraseña hasheada guardada en la base de datos
export const verificarPassword = async (
    password: string,
    hashGuardado: string
): Promise<boolean> => {
    return await compare(password, hashGuardado);
}