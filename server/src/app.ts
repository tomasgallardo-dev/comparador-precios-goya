//Mi servidor: la configuración, los middlewares, las rutas.
import express, { Application } from 'express';
import authRouter from './auth/auth.routes.js';
import { env } from './config/env.js'
import { obtenerEstadoConexion } from './config/database.js';
import supermercadoRouter from './routes/supermercado.routes.js';
import productoRouter from './routes/producto.routes.js';
import precioRouter from './routes/precio.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import mongoose from 'mongoose';

const app: Application = express();



app.use(express.json());

app.use('/api/auth', authRouter);

app.use('/api/supermercados', supermercadoRouter);

app.use('/api/productos', productoRouter);

app.use('/api/precios', precioRouter);

app.get('/api/health', (req, res) => {
    res.json({
        estado: 'ok',
        servidor: 'funcionando',
        baseDatos: obtenerEstadoConexion(),
    });
});

app.get('/api/health/collections', async (req, res) => {
    const colecciones = await mongoose.connection.db?.listCollections().toArray();
    const nombres = colecciones?.map((c) => c.name) ?? [];
    res.json({
        baseDatos: env.MONGODB_URI,
        total: nombres.length,
        colecciones: nombres,
    });
});

app.use(errorHandler);

app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

export default app;