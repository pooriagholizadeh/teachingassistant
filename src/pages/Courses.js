import React, { useState, useEffect } from 'react';
import { Card, CardContent, Typography, Grid } from '@mui/material';
import axios from 'axios';
import EditCourseModal from '../components/Courses/EditCourseModal'; // Adjust the import path as necessary
import Button from '@mui/material/Button';
import AddCourseModal from '../components/Courses/AddCourseModal';
const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleEditClick = (course) => {
    setSelectedCourse(course);
    setIsEditOpen(true);
  };

  const handleUpdateCourse = async (updatedCourse) => {
    try {
      await axios.put(
        `http://localhost:5000/api/courses/${updatedCourse.id}`,
        updatedCourse,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchCourses(); // داده‌ها رو مجدد بگیر
    } catch (error) {
      console.error('خطا در به‌روزرسانی:', error);
    }
  };

  const handleAddCourse = async (newCourse) => {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.post(
        'http://localhost:5000/api/courses',
        newCourse,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setCourses([...courses, res.data]);
    } catch (error) {
      console.error('خطا در افزودن درس:', error);
    }
  };

  const fetchCourses = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await axios.get('http://localhost:5000/api/courses', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>
        Courses
      </Typography>
      <Grid container spacing={3}>
        {courses.map((course) => (
          <Grid item xs={12} sm={6} md={4} key={course.id}>
            <Card>
              <CardContent>
                <Typography variant="h5">{course.title}</Typography>
                <Typography color="textSecondary">
                  {course.description}
                </Typography>
                <Typography color="textSecondary">
                  Professor ID: {course.professor_id}
                </Typography>
                <Button
                  variant="outlined"
                  color="primary"
                  onClick={() => handleEditClick(course)}
                  sx={{ mt: 2 }}
                >
                  ویرایش
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <EditCourseModal
        open={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        course={selectedCourse}
        onSave={handleUpdateCourse}
      />
      <Button
        variant="contained"
        color="primary"
        onClick={() => setIsAddOpen(true)}
        sx={{ mb: 2 }}
      >
        افزودن درس جدید
      </Button>
      <AddCourseModal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSave={handleAddCourse}
      />
    </div>
  );
};

export default Courses;
