import { Container, Paper, Typography } from '@mui/material';

export default function AuthCard({ title, children }) {
  return (
    <Container maxWidth="xs" sx={{ py: 8 }}>
      <Paper elevation={4} sx={{ p: 4 }}>
        <Typography variant="h5" component="h1" align="center" gutterBottom>
          {title}
        </Typography>
        {children}
      </Paper>
    </Container>
  );
}