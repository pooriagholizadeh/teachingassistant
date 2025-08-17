import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  TextField,
  Button,
  Typography,
  Container,
  Box,
  Paper,
  Alert,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  useTheme,
  useMediaQuery,
  IconButton,
  Tooltip,
  CircularProgress,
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

const StyledSelect = styled(FormControl)(({ theme }) => ({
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
  width: '100%',
}));

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [major, setMajor] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password,
        role,
        major,
      });
      navigate('/login');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'ثبت‌نام با خطا مواجه شد. لطفاً دوباره تلاش کنید.'
      );
    } finally {
      setLoading(false);
    }
  };

  const majorOptions = [
    'ریاضی',
    'کامپیوتر',
    'شیمی',
    'مکانیک',
    'پزشکی',
    'پرستاری',
  ];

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
            ثبت‌نام در سیستم
          </Typography>
          <Typography
            component="h2"
            variant="subtitle1"
            color="text.secondary"
            sx={{ mb: 4, textAlign: 'center' }}
          >
            لطفاً اطلاعات خود را برای ثبت‌نام وارد نمایید
          </Typography>
        </Box>

        <Box
          component="form"
          onSubmit={handleRegister}
          noValidate
          sx={{ width: '100%' }}
        >
          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 3,
                borderRadius: '12px',
                borderLeft: '4px solid #ff4d4f',
              }}
            >
              {error}
            </Alert>
          )}

          <StyledTextField
            label="نام کامل"
            type="text"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            variant="outlined"
            size={isMobile ? 'small' : 'medium'}
          />

          <StyledTextField
            label="ایمیل"
            type="email"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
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

          <StyledSelect variant="outlined" size={isMobile ? 'small' : 'medium'}>
            <InputLabel>نقش کاربری</InputLabel>
            <Select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              label="نقش کاربری"
            >
              <MenuItem value="student">دانشجو</MenuItem>
              <MenuItem value="instructor">استاد</MenuItem>
            </Select>
          </StyledSelect>

          <StyledSelect variant="outlined" size={isMobile ? 'small' : 'medium'}>
            <InputLabel>رشته تحصیلی</InputLabel>
            <Select
              value={major}
              onChange={(e) => setMajor(e.target.value)}
              label="رشته تحصیلی"
              required
            >
              <MenuItem value="">
                <em>انتخاب رشته</em>
              </MenuItem>
              {majorOptions.map((m) => (
                <MenuItem key={m} value={m}>
                  {m}
                </MenuItem>
              ))}
            </Select>
          </StyledSelect>

          <StyledButton
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            startIcon={
              loading ? <CircularProgress size={20} color="inherit" /> : null
            }
          >
            {loading ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}
          </StyledButton>
        </Box>
      </FormContainer>

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          قبلاً حساب کاربری دارید؟{' '}
          <a
            href="/login"
            style={{
              color: theme.palette.primary.main,
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            وارد شوید
          </a>
        </Typography>
      </Box>
    </Container>
  );
};

export default Register;
