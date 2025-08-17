import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  CircularProgress,
  Alert,
  Avatar,
  CardHeader,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import BookIcon from '@mui/icons-material/Book'; // یک آیکون جذاب برای عنوان

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('شما وارد حساب کاربری خود نشده‌اید.');
          setLoading(false);
          return;
        }

        const { data } = await axios.get(
          'http://localhost:5000/api/students/my-courses',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setCourses(data);
      } catch (err) {
        console.error('Error loading courses:', err);
        setError('خطا در دریافت لیست درس‌ها. لطفاً دوباره امتحان کنید.');
      } finally {
        setLoading(false);
      }
    };

    fetchMyCourses();
  }, []);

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

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
          <BookIcon />
        </Avatar>
        <Typography variant="h4" component="h1" fontWeight="bold">
          درس‌های من
        </Typography>
      </Box>

      {courses.length === 0 ? (
        <Alert severity="info" sx={{ mt: 3 }}>
          شما در هیچ درسی ثبت‌نام نکرده‌اید.
        </Alert>
      ) : (
        <Grid container spacing={4}>
          {courses.map((course) => (
            <Grid item xs={12} sm={6} md={4} key={course.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <CardHeader
                  title={<Typography variant="h6">{course.name}</Typography>}
                  subheader={
                    <Typography color="text.secondary">
                      استاد: {course.instructor_name}
                    </Typography>
                  }
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    {course.description || 'توضیحاتی برای این درس موجود نیست.'}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={() => navigate(`/student/courses/${course.id}`)}
                  >
                    مشاهده جزئیات
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default MyCourses;
