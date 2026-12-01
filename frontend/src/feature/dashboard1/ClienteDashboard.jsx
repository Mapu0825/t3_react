import {
  Container, Typography, Paper, Box,
  Table, TableHead, TableRow, TableCell, TableBody, Chip,
} from '@mui/material';

const pedidos = [
  { id: '#1042', producto: 'Cappuccino x2', total: '$18.000', estado: 'Entregado' },
  { id: '#1051', producto: 'Cold Brew', total: '$11.000', estado: 'En camino' },
  { id: '#1060', producto: 'Espresso x3', total: '$18.000', estado: 'Preparando' },
];

const colorEstado = { Entregado: 'success', 'En camino': 'info', Preparando: 'warning' };

export default function ClienteDashboard({ user }) {
  const resumen = [
    ['Pedidos realizados', '12'],
    ['Puntos acumulados', '340'],
    ['Pedidos activos', '2'],
  ];

  return (
    <Container sx={{ py: 5 }}>
      <Typography variant="h4" gutterBottom>
        Hola, {user.email}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Este es tu panel de cliente.
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3, mb: 4 }}>
        {resumen.map(([titulo, valor]) => (
          <Paper key={titulo} sx={{ p: 3 }}>
            <Typography color="text.secondary">{titulo}</Typography>
            <Typography variant="h4" color="primary">{valor}</Typography>
          </Paper>
        ))}
      </Box>

      <Typography variant="h6" gutterBottom>Mis pedidos</Typography>
      <Paper sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Pedido</TableCell>
              <TableCell>Producto</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Estado</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pedidos.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.id}</TableCell>
                <TableCell>{p.producto}</TableCell>
                <TableCell>{p.total}</TableCell>
                <TableCell>
                  <Chip label={p.estado} color={colorEstado[p.estado]} size="small" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}