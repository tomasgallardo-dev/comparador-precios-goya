import { Schema, model } from 'mongoose';


interface IUsuario {
    nombre: string,
    email: string,
    passwordHash: string,
    rol: 'user' | 'admin',
    activo: boolean,
}

// aca hago que el email sea único y que no se pueda repetir en la base de datos, ademas de que se guarde en minusculas y sin espacios al inicio o al final
const usuarioSchema = new Schema<IUsuario>(
    {
    nombre: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
        rol: { type: String, enum: ['user', 'admin'], default: 'user' },
        activo: { type: Boolean, default: true },
    }, // aca passwordHash es el campo que va a guardar la contraseña hasheada, y no la contraseña en texto plano, para mayor seguridad.
    { timestamps: true }
);

export const Usuario = model<IUsuario>('Usuario', usuarioSchema);

