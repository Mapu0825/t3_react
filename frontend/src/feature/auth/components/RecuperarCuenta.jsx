import { useState } from 'react';
import { TextField, Button, Link, Stack, Alert } from '@mui/material';
import AuthCard from './AuthCard';

export default function Recover({ setPage }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <AuthCard title="Recuperar cuenta">
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <Alert severity="info">Escribe tu correo y te enviaremos un enlace para restablecer tu contraseña.</Alert>
          <TextField label="Correo" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth />
          <Button type="submit" variant="contained" size="large">Enviar enlace</Button>
          {sent && <Alert severity="success">Si el correo existe, recibirás el enlace (demo).</Alert>}
          <Link component="button" type="button" onClick={() => setPage('login')}>
            Volver a iniciar sesión
          </Link>
        </Stack>
      </form>
    </AuthCard>
  );
}