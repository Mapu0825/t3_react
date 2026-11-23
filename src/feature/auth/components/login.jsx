import { useState } from 'react';
import { TextField, Button, Link, Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import AuthCard from './AuthCard';

export default function Login({ setPage, onLogin }) {
  const [role, setRole] = useState('cliente');
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRole = (e, newRole) => {
    if (newRole) setRole(newRole); // evita que quede sin ninguno seleccionado
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(role, form.email);
  };

  return (
    <AuthCard title="Iniciar sesión">
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary" align="center">
            Entrar como
          </Typography>
          <ToggleButtonGroup value={role} exclusive onChange={handleRole} color="primary" fullWidth>
            <ToggleButton value="cliente">Cliente</ToggleButton>
            <ToggleButton value="admin">Administrador</ToggleButton>
          </ToggleButtonGroup>

          <TextField label="Correo" name="email" type="email" value={form.email} onChange={handleChange} required fullWidth />
          <TextField label="Contraseña" name="password" type="password" value={form.password} onChange={handleChange} required fullWidth />
          <Button type="submit" variant="contained" size="large">
            Entrar como {role === 'admin' ? 'administrador' : 'cliente'}
          </Button>
          <Link component="button" type="button" onClick={() => setPage('recover')}>
            ¿Olvidaste tu contraseña?
          </Link>
          <Link component="button" type="button" onClick={() => setPage('register')}>
            ¿No tienes cuenta? Regístrate
          </Link>
        </Stack>
      </form>
    </AuthCard>
  );
}