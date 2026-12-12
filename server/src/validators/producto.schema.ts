import { z } from 'zod';

export const crearProductoSchema = z.object({
    nombre: z.string().min(1, 'El nombre es obligatorio'),
    marca: z.string().optional(),
    categoria: z.string().min(1, 'La categoría es obligatoria'),
    codigoBarras: z.string().optional(),
    unidad: z.string().min(1, 'La unidad es obligatoria'),
});