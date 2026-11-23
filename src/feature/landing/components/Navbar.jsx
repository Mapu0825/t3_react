import { AppBar, Toolbar, Typography, Button, Box, Chip } from '@mui/material';

export default function Navbar({ page, setPage, user, onLogout }) {
  const links = user
    ? [
        ['home', 'Inicio'],
        ['dashboard', 'Mi panel'],
      ]
    : [
        ['home', 'Inicio'],
        ['login', 'Iniciar sesión'],
        ['register', 'Crear cuenta'],
      ];

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => setPage('home')}>
          ☕ Café Andino
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {links.map(([key, label]) => (
            <Button
              key={key}
              color="inherit"
              onClick={() => setPage(key)}
              sx={{ fontWeight: page === key ? 700 : 400 }}
            >
              {label}
            </Button>
          ))}

          {user && (
            <>
              <Chip
                label={user.role === 'admin' ? 'Administrador' : 'Cliente'}
                color="secondary"
                size="small"
              />
              <Button color="inherit" onClick={onLogout}>
                Cerrar sesión
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}