// CourseDetail.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Box,
  Typography,
  Paper,
  Divider,
  CircularProgress,
  Alert,
  Container,
  Grid,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Modal,
  Fade,
} from '@mui/material';
import {
  School as SchoolIcon,
  Description as DescriptionIcon,
  Person as PersonIcon,
  Assignment as AssignmentIcon,
  AttachFile as AttachFileIcon,
  ExitToApp as ExitToAppIcon,
} from '@mui/icons-material';
import { styled } from '@mui/system';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  marginTop: theme.spacing(4),
  borderRadius: theme.spacing(2),
  boxShadow: theme.shadows[6],
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: theme.shadows[12],
  },
}));

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    const fetchCourseDetails = async () => {
      if (!token) {
        navigate('/login');
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `http://localhost:5000/api/courses/${courseId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setCourse(response.data);
      } catch (err) {
        console.error('Error fetching course details:', err);
        setError('خطا در دریافت جزئیات درس.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetails();
  }, [courseId, token, navigate]);

  const handleUnenroll = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/courses/${courseId}/unenroll`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert('شما با موفقیت از این درس حذف شدید.');
      navigate('/student/dashboard');
    } catch (err) {
      console.error('Error unenrolling from course:', err);
      setError('خطا در لغو ثبت‌نام. لطفاً دوباره تلاش کنید.');
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="80vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  if (!course) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="warning">درس مورد نظر یافت نشد.</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <StyledPaper>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h4" fontWeight="bold" color="primary">
            {course.name}
          </Typography>
          <Button
            variant="outlined"
            color="error"
            startIcon={<ExitToAppIcon />}
            onClick={() => setOpenModal(true)}
          >
            لغو ثبت‌نام
          </Button>
        </Box>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Box mb={2}>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <PersonIcon color="action" sx={{ mr: 1 }} />
                استاد
              </Typography>
              <Typography variant="body1" mt={1}>
                {course.instructor_name || 'نامشخص'}
              </Typography>
            </Box>

            <Box mb={2}>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <DescriptionIcon color="action" sx={{ mr: 1 }} />
                توضیحات
              </Typography>
              <Typography variant="body1" mt={1} color="text.secondary">
                {course.description || 'توضیحاتی برای این درس ثبت نشده است.'}
              </Typography>
            </Box>

            <Box>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <SchoolIcon color="action" sx={{ mr: 1 }} />
                رشته تحصیلی
              </Typography>
              <Chip
                label={course.to_study}
                color="primary"
                variant="outlined"
                sx={{ mt: 1 }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box mb={3}>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <AssignmentIcon color="action" sx={{ mr: 1 }} />
                فایل‌های درسی
              </Typography>
              {course.course_plan_path ? (
                <List>
                  <ListItem disablePadding>
                    <ListItemIcon>
                      <AttachFileIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText
                      primary="برنامه درسی"
                      secondary={
                        <a
                          href={`http://localhost:5000${course.course_plan_path}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          دانلود فایل
                        </a>
                      }
                    />
                  </ListItem>
                </List>
              ) : (
                <Typography color="text.secondary" mt={1}>
                  فایلی برای برنامه درسی وجود ندارد.
                </Typography>
              )}
            </Box>

            <Divider sx={{ mb: 3 }} />

            <Box>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <AssignmentIcon color="action" sx={{ mr: 1 }} />
                فایل‌های امتحانی
              </Typography>
              {course.exam_files?.length > 0 ? (
                <List>
                  {course.exam_files.map((file, index) => (
                    <ListItem key={index} disablePadding>
                      <ListItemIcon>
                        <AttachFileIcon color="primary" />
                      </ListItemIcon>
                      <ListItemText
                        primary={`فایل امتحان ${index + 1}`}
                        secondary={
                          <a
                            href={`http://localhost:5000${file}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            دانلود فایل
                          </a>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography color="text.secondary" mt={1}>
                  فایلی برای امتحانات وجود ندارد.
                </Typography>
              )}
            </Box>
          </Grid>
        </Grid>
      </StyledPaper>

      {/* Modal for Unenroll Confirmation */}
      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        aria-labelledby="unenroll-modal-title"
      >
        <Fade in={openModal}>
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 400,
              bgcolor: 'background.paper',
              boxShadow: 24,
              p: 4,
              borderRadius: 2,
            }}
          >
            <Typography id="unenroll-modal-title" variant="h6" component="h2">
              تایید لغو ثبت‌نام
            </Typography>
            <Typography sx={{ mt: 2 }}>
              آیا مطمئنید که می‌خواهید از این درس لغو ثبت‌نام کنید؟
            </Typography>
            <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
              <Button onClick={() => setOpenModal(false)} variant="outlined">
                انصراف
              </Button>
              <Button
                onClick={handleUnenroll}
                variant="contained"
                color="error"
              >
                لغو ثبت‌نام
              </Button>
            </Box>
          </Box>
        </Fade>
      </Modal>
    </Container>
  );
};

export default CourseDetail;
