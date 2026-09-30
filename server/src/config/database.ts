import mongoose from 'mongoose';
import { env } from './env.js';

export const conectarDB = async(): Promise<void> => {
    try {
        await mongoose.connect(env.MONGODB_URI);
        console.log(`Base de datos conectada: ${env.MONGODB_URI}`);
    } catch (error) {
        console.error('No se pudo conectar a la base de datos:',  error);
        process.exit(1);
    }
};

export const obtenerEstadoConexion = (): string => {
    const estados: Record<number, string> = {
    0: 'Desconectado 🔴',
    0.5: 'Sin inicializar ⚪',
    1: 'Conectado 🟢',
    2: 'Conectando 🟡',
    3: 'Desconectando 🟠'
    };
    return estados[mongoose.connection.readyState] || 'Estado desconocido';
};