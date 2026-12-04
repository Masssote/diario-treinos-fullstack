import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import LoadingOverlay from './components/LoadingOverlay';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import TreinoDetalhesPage from './pages/TreinoDetalhesPage';
import { useAuth } from './context/AuthContext';

const EvolucaoPage = lazy(() => import('./pages/EvolucaoPage'));

const privada = (pagina) => (
  <PrivateRoute>
    <Suspense fallback={<LoadingOverlay />}>{pagina}</Suspense>
  </PrivateRoute>
);

export default function App() {
  const { isAuthenticated } = useAuth();
  const paginaPublica = (pagina) => (isAuthenticated ? <Navigate to="/" replace /> : pagina);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {isAuthenticated && <Navbar />}
      <Box
        component="main"
        sx={{ flexGrow: 1, pt: isAuthenticated ? { xs: 3, md: 5 } : 0, pb: isAuthenticated ? 8 : 0 }}
      >
        <Routes>
          <Route path="/login" element={paginaPublica(<LoginPage />)} />
          <Route path="/register" element={paginaPublica(<RegisterPage />)} />
          <Route path="/" element={privada(<HomePage />)} />
          <Route path="/treinos/:id" element={privada(<TreinoDetalhesPage />)} />
          <Route path="/evolucao" element={privada(<EvolucaoPage />)} />
          <Route path="*" element={<Navigate to={isAuthenticated ? '/' : '/login'} replace />} />
        </Routes>
      </Box>
    </Box>
  );
}
