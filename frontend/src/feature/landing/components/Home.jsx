import { Box, Container, Typography, Button, Card, CardContent, CardActions } from '@mui/material';

const productos = [
  { nombre: 'Espresso', desc: 'Intenso, corto y con crema espesa.', precio: '$6.000' },
  { nombre: 'Cappuccino', desc: 'Espresso, leche vaporizada y espuma.', precio: '$9.000' },
  { nombre: 'Cold Brew', desc: 'Extraído en frío durante 18 horas.', precio: '$11.000' },
];

export default function Home({ setPage }) {
  return (
    <>
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 10, textAlign: 'center' }}>
        <Container>
          <Typography variant="h3" component="h1" gutterBottom>
            El mejor café de la montaña
          </Typography>
          <Typography variant="h6" sx={{ mb: 4 }}>
            Granos de origen, tostados cada semana.
          </Typography>
          <Button variant="contained" color="secondary" size="large" onClick={() => setPage('register')}>
            Únete hoy
          </Button>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Nuestros favoritos
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 3,
            mt: 4,
          }}
        >
          {productos.map((p) => (
            <Card key={p.nombre}>
              <CardContent>
                <Typography variant="h6">{p.nombre}</Typography>
                <Typography color="text.secondary">{p.desc}</Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                <Typography fontWeight={700}>{p.precio}</Typography>
                <Button size="small" onClick={() => setPage('login')}>Pedir</Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      </Container>
    </>
  );
}