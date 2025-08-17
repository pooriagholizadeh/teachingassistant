// StudentDashboard.js
import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Divider,
  CircularProgress,
  IconButton,
  Tooltip,
  Button,
  Chip,
  Paper,
  useTheme,
  useMediaQuery,
  Stack,
  Alert,
  Container,
  TextField,
} from '@mui/material';
import { styled } from '@mui/system';
import LogoutIcon from '@mui/icons-material/Logout';
import SchoolIcon from '@mui/icons-material/School';
import EmailIcon from '@mui/icons-material/Email';
import BadgeIcon from '@mui/icons-material/Badge';
import BookIcon from '@mui/icons-material/Book';
import GradeIcon from '@mui/icons-material/Grade';
import AnnouncementIcon from '@mui/icons-material/Announcement';
import EditIcon from '@mui/icons-material/Edit';
import Modal from '@mui/material/Modal';
import axios from 'axios';

const DashboardCard = styled(Card)(({ theme }) => ({
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
  borderLeft: `4px solid ${theme.palette.primary.main}`,
}));

const InfoItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  marginBottom: theme.spacing(1),
}));

const StudentDashboard = () => {
  const [studentInfo, setStudentInfo] = useState(null);
  const [availableCourses, setAvailableCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const fetchStudentData = useCallback(async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/students/dashboard',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data; // ✅ داده‌ها را برگردانید
    } catch (error) {
      console.error(
        'Error fetching student dashboard:',
        error.response?.data || error.message
      );
      setError('خطا در دریافت اطلاعات داشبورد. لطفاً دوباره وارد شوید.');
      return null;
    }
  }, [token]);

  // ✅ تابع جدید برای واکشی دوره‌های قابل انتخاب
  const fetchAvailableCourses = useCallback(async () => {
    try {
      const res = await axios.get(
        'http://localhost:5000/api/students/available-courses',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setAvailableCourses(res.data);
    } catch (err) {
      console.error('خطا در دریافت دروس قابل انتخاب:', err);
      setError('خطا در دریافت لیست دروس قابل انتخاب.');
    }
  }, [token]);

  const handleEditProfile = async (updatedData) => {
    try {
      const response = await axios.put(
        'http://localhost:5000/api/users/profile-student',
        updatedData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const currentUser = JSON.parse(localStorage.getItem('user'));

      const updatedUser = { ...currentUser, ...response.data };

      setStudentInfo(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));

      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      setError('خطا در به‌روزرسانی پروفایل');
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      if (!token) {
        navigate('/login');
        return;
      }

      const student = await fetchStudentData();
      if (student) {
        setStudentInfo(student);
        // ✅ به جای fetchCourses، تابع جدید را صدا بزنید
        await fetchAvailableCourses();
      } else {
        navigate('/login');
        return;
      }

      setLoading(false);
    };

    fetchData();
  }, [navigate, token, fetchStudentData, fetchAvailableCourses]);

  const handleRequest = async (courseId) => {
    try {
      setRequesting(courseId);
      await axios.post(
        'http://localhost:5000/api/enrollment-requests/request',
        { courseId },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      // بعد از ارسال موفقیت‌آمیز درخواست، لیست دوره‌ها را دوباره واکشی کنید
      await fetchAvailableCourses();
    } catch (err) {
      console.error(err);
      setError('خطا در ارسال درخواست ثبت‌نام.');
    } finally {
      setRequesting(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return (
      <Box
        minHeight="100vh"
        display="flex"
        justifyContent="center"
        alignItems="center"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  if (!studentInfo) return null;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* هدر داشبورد */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
        flexDirection={isMobile ? 'column' : 'row'}
        gap={2}
      >
        <Typography variant="h3" fontWeight="bold">
          داشبورد دانشجو
        </Typography>

        <Box display="flex" gap={1}>
          <Button
            component={Link}
            to="/student/courses"
            variant="outlined"
            startIcon={<BookIcon />}
          >
            درس‌های من
          </Button>

          <Tooltip title="خروج">
            <IconButton onClick={handleLogout} color="error">
              <LogoutIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* اطلاعات شخصی */}
        <Grid item xs={12} md={6}>
          <DashboardCard>
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography variant="h5" fontWeight="bold">
                  <SchoolIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                  اطلاعات شخصی
                </Typography>
                <Tooltip title="ویرایش اطلاعات">
                  <IconButton onClick={() => setIsEditModalOpen(true)}>
                    <EditIcon />
                  </IconButton>
                </Tooltip>
              </Box>
              <Divider sx={{ mb: 3 }} />

              <InfoItem>
                <BadgeIcon color="primary" />
                <Typography>
                  <strong>نام:</strong> {studentInfo.name}
                </Typography>
              </InfoItem>

              <InfoItem>
                <EmailIcon color="primary" />
                <Typography>
                  <strong>ایمیل:</strong> {studentInfo.email}
                </Typography>
              </InfoItem>

              <InfoItem>
                <SchoolIcon color="primary" />
                <Typography>
                  <strong>شماره دانشجویی:</strong> {studentInfo.student_number}
                </Typography>
              </InfoItem>
            </CardContent>
          </DashboardCard>
        </Grid>

        {/* دوره‌های ثبت‌نام‌شده */}
        <Grid item xs={12} md={6}>
          <DashboardCard>
            <CardContent>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                <BookIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                دوره‌های ثبت‌نام‌شده
              </Typography>
              <Divider sx={{ mb: 3 }} />

              {studentInfo.enrolledCourses?.length ? (
                <Stack spacing={1}>
                  {studentInfo.enrolledCourses.map((course, index) => (
                    <Chip
                      key={index}
                      label={`${course.course_name} (استاد: ${course.instructor_name})`}
                      variant="outlined"
                      color="primary"
                      sx={{ mr: 1, mb: 1 }}
                    />
                  ))}
                </Stack>
              ) : (
                <Typography color="text.secondary">
                  هیچ دوره‌ای ثبت‌نام نشده است.
                </Typography>
              )}
            </CardContent>
          </DashboardCard>
        </Grid>

        {/* نمرات */}
        <Grid item xs={12} md={6}>
          <DashboardCard>
            <CardContent>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                <GradeIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                نمرات
              </Typography>
              <Divider sx={{ mb: 3 }} />

              {studentInfo.grades?.length ? (
                <Box>
                  {studentInfo.grades.map((grade, index) => (
                    <Box
                      key={index}
                      display="flex"
                      justifyContent="space-between"
                      mb={2}
                    >
                      <Typography>{grade.course_name}</Typography>
                      <Chip
                        label={grade.grade}
                        color={grade.grade >= 12 ? 'success' : 'error'}
                        variant="outlined"
                      />
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography color="text.secondary">
                  نمره‌ای ثبت نشده است.
                </Typography>
              )}
            </CardContent>
          </DashboardCard>
        </Grid>

        {/* اطلاعیه‌ها */}
        <Grid item xs={12} md={6}>
          <DashboardCard>
            <CardContent>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                <AnnouncementIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                اطلاعیه‌ها
              </Typography>
              <Divider sx={{ mb: 3 }} />

              {studentInfo.announcements?.length ? (
                <Stack spacing={2}>
                  {studentInfo.announcements.map((note, index) => (
                    <Paper
                      key={index}
                      elevation={0}
                      sx={{ p: 2, bgcolor: theme.palette.grey[100] }}
                    >
                      <Typography>{note}</Typography>
                    </Paper>
                  ))}
                </Stack>
              ) : (
                <Typography color="text.secondary">
                  اطلاعیه‌ای موجود نیست.
                </Typography>
              )}
            </CardContent>
          </DashboardCard>
        </Grid>

        {/* درس‌های قابل انتخاب */}
        <Grid item xs={12}>
          <DashboardCard>
            <CardContent>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                <BookIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                درس‌های قابل انتخاب
              </Typography>
              <Divider sx={{ mb: 3 }} />

              {availableCourses.length ? (
                <Grid container spacing={2}>
                  {availableCourses.map((course, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <Paper elevation={2} sx={{ p: 2, borderRadius: '8px' }}>
                        <Typography
                          variant="subtitle1"
                          fontWeight="bold"
                          gutterBottom
                        >
                          {course.name}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          gutterBottom
                        >
                          استاد: {course.instructor_name}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          gutterBottom
                        >
                          ظرفیت: {course.enrolled_count}/{course.capacity}
                        </Typography>

                        <Box mt={2} display="flex" justifyContent="flex-end">
                          <Button
                            variant="contained"
                            onClick={() => handleRequest(course.id)}
                            disabled={requesting === course.id}
                            startIcon={
                              requesting === course.id ? (
                                <CircularProgress size={20} color="inherit" />
                              ) : null
                            }
                          >
                            {requesting === course.id
                              ? 'در حال ارسال...'
                              : 'درخواست ثبت‌نام'}
                          </Button>
                        </Box>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Typography color="text.secondary">
                  همه‌ی درس‌های مناسب شما ثبت‌نام شده‌اند یا در دسترس نیستند.
                </Typography>
              )}
            </CardContent>
          </DashboardCard>
        </Grid>
      </Grid>
      <Modal
        open={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Paper sx={{ width: '90%', maxWidth: 600, p: 3 }}>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            ویرایش اطلاعات شخصی
          </Typography>
          <Divider sx={{ mb: 3 }} />

          <Box
            component="form"
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              handleEditProfile({
                name: formData.get('name'),
                student_number: formData.get('student_number'),
              });
            }}
          >
            <TextField
              name="name"
              label="نام کامل"
              defaultValue={studentInfo.name}
              fullWidth
              margin="normal"
            />

            <TextField
              name="student_number"
              label="شماره دانشجویی"
              defaultValue={studentInfo.student_number}
              fullWidth
              margin="normal"
            />

            <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
              <Button
                variant="outlined"
                onClick={() => setIsEditModalOpen(false)}
              >
                انصراف
              </Button>
              <Button type="submit" variant="contained" color="primary">
                ذخیره تغییرات
              </Button>
            </Box>
          </Box>
        </Paper>
      </Modal>
    </Container>
  );
};

export default StudentDashboard;
