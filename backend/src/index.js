import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes2/admin.js';

const app = express();

const limpiar = (u) => (u || '').trim().replace(/\/+$/, '');

const origenesPermitidos = [limpiar(process.env.FRONTEND_URL), 'http://localhost:5173'].filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      // sin origin = herramientas como curl o Postman
      if (!origin) return cb(null, true);
      const permitido =
        origenesPermitidos.includes(origin) || /^https:\/\/t3-react[a-z0-9-]*\.vercel\.app$/.test(origin);
      cb(null, permitido);
    },
  })
);
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, mensaje: 'API Café Andino' }));
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));