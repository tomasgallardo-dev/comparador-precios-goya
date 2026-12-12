import { Router } from 'express';
import { Producto } from '../models/producto.model.js';
import { requireAuth } from '../auth/middlewares.js';
import { validate } from '../middlewares/validate.js';
import { crearProductoSchema } from '../validators/producto.schema.js';

const router = Router();

router.get('/', async (req, res) => {
  const buscar = typeof req.query.buscar === 'string' ? req.query.buscar : undefined;

  const filtro = buscar ? { $text: { $search: buscar } } : {};

  const productos = await Producto.find(filtro);
  res.json(productos);
});

router.get('/:id', async (req, res) => {
    const producto = await Producto.findById(req.params.id);
    if (!producto) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json(producto);
});

router.post('/', requireAuth, validate(crearProductoSchema), async (req, res) => {
    const { nombre, marca, categoria, unidad, codigoBarras } = req.body;

    const nuevo = await Producto.create ({
        nombre,
        marca,
        categoria,
        unidad,
        codigoBarras
    });

    res.status(201).json(nuevo);
});

export default router;