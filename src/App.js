import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import TeacherDashboard from './components/Dashboard/TeacherDashboard';
import StudentDashboard from './components/Dashboard/StudentDashboard';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import EditCourse from './pages/EditCourse';
import InstructorProfile from './pages/InstructorProfile';
import PrivateRoute from './components/PrivateRoute';
import AssignmentGradePage from './pages/AssignmentGradePage';
import MyCourses from './pages/Student/MyCourses';
import CourseDetails from './pages/Student/CourseDetails';
import { ColorModeContext, useMode } from './theme';
import { CssBaseline, ThemeProvider } from '@mui/material';

const App = () => {
  const [user, setUser] = React.useState(null);
  const [theme, colorMode] = useMode();

  const token = localStorage.getItem('token');

  React.useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      setUser(storedUser ? JSON.parse(storedUser) : null);
    } catch (error) {
      console.error('Error parsing user data:', error);
    }
  }, []);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/edit-course/:id" element={<EditCourse />} />

            <Route
              path="/assignments/:assignmentId/grade"
              element={
                <PrivateRoute>
                  <AssignmentGradePage />
                </PrivateRoute>
              }
            />

            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  {user?.role === 'instructor' ? (
                    <TeacherDashboard />
                  ) : (
                    <StudentDashboard />
                  )}
                </PrivateRoute>
              }
            />
          </Routes>
          <Routes>
            <Route path="/student/courses" element={<MyCourses />} />
          </Routes>
          <Routes>
            <Route
              path="/student/courses/:courseId"
              element={<CourseDetails token={token} />}
            />
          </Routes>
        </Router>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};

export default App;
