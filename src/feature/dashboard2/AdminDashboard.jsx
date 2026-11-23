import {
  Container, Typography, Paper, Box, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, Chip,
} from '@mui/material';

const usuarios = [
  { id: 1, nombre: 'María López', correo: 'maria@correo.com', rol: 'Cliente', activo: true },
  { id: 2, nombre: 'Carlos Ruiz', correo: 'carlos@correo.com', rol: 'Cliente', activo: true },
  { id: 3, nombre: 'Ana Gómez', correo: 'ana@correo.com', rol: 'Cliente', activo: false },
];

export default function AdminDashboard({ user }) {
  const metricas = [
    ['Ventas del mes', '$4.250.000'],
    ['Pedidos hoy', '38'],
    ['Usuarios', '126'],
    ['Productos', '24'],
  ];

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h4" gutterBottom>
        Panel de administración
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Sesión iniciada como {user.email}
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
        {metricas.map(([titulo, valor]) => (
          <Paper key={titulo} sx={{ p: 3 }}>
            <Typography color="text.secondary">{titulo}</Typography>
            <Typography variant="h5" color="primary">{valor}</Typography>
          </Paper>
        ))}
      </Box>

      <Typography variant="h6" gutterBottom>Usuarios registrados</Typography>
      <Paper sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>Correo</TableCell>
              <TableCell>Rol</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {usuarios.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.nombre}</TableCell>
                <TableCell>{u.correo}</TableCell>
                <TableCell>{u.rol}</TableCell>
                <TableCell>
                  <Chip label={u.activo ? 'Activo' : 'Inactivo'} color={u.activo ? 'success' : 'default'} size="small" />
                </TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Button size="small">Editar</Button>
                    <Button size="small" color="error">Eliminar</Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}