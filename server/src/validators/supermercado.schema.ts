import { z } from 'zod';

export const crearSupermercadoSchema = z.object({
    nombre: z.string({ error: 'El nombre es obligatorio' }).min(1, 'El nombre no puede estar vacio'),
    direccion: z.string({ error: 'La dirección es obligatoria' }).min(1, 'La dirección es obligatoria'),
    zona: z.string({ error: 'La zona es obligatoria' }).min(1, 'La zona es obligatoria'),
    telefono: z.string().optional(),
});