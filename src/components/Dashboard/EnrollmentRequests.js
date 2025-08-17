import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Snackbar,
  CircularProgress,
  Alert,
  Box,
  Chip,
  Divider,
  Avatar,
  useTheme,
  Paper,
  Stack,
  Tooltip,
} from '@mui/material';
import { styled } from '@mui/system';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import PersonIcon from '@mui/icons-material/Person';
import BookIcon from '@mui/icons-material/Book';
import EventIcon from '@mui/icons-material/Event';

// استایل‌های سفارشی
const RequestCard = styled(Card)(({ theme }) => ({
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: theme.shadows[4],
  },
  borderLeft: `4px solid ${theme.palette.primary.main}`,
}));

const StatusButton = styled(Button)(({ theme, status }) => ({
  fontWeight: 'bold',
  borderRadius: '8px',
  textTransform: 'none',
  padding: '8px 16px',
  ...(status === 'approve' && {
    backgroundColor: theme.palette.success.main,
    '&:hover': {
      backgroundColor: theme.palette.success.dark,
    },
  }),
  ...(status === 'reject' && {
    backgroundColor: theme.palette.error.main,
    '&:hover': {
      backgroundColor: theme.palette.error.dark,
    },
  }),
}));

const EnrollmentRequests = ({ token }) => {
  const [requests, setRequests] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });
  const [isLoading, setIsLoading] = useState(true);

  const theme = useTheme();

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get(
          'http://localhost:5000/api/enrollment-requests/instructor',
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setRequests(res.data);
      } catch (err) {
        console.error('خطا در دریافت درخواست‌ها', err);
        setSnackbar({
          open: true,
          message: 'خطا در دریافت درخواست‌ها',
          severity: 'error',
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchRequests();
  }, [token]);

  const handleAction = async (requestId, action) => {
    if (loadingId === requestId) return;
    if (action !== 'approve' && action !== 'reject') return;
    if (!token) {
      setSnackbar({
        open: true,
        message: 'لطفاً وارد حساب کاربری خود شوید',
        severity: 'error',
      });
      return;
    }

    try {
      setLoadingId(requestId);

      const url = `http://localhost:5000/api/enrollment-requests/${action}/${requestId}`;
      const method = action === 'approve' ? 'post' : 'delete';

      await axios({
        method,
        url,
        headers: { Authorization: `Bearer ${token}` },
      });

      setRequests((prev) => prev.filter((req) => req.id !== requestId));
      setSnackbar({
        open: true,
        message: action === 'approve' ? 'درخواست تأیید شد' : 'درخواست رد شد',
        severity: 'success',
      });
    } catch (err) {
      console.error('Action failed:', err);
      setSnackbar({
        open: true,
        message: 'عملیات انجام نشد',
        severity: 'error',
      });
    } finally {
      setLoadingId(null);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fa-IR', options);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: '12px',
        background: theme.palette.background.paper,
      }}
    >
      <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
        درخواست‌های ثبت‌نام
      </Typography>
      <Divider sx={{ mb: 4 }} />

      {isLoading ? (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      ) : requests.length === 0 ? (
        <Box textAlign="center" py={4}>
          <Typography variant="body1" color="text.secondary">
            در حال حاضر درخواست ثبت‌نامی وجود ندارد
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {requests.map((req) => (
            <Grid item xs={12} md={6} lg={4} key={req.request_id}>
              <RequestCard>
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={2} mb={2}>
                    <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                      <PersonIcon />
                    </Avatar>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {req.student_name}
                    </Typography>
                  </Stack>

                  <Box display="flex" alignItems="center" mb={1}>
                    <BookIcon color="primary" sx={{ mr: 1 }} />
                    <Typography variant="body1">{req.course_name}</Typography>
                  </Box>

                  <Box display="flex" alignItems="center" mb={3}>
                    <EventIcon color="secondary" sx={{ mr: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(req.request_date)}
                    </Typography>
                  </Box>

                  <Box display="flex" justifyContent="space-between" mt={3}>
                    <Tooltip title="تأیید درخواست">
                      <StatusButton
                        variant="contained"
                        status="approve"
                        onClick={() => handleAction(req.id, 'approve')}
                        disabled={loadingId === req.request_id}
                        startIcon={
                          loadingId === req.request_id ? (
                            <CircularProgress size={20} color="inherit" />
                          ) : (
                            <CheckCircleIcon />
                          )
                        }
                      >
                        تأیید
                      </StatusButton>
                    </Tooltip>

                    <Tooltip title="رد درخواست">
                      <StatusButton
                        variant="contained"
                        status="reject"
                        onClick={() => handleAction(req.id, 'reject')}
                        disabled={loadingId === req.request_id}
                        startIcon={
                          loadingId === req.request_id ? (
                            <CircularProgress size={20} color="inherit" />
                          ) : (
                            <CancelIcon />
                          )
                        }
                      >
                        رد
                      </StatusButton>
                    </Tooltip>
                  </Box>
                </CardContent>
              </RequestCard>
            </Grid>
          ))}
        </Grid>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default EnrollmentRequests;
