import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Typography, Box, CircularProgress } from '@mui/material';

const CourseDetails = ({ token }) => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourseDetails = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/courses/${courseId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setCourse(res.data);
      } catch (err) {
        setError('خطا در دریافت جزئیات درس');
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetails();
  }, [courseId, token]);

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        {course.name}
      </Typography>

      <Typography variant="body1" mb={3}>
        {course.description}
      </Typography>

      <Box mb={3}>
        <Typography variant="h6">تمرین‌ها</Typography>
        {/* اینجا بعداً لیست تمرین‌ها میاد */}
      </Box>

      <Box mb={3}>
        <Typography variant="h6">مراجع درس</Typography>
        {/* اینجا لیست مراجع درس میاد */}
      </Box>

      <Box mb={3}>
        <Typography variant="h6">نمونه امتحان</Typography>
        {/* اینجا لینک یا فایل نمونه امتحان */}
      </Box>

      <Box mb={3}>
        <Typography variant="h6">نظرسنجی‌ها</Typography>
        {/* اینجا نظرسنجی‌ها */}
      </Box>
    </Box>
  );
};

export default CourseDetails;
