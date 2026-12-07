//Mi servidor: la configuración, los middlewares, las rutas.
import express, { Application } from 'express';
import authRouter from './auth/auth.routes.js';
import { env } from './config/env.js'
import { obtenerEstadoConexion } from './config/database.js';
import { Supermercado } from './models/supermercados.models.js';
import mongoose from 'mongoose';

const app: Application = express();


app.use(express.json());

app.use('/api/auth', authRouter);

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

app.post('/api/Supermercados', async (req, res) => {
    const datos = req.body;
    const nuevo = new Supermercado({
        nombre: datos.nombre,
        direccion: datos.direccion,
        zona: datos.zona,
    });
    await nuevo.save();
    res.status(201).json(nuevo);
});

export default app;