import axios from 'axios';

const API_BASE = 'http://localhost:5000/api'; // آدرس سرور بک‌اند شما

export const fetchStudentsByCourse = async (courseId, token) => {
  const res = await axios.get(`${API_BASE}/courses/${courseId}/students`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const fetchSubmission = async (assignmentId, studentId, token) => {
  const res = await axios.get(
    `${API_BASE}/submissions/${assignmentId}/${studentId}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};

export const updateGrade = async (assignmentId, data, token) => {
  const res = await axios.patch(
    `${API_BASE}/assignments/${assignmentId}/grade`,
    data,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};
