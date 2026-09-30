//Mi servidor: la configuración, los middlewares, las rutas.
import express, { Application } from 'express';
import { env } from './config/env.js'
import { obtenerEstadoConexion } from './config/database.js';

const app: Application = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({
        estado: 'ok',
        servidor: 'funcionando',
        baseDatos: obtenerEstadoConexion(),
    });
});

export default app;