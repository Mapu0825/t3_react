import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes2/admin.js';

const app = express();

const origenesPermitidos = [process.env.FRONTEND_URL, 'http://localhost:5173'].filter(Boolean);

app.use(cors({ origin: origenesPermitidos }));
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, mensaje: 'API Café Andino' }));
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));