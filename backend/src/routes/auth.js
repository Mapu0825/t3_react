import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../db.js';
import { verificarToken } from '../middleware/auth.js';

const router = Router();

const firmar = (u) =>
  jwt.sign({ id: u.id, rol: u.rol }, process.env.JWT_SECRET, { expiresIn: '1d' });

const publico = (u) => ({ id: u.id, nombre: u.nombre, email: u.email, rol: u.rol });

// POST /api/auth/register  -> siempre crea un "cliente"
router.post('/register', async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ error: 'Completa todos los campos' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' });
    }

    const hash = await bcrypt.hash(password, 10);

    const { rows } = await pool.query(
      `INSERT INTO usuarios (nombre, email, password_hash, rol)
       VALUES ($1, $2, $3, 'cliente')
       RETURNING id, nombre, email, rol`,
      [nombre.trim(), email.trim().toLowerCase(), hash]
    );

    const user = rows[0];
    res.status(201).json({ token: firmar(user), user });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'Ese correo ya está registrado' });
    }
    console.error(err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// POST /api/auth/login  -> valida credenciales y rol elegido
router.post('/login', async (req, res) => {
  try {
    const { email, password, rol } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({ error: 'Escribe tu correo y contraseña' });
    }

    const { rows } = await pool.query('SELECT * FROM usuarios WHERE email = $1', [
      email.trim().toLowerCase(),
    ]);
    const user = rows[0];

    const correcta = user && (await bcrypt.compare(password, user.password_hash));
    if (!correcta) {
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
    }

    if (rol && rol !== user.rol) {
      return res.status(403).json({ error: `Esta cuenta no es de tipo ${rol}` });
    }

    res.json({ token: firmar(user), user: publico(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// GET /api/auth/me  -> recupera la sesión a partir del token
router.get('/me', verificarToken, async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM usuarios WHERE id = $1', [req.user.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ user: publico(rows[0]) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

export default router;