import { Schema, model } from 'mongoose';

interface ISupermercado {
    nombre: string,
    direccion: string,
    zona: string,
    telefono?: string;
    activo: boolean,
}

const supermercadoSchema = new Schema<ISupermercado>({
    nombre: { type: String, required: true, unique: true },
    direccion: { type: String, required: true },
    zona: { type: String, required: true },
    telefono: { type: String, required: false },
    activo: { type: Boolean, default: true }
},
{ timestamps: true }
);


export const Supermercado = model<ISupermercado>('Supermercado', supermercadoSchema);