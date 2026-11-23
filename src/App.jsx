import { useState } from 'react'
import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import Navbar from './feature/landing/components/Navbar';
import Home from './feature/landing/components/Home';
import Footer from './feature/landing/components/footer';
import Login from './feature/auth/components/login';
import SignUp from './feature/auth/components/signUp';
import RecuperarCuenta from './feature/auth/components/RecuperarCuenta';
import ClienteDashboard from './feature/dashboard1/ClienteDashboard';
import AdminDashboard from './feature/dashboard2/AdminDashboard';

const theme = createTheme({
  palette: {
    primary: { main: '#6f4e37' },
    secondary: { main: '#d9a066' },
    background: { default: '#faf6f1' },
  },
});

const pages = {
  home: Home,
  login: Login,
  register: SignUp,
  recover: RecuperarCuenta,
};

export default function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(null); // null = sin sesión, o { role, email }

  const handleLogin = (role, email) => {
    setUser({ role, email });
    setPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setPage('home');
  };

  let content;
  if (page === 'dashboard' && user) {
    content = user.role === 'admin'
      ? <AdminDashboard user={user} />
      : <ClienteDashboard user={user} />;
  } else {
    const Page = pages[page] ?? Home;
    content = <Page setPage={setPage} onLogin={handleLogin} />;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar page={page} setPage={setPage} user={user} onLogout={handleLogout} />
        <Box component="main" sx={{ flexGrow: 1 }}>{content}</Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}