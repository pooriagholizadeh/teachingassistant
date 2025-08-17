import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const InstructorProfile = () => {
  const { id } = useParams();
  const [instructor, setInstructor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInstructor = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/instructors/${id}`
        );
        setInstructor(response.data);
      } catch (error) {
        console.error('خطا در دریافت اطلاعات استاد:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstructor();
  }, [id]);

  if (loading) return <p>در حال بارگذاری...</p>;
  if (!instructor) return <p>استاد پیدا نشد.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-2xl mt-6">
      <h1 className="text-2xl font-bold mb-2">{instructor.name}</h1>

      <div className="mb-4">
        <h2 className="text-xl font-semibold">🎓 سوابق علمی</h2>
        <p className="mt-1 whitespace-pre-line">
          {instructor.academic_background || 'اطلاعاتی وارد نشده است.'}
        </p>
      </div>

      <div className="mb-4">
        <h2 className="text-xl font-semibold">📘 مقالات پژوهشی</h2>
        <p className="mt-1 whitespace-pre-line">
          {instructor.research_papers || 'اطلاعاتی وارد نشده است.'}
        </p>
      </div>

      <div className="mb-4">
        <h2 className="text-xl font-semibold">📚 دروس ارائه‌شده</h2>
        {instructor.courses.length === 0 ? (
          <p>هیچ درسی یافت نشد.</p>
        ) : (
          <ul className="list-disc list-inside">
            {instructor.courses.map((course) => (
              <li key={course.id}>
                <strong>{course.name}</strong> -{' '}
                {course.description || 'بدون توضیح'}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h2 className="text-xl font-semibold">⭐ نظرات دانشجویان</h2>
        {instructor.evaluations.length === 0 ? (
          <p>نظری ثبت نشده است.</p>
        ) : (
          <ul className="space-y-2 mt-2">
            {instructor.evaluations.map((e, index) => (
              <li key={index} className="border p-3 rounded-md">
                <div className="text-yellow-600">امتیاز: {e.rating} / 5</div>
                <div className="text-gray-700 mt-1 whitespace-pre-line">
                  {e.feedback || 'بدون نظر'}
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  تاریخ: {new Date(e.created_at).toLocaleDateString()}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default InstructorProfile;
