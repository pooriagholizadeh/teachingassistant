import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');

  if (!token) {
    // اگر توکن موجود نباشه، کاربر به صفحه ورود هدایت می‌شه
    return <Navigate to="/register" />;
  }

  return children;
};

export default PrivateRoute;
