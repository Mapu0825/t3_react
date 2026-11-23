import { useState } from 'react';
import { TextField, Button, Link, Stack, Alert } from '@mui/material';
import AuthCard from '../components/AuthCard';

export default function Register({ setPage }) {
  const [form, setForm] = useState({ nombre: '', email: '', password: '', confirm: '' });
  const [msg, setMsg] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const noCoinciden = form.confirm !== '' && form.password !== form.confirm;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (noCoinciden) return;
    setMsg(`Cuenta creada (demo) para ${form.nombre}`);
  };

  return (
    <AuthCard title="Crear cuenta">
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField label="Nombre completo" name="nombre" value={form.nombre} onChange={handleChange} required fullWidth />
          <TextField label="Correo" name="email" type="email" value={form.email} onChange={handleChange} required fullWidth />
          <TextField label="Contraseña" name="password" type="password" value={form.password} onChange={handleChange} required fullWidth />
          <TextField
            label="Confirmar contraseña"
            name="confirm"
            type="password"
            value={form.confirm}
            onChange={handleChange}
            error={noCoinciden}
            helperText={noCoinciden ? 'Las contraseñas no coinciden' : ''}
            required
            fullWidth
          />
          <Button type="submit" variant="contained" size="large">Registrarme</Button>
          {msg && <Alert severity="success">{msg}</Alert>}
          <Link component="button" type="button" onClick={() => setPage('login')}>
            ¿Ya tienes cuenta? Inicia sesión
          </Link>
        </Stack>
      </form>
    </AuthCard>
  );
}