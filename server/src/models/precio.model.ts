import { Decimal128, Schema, model, Types } from 'mongoose';

interface IPrecio {
    producto: Types.ObjectId,
    supermercado: Types.ObjectId,
    precio: Decimal128,
    precioAnterior?: Decimal128,
    fuente: string,
    fecha?: Date,
}

const precioSchema = new Schema<IPrecio>(
    {
        producto: { type: Schema.Types.ObjectId, ref: 'Producto', required: true },
        supermercado: { type: Schema.Types.ObjectId, ref: 'Supermercado', required: true },
        precio: { type: Schema.Types.Decimal128, required: true },
        precioAnterior: { type: Schema.Types.Decimal128 },
        fuente: { type: String, required: true, default: 'manual' },
        fecha: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export const Precio = model<IPrecio>('Precio', precioSchema);