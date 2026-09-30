import  app  from './app.js';
import { conectarDB, obtenerEstadoConexion } from './config/database.js';
import { env } from './config/env.js';

await conectarDB();

app.listen(env.PORT, () => console.log(`Servidor escuchando en http://localhost:${env.PORT}`+ obtenerEstadoConexion()));