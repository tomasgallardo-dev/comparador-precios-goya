import { z } from 'zod';

export const registroSchema = z.object({
    nombre: z.string({ error: 'El nombre es requerido' }).min(1, { error: 'El nombre es requerido' }),
    email: z.string({ error: 'El email es requerido' }).email({ error: 'El email no es válido' }),
    password: z.string({ error: 'La contraseña es requerida' }).min(6, { error: 'La contraseña debe tener al menos 6 caracteres' }),
});

export const loginSchema = z.object({
    email: z.string({ error: 'El email es requerido' }).email({ error: 'El email no es válido' }),
    password: z.string({ error: 'La contraseña es requerida' }).min(1, { error: 'La contraseña es requerida' }),
});