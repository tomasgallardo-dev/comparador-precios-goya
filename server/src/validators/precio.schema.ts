import { z } from 'zod';

export const crearPrecioSchema = z.object({
    producto: z.string({ error: 'El producto es obligatorio' }).min(1, 'El producto es obligatorio'),
    supermercado: z.string({ error: 'El supermercado es obligatorio' }).min(1, 'El supermercado es obligatorio'),
    precio: z.number({ error: 'El precio es obligatorio' }).positive('El precio debe ser mayor a 0'),
    precioAnterior: z.number({ error: 'El precio anterior debe ser un numero' }).positive('El precio anterior debe ser mayor a 0').optional(),
})