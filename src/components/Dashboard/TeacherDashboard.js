import React, { useState, useEffect, useContext } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  Avatar,
  Divider,
  Chip,
  Paper,
  Container,
  Alert,
  Dialog, // اضافه شده
  DialogTitle, // اضافه شده
  DialogContent, // اضافه شده
  DialogActions, // اضافه شده
  DialogContentText, // اضافه شده
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete'; // اضافه شده
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/system';
import { ColorModeContext } from '../../theme';
import AddCourseModal from '../Courses/AddCourseModal';
import EditCourseModal from '../Courses/EditCourseModal';
import EnrollmentRequests from './EnrollmentRequests';
import EditProfileModal from '../Dashboard/modal/EditProfileModal';
// استایل‌های سفارشی
const DashboardCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
  borderLeft: `4px solid ${theme.palette.primary.main}`,
}));

const InstructorProfileCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  background:
    theme.palette.mode === 'dark'
      ? 'linear-gradient(45deg, #2c3e50 30%, #34495e 90%)'
      : 'linear-gradient(45deg, #f5f7fa 30%, #e4e8eb 90%)',
  borderRadius: '12px',
  boxShadow: theme.shadows[2],
}));

const TeacherDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [instructor, setInstructor] = useState(null);
  const [isProfileEditOpen, setIsProfileEditOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false); // اضافه شده
  const [courseToDelete, setCourseToDelete] = useState(null); // اضافه شده

  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/courses/my', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok) {
        setCourses(data);
      } else {
        setError(data.message || 'خطا در دریافت دروس');
      }
    } catch (err) {
      setError('خطا در برقراری ارتباط با سرور');
    } finally {
      setLoading(false);
    }
  };

  const fetchInstructorProfile = async () => {
    try {
      const res = await fetch(
        'http://localhost:5000/api/users/public-profile/me',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();
      if (res.ok) {
        setInstructor(data);
      } else {
        console.error(
          'خطا در دریافت اطلاعات استاد:',
          data.message || data.error
        );
      }
    } catch (err) {
      console.error('خطا در دریافت اطلاعات استاد:', err.message);
    }
  };

  useEffect(() => {
    fetchInstructorProfile();
    fetchCourses();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleAddCourse = async (newCourse) => {
    try {
      const response = await fetch('http://localhost:5000/api/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newCourse),
      });

      const data = await response.json();
      if (response.ok) {
        setCourses((prev) => [...prev, data]);
        setIsAddOpen(false);
      } else {
        alert(data.message || 'خطا در افزودن درس');
      }
    } catch (err) {
      alert('خطا در ارتباط با سرور');
    }
  };

  const handleEditCourse = async (updatedCourse) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/courses/${updatedCourse.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: updatedCourse.name,
            description: updatedCourse.description,
          }),
        }
      );

      const data = await response.json();
      if (response.ok) {
        setCourses((prev) =>
          prev.map((c) => (c.id === updatedCourse.id ? { ...c, ...data } : c))
        );
        setIsEditOpen(false);
      } else {
        alert(data.message || 'خطا در ویرایش درس');
      }
    } catch (err) {
      alert('خطا در ارتباط با سرور');
    }
  };

  // اضافه شدن تابع حذف درس
  const handleDeleteCourse = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/courses/${courseToDelete.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        setCourses((prev) => prev.filter((c) => c.id !== courseToDelete.id));
        setIsDeleteDialogOpen(false);
        setCourseToDelete(null);
      } else {
        const data = await response.json();
        alert(data.message || 'خطا در حذف درس');
      }
    } catch (err) {
      alert('خطا در ارتباط با سرور');
    }
  };

  const openDeleteModal = (course) => {
    setCourseToDelete(course);
    setIsDeleteDialogOpen(true);
  };

  const openEditModal = (course) => {
    setSelectedCourse(course);
    setIsEditOpen(true);
  };

  const handleSaveProfile = async (updatedProfile) => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/users/update-profile',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: updatedProfile.name,
            major: updatedProfile.major,
            academic_background: updatedProfile.academic_background,
            teaching_experience: updatedProfile.teaching_experience,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || 'خطا در ویرایش پروفایل');
      }

      setInstructor(data);
      setIsProfileEditOpen(false);
      return true;
    } catch (err) {
      console.error('Error saving profile:', err);
      alert(err.message || 'خطا در ذخیره تغییرات');
      return false;
    }
  };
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
        <Typography variant="h4" fontWeight="bold">
          داشبورد استاد
        </Typography>

        <Box display="flex" gap={1}>
          <Tooltip title="تغییر تم">
            <IconButton onClick={colorMode.toggleColorMode} color="inherit">
              {theme.palette.mode === 'dark' ? (
                <Brightness7Icon />
              ) : (
                <Brightness4Icon />
              )}
            </IconButton>
          </Tooltip>

          <Tooltip title="خروج">
            <IconButton onClick={handleLogout} color="error">
              <LogoutIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
      {/* پروفایل استاد */}
      {instructor && (
        <InstructorProfileCard elevation={3}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="flex-start"
          >
            <Box
              display="flex"
              alignItems="center"
              gap={3}
              flexWrap="wrap"
              flex={1}
            >
              <Avatar
                src={instructor.profileImage}
                sx={{ width: 80, height: 80 }}
              />

              <Box flex={1}>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  {instructor.name}
                </Typography>

                <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
                  <Chip
                    label={`تخصص: ${instructor.major || '—'}`}
                    color="primary"
                    size="small"
                  />
                  <Chip
                    label={`سابقه تدریس: ${
                      instructor.teaching_experience ||
                      instructor.research_papers ||
                      '—'
                    }`}
                    color="secondary"
                    size="small"
                  />
                </Box>

                <Typography variant="body2" color="text.secondary">
                  {instructor.academic_background || '—'}
                </Typography>
              </Box>
            </Box>

            <Tooltip title="ویرایش پروفایل">
              <IconButton
                onClick={() => setIsProfileEditOpen(true)}
                sx={{ alignSelf: 'flex-start' }}
              >
                <EditIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </InstructorProfileCard>
      )}
      {/* بخش دروس */}
      <Box mb={4}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Typography variant="h5" fontWeight="bold">
            دروس من
          </Typography>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setIsAddOpen(true)}
            sx={{ borderRadius: '12px' }}
          >
            درس جدید
          </Button>
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" py={6}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        ) : (
          <Box
            display="grid"
            gap={3}
            sx={{
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr 1fr',
                md: '1fr 1fr 1fr',
                lg: '1fr 1fr 1fr 1fr',
              },
            }}
          >
            {courses.map((course) => (
              <DashboardCard key={course.id}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {course.name}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" paragraph>
                    {course.description || 'بدون توضیحات'}
                  </Typography>

                  <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
                    <Chip
                      label={`رشته: ${course.to_study || '—'}`}
                      size="small"
                      variant="outlined"
                    />
                    <Chip
                      label={`ظرفیت: ${course.capacity || '—'}`}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                </CardContent>

                <Box p={2} display="flex" justifyContent="flex-end" gap={1}>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => openDeleteModal(course)}
                    sx={{ borderRadius: '8px' }}
                  >
                    حذف
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<EditIcon />}
                    onClick={() => openEditModal(course)}
                    sx={{ borderRadius: '8px' }}
                  >
                    ویرایش
                  </Button>
                </Box>
              </DashboardCard>
            ))}
          </Box>
        )}
      </Box>
      {/* درخواست‌های ثبت‌نام */}
      {instructor && (
        <Box mt={6}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            درخواست‌های ثبت‌نام
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <EnrollmentRequests instructorId={instructor.id} token={token} />
        </Box>
      )}
      {/* مودال‌ها */}
      <AddCourseModal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSave={handleAddCourse}
      />

      <EditCourseModal
        open={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        course={selectedCourse || {}}
        onSave={handleEditCourse}
      />

      <EditProfileModal
        open={isProfileEditOpen}
        onClose={() => setIsProfileEditOpen(false)}
        profile={instructor || {}}
        onSave={handleSaveProfile}
      />

      {/* مودال تایید حذف */}
      <Dialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
      >
        <DialogTitle>حذف درس</DialogTitle>
        <DialogContent>
          <DialogContentText>
            آیا از حذف درس **{courseToDelete?.name}** اطمینان دارید؟ این عمل
            غیرقابل بازگشت است.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDeleteDialogOpen(false)} color="primary">
            انصراف
          </Button>
          <Button onClick={handleDeleteCourse} color="error" autoFocus>
            حذف کن
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TeacherDashboard;
