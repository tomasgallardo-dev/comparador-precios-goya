import { Router } from 'express';
import { Supermercado } from '../models/supermercado.models.js';
import { requireAuth } from '../auth/middlewares.js';
import { validate } from '../middlewares/validate.js'
import { crearSupermercadoSchema } from '../validators/supermercado.schema.js'

const router = Router();

router.get('/', async (req, res) => {
    const supermercados = await Supermercado.find({activo:true});
    res.json(supermercados);
});

router.get('/:id', async (req, res) => {
  const supermercado = await Supermercado.findById(req.params.id);

  if (!supermercado) {
    return res.status(404).json({ error: 'Supermercado no encontrado' });
  }

  res.json(supermercado);
});

router.post('/', requireAuth, validate(crearSupermercadoSchema), async (req, res) => {
    const datos = req.body;
    const nuevo = new Supermercado({
        nombre: datos.nombre,
        direccion: datos.direccion,
        zona: datos.zona,
        telefono: datos.telefono
    });
    await nuevo.save();
    res.status(201).json(nuevo);
});


export default router;