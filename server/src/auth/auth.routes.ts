import { Router } from 'express';
import { requireAuth, requireAdmin } from './middlewares.js';
import { Usuario } from '../models/usuario.model.js';
import { hashearPassword, verificarPassword } from './password.js';
import { generarAccessToken, generarRefreshToken, verificarRefreshToken } from './tokens.js';
import { validate } from '../middlewares/validate.js';
import { registroSchema, loginSchema } from '../validators/auth.schema.js';

const router = Router();

router.post('/register', validate(registroSchema), async (req, res) => {
  const { nombre, email, password } = req.body;

  const existe = await Usuario.findOne({ email });
  if (existe) {
    return res.status(409).json({ error: 'El email ya está registrado' });
  }

  const passwordHash = await hashearPassword(password);
  const usuario = await Usuario.create({ nombre, email, passwordHash });

  const payload = { id: usuario._id.toString(), rol: usuario.rol };
  const accessToken = generarAccessToken(payload);
  const refreshToken = generarRefreshToken(payload);

  res.status(201).json({
    usuario: {
      id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    },
    accessToken,
    refreshToken,
  });
});

router.post('/login', validate(loginSchema), async (req, res) => {
  const { email, password } = req.body;

  const usuario = await Usuario.findOne({ email });

  if (!usuario || !(await verificarPassword(password, usuario.passwordHash))) {
    return res.status(401).json({ error: 'Email o contraseña incorrectos' });
  }

  const payload = { id: usuario._id.toString(), rol: usuario.rol };
  const accessToken = generarAccessToken(payload);
  const refreshToken = generarRefreshToken(payload);

  res.status(200).json({
    usuario: {
      id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    },
    accessToken,
    refreshToken,
  });
});

router.post('/refresh-token', async (req, res) => {
  const { refreshToken } = req.body;

if (!refreshToken) {
    return res.status(400).json({ error: 'Refresh token requerido' });
  }

  try {
    const payload = verificarRefreshToken(refreshToken);
    const usuario = await Usuario.findById(payload.id);

    if (!usuario || !usuario.activo) {
      return res.status(401).json({ error: 'Usuario inválido' });
    }

    const accessToken = generarAccessToken({
      id: usuario._id.toString(),
      rol: usuario.rol,
    });

    res.json({ accessToken });
  } catch {
    return res.status(401).json({ error: 'Refresh token inválido o vencido' });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  const usuario = await Usuario.findById(req.user?.id);

  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json({
    id: usuario._id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol,
  });
});

router.get('/admin-check', requireAuth, requireAdmin, (req, res) => {
  res.json({ message: 'Acceso concedido a la ruta de administrador', usuario: req.user });
});

export default router;