import React, { useState, useContext } from 'react';
import axios from 'axios';
import {
  TextField,
  Button,
  Typography,
  Container,
  Box,
  Paper,
  CircularProgress,
  Alert,
  useTheme,
  useMediaQuery,
  IconButton,
  Tooltip,
} from '@mui/material';
import { styled } from '@mui/system';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { ColorModeContext } from '../../theme';

const FormContainer = styled(Paper)(({ theme }) => ({
  marginTop: theme.spacing(8),
  padding: theme.spacing(4),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  borderRadius: '16px',
  background: theme.palette.background.paper,
  boxShadow: theme.shadows[5],
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: theme.shadows[10],
    transform: 'translateY(-2px)',
  },
  [theme.breakpoints.down('sm')]: {
    marginTop: theme.spacing(4),
    padding: theme.spacing(3),
    width: '90%',
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(3),
  marginBottom: theme.spacing(2),
  padding: theme.spacing(1.5),
  fontWeight: 'bold',
  letterSpacing: '1px',
  borderRadius: '12px',
  background: 'linear-gradient(45deg, #1976d2 30%, #115293 90%)',
  color: 'white',
  boxShadow: '0 4px 15px rgba(25, 118, 210, 0.3)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(25, 118, 210, 0.4)',
    background: 'linear-gradient(45deg, #115293 30%, #1976d2 90%)',
  },
  '&:disabled': {
    background: theme.palette.action.disabledBackground,
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.2),
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    '& fieldset': {
      borderColor: theme.palette.mode === 'light' ? '#dee2e6' : '#424242',
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
      boxShadow: `0 0 0 3px ${theme.palette.primary.light}20`,
    },
  },
  '& .MuiInputLabel-root': {
    color: theme.palette.text.secondary,
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: theme.palette.primary.main,
  },
  marginBottom: theme.spacing(2),
}));

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(
        'http://localhost:5000/api/auth/login',
        {
          email,
          password,
        }
      );

      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      window.location.href = '/dashboard';
    } catch (err) {
      setError('ایمیل یا رمز عبور اشتباه است. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      component="main"
      maxWidth="xs"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: theme.palette.background.default,
        padding: isMobile ? '16px' : '24px',
        position: 'relative',
      }}
    >
      <Tooltip
        title={theme.palette.mode === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
      >
        <IconButton
          onClick={colorMode.toggleColorMode}
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            color: theme.palette.mode === 'dark' ? '#90caf9' : '#1976d2',
            zIndex: 1,
          }}
        >
          {theme.palette.mode === 'dark' ? (
            <Brightness7Icon />
          ) : (
            <Brightness4Icon />
          )}
        </IconButton>
      </Tooltip>

      <FormContainer elevation={3}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Typography
            component="h1"
            variant="h4"
            sx={{
              mb: 2,
              fontWeight: 'bold',
              background: 'linear-gradient(45deg, #1976d2 30%, #115293 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ورود به سیستم
          </Typography>
          <Typography
            component="h2"
            variant="subtitle1"
            color="text.secondary"
            sx={{ mb: 4, textAlign: 'center' }}
          >
            لطفاً ایمیل و رمز عبور خود را وارد نمایید
          </Typography>
        </Box>
        <Box
          component="form"
          onSubmit={handleLogin}
          noValidate
          sx={{ width: '100%' }}
        >
          <StyledTextField
            label="آدرس ایمیل"
            type="email"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
            variant="outlined"
            size={isMobile ? 'small' : 'medium'}
          />
          <StyledTextField
            label="رمز عبور"
            type="password"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            variant="outlined"
            size={isMobile ? 'small' : 'medium'}
          />
          {error && (
            <Alert
              severity="error"
              sx={{
                mt: 2,
                borderRadius: '12px',
                borderLeft: '4px solid #ff4d4f',
              }}
            >
              {error}
            </Alert>
          )}
          <StyledButton
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            endIcon={loading && <CircularProgress size={20} color="inherit" />}
            size={isMobile ? 'small' : 'medium'}
          >
            {loading ? 'در حال ورود...' : 'ورود'}
          </StyledButton>
        </Box>
      </FormContainer>
      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          حساب کاربری ندارید؟{' '}
          <a
            href="/register"
            style={{
              color: theme.palette.primary.main,
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            ثبت نام کنید
          </a>
        </Typography>
      </Box>
    </Container>
  );
};

export default Login;
