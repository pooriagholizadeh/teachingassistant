import React, { useEffect, useState } from 'react';
import {
  fetchStudentsByCourse,
  fetchSubmission,
  updateGrade,
} from '../../services/gradeService';
import EditGradeModal from './EditGradeModal';

const StudentList = ({ courseId, assignmentId, token }) => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [modalData, setModalData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadStudents = async () => {
      const data = await fetchStudentsByCourse(courseId, token);
      setStudents(data);
    };
    loadStudents();
  }, [courseId, token]);

  const openModal = async (student) => {
    const data = await fetchSubmission(assignmentId, student.id, token);
    setSelectedStudent(student);
    setModalData(data);
    setIsModalOpen(true);
  };

  const handleGradeSubmit = async (updatedData) => {
    await updateGrade(
      assignmentId,
      {
        studentId: selectedStudent.id,
        ...updatedData,
        courseId, // برای چک دستیار
      },
      token
    );

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-4">
      {students.map((student) => (
        <div
          key={student.id}
          className="flex justify-between items-center border p-4 rounded shadow-sm"
        >
          <span>{student.full_name}</span>
          <button
            className="bg-blue-500 text-white px-4 py-1 rounded"
            onClick={() => openModal(student)}
          >
            ویرایش نمره
          </button>
        </div>
      ))}
      {selectedStudent && (
        <EditGradeModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          student={selectedStudent}
          onSubmit={handleGradeSubmit}
          initialData={modalData}
        />
      )}
    </div>
  );
};

export default StudentList;
