import { Router } from 'express';
import { Producto } from '../models/producto.model.js';
import { Supermercado } from '../models/supermercado.models.js';
import { Precio } from '../models/precio.model.js';
import { requireAuth } from '../auth/middlewares.js';
import { validate } from '../middlewares/validate.js';
import { crearPrecioSchema } from '../validators/precio.schema.js';

const router = Router();

router.post('/', requireAuth, validate(crearPrecioSchema), async (req, res) => {
    const { producto, supermercado, precio, precioAnterior } = req.body;

    const existeProducto = await Producto.findById(producto);
    if (!existeProducto) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    }

    const existeSupermercado = await Supermercado.findById(supermercado);
    if (!existeSupermercado) {
        return res.status(404).json({ message: 'Supermercado no encontrado' });
    }

    const nuevoPrecio = await Precio.create({
        producto,
        supermercado,
        precio,
        precioAnterior
    });

    res.status(201).json(nuevoPrecio);
});

router.get('/producto/:productoId', async (req, res) => {
    const precios = await Precio.find({ producto: req.params.productoId })
    .populate('supermercado', 'nombre zona')
    .sort({ precio: 1 });

    const comparacion = precios.map((p) => ({
        supermercado: p.supermercado,
        precio: Number(p.precio.toString()),
        fecha: p.fecha,
    }));

    res.json(comparacion);
});
export default router;