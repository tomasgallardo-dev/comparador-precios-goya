import { Schema, model } from 'mongoose';

interface IProducto {
    nombre: string,
    marca?: string,
    categoria: string,
    unidad: string,
    codigoBarras?: string,
}

const productoSchema = new Schema<IProducto>({
    nombre: { type: String, required: true },
    marca: { type: String, required: false },
    categoria: { type: String, required: true },
    unidad: { type: String, required: true },
    codigoBarras: {
        type: String,
        required: false
    }
}, { timestamps: true });

productoSchema.index({ nombre: 'text', marca: 'text' });

productoSchema.index(
  { codigoBarras: 1 },
  { unique: true, partialFilterExpression: { codigoBarras: { $type: 'string' } } }
);

export const Producto = model<IProducto>('Producto', productoSchema);