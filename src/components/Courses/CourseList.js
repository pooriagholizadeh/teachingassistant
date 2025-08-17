import React, { useState, useEffect } from 'react';

import axios from 'axios';

const CourseList = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await axios.get('/api/courses');

        setCourses(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div>
            <h2>Courses</h2>     {' '}
      <ul>
               {' '}
        {courses.map((course) => (
          <li key={course.id}>{course.title}</li>
        ))}
             {' '}
      </ul>
         {' '}
    </div>
  );
};

export default CourseList;
