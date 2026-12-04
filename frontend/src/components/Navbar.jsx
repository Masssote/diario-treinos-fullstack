import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Avatar,
  ButtonBase,
  Menu,
  MenuItem,
  ListItemIcon,
  Typography,
  Divider,
} from '@mui/material';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import LogoutIcon from '@mui/icons-material/Logout';
import EventNoteIcon from '@mui/icons-material/EventNote';
import { Link as RouterLink, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';
import { cores } from '../theme';

const LINKS = [
  { para: '/', rotulo: 'Treinos', icone: <EventNoteIcon fontSize="small" />, exato: true },
  { para: '/evolucao', rotulo: 'Evolução', icone: <ShowChartIcon fontSize="small" /> },
];

const iniciais = (nome = '') =>
  nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join('') || 'U';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [ancora, setAncora] = useState(null);

  const sair = () => {
    setAncora(null);
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}
    >
      <Toolbar
        sx={{
          maxWidth: 1120,
          width: '100%',
          mx: 'auto',
          px: { xs: 2, sm: 3 },
          minHeight: { xs: 60, sm: 64 },
          gap: { xs: 1, sm: 3 },
        }}
        disableGutters
      >
        <Box component={RouterLink} to="/" aria-label="Início" sx={{ textDecoration: 'none', mr: 'auto' }}>
          <Logo ocultarTextoNoMobile />
        </Box>

        <Box component="nav" aria-label="Principal" sx={{ display: 'flex', alignSelf: 'stretch' }}>
          {LINKS.map((link) => (
            <ButtonBase
              key={link.para}
              component={NavLink}
              to={link.para}
              end={link.exato}
              sx={{
                px: { xs: 1.25, sm: 2 },
                gap: 0.75,
                fontWeight: 600,
                fontSize: '0.95rem',
                color: 'text.secondary',
                borderBottom: '3px solid transparent',
                borderTop: '3px solid transparent',
                '&:hover': { color: 'text.primary' },
                '&.active': { color: 'text.primary', borderBottomColor: cores.vermelho },
              }}
            >
              {link.icone}
              {link.rotulo}
            </ButtonBase>
          ))}
        </Box>

        <ButtonBase
          onClick={(e) => setAncora(e.currentTarget)}
          aria-label="Abrir menu da conta"
          aria-haspopup="menu"
          sx={{ borderRadius: '50%' }}
        >
          <Avatar sx={{ width: 36, height: 36, bgcolor: cores.tinta, fontSize: 14, fontWeight: 600 }}>
            {iniciais(user?.nome)}
          </Avatar>
        </ButtonBase>

        <Menu
          anchorEl={ancora}
          open={Boolean(ancora)}
          onClose={() => setAncora(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{ paper: { sx: { mt: 1, minWidth: 220 } } }}
        >
          <Box sx={{ px: 2, py: 1.25 }}>
            <Typography variant="subtitle2" noWrap>
              {user?.nome}
            </Typography>
            <Typography variant="body2" color="text.secondary" noWrap>
              {user?.email}
            </Typography>
          </Box>
          <Divider />
          <MenuItem onClick={sair}>
            <ListItemIcon>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            Sair
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
