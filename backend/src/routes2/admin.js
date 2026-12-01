import { Router } from 'express';
import { pool } from '../db.js';
import { verificarToken, soloAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/usuarios', verificarToken, soloAdmin, async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, nombre, email, rol, creado_en FROM usuarios ORDER BY id'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

export default router;