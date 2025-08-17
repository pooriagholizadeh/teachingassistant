import React from 'react';
import StudentList from '../components/Assignments/StudentList';

const AssignmentGradePage = () => {
  const courseId = '123'; // از URL بگیر یا props
  const assignmentId = '456'; // همینطور
  const token = localStorage.getItem('token');

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h1 className="text-xl font-bold mb-6">ویرایش نمره تمرین</h1>
      <StudentList
        courseId={courseId}
        assignmentId={assignmentId}
        token={token}
      />
    </div>
  );
};

export default AssignmentGradePage;
