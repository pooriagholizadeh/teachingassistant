import React, { useState } from 'react';
import axios from 'axios';

const EditCourse = () => {
  const [description, setDescription] = useState('');
  const [references, setReferences] = useState(['']);
  const [syllabus, setSyllabus] = useState(['']);
  const [coursePlanFile, setCoursePlanFile] = useState(null);
  const [examFiles, setExamFiles] = useState([]);
  const [message, setMessage] = useState('');

  const handleListChange = (setter, list, index, value) => {
    const updated = [...list];
    updated[index] = value;
    setter(updated);
  };

  const handleAddItem = (setter, list) => {
    setter([...list, '']);
  };

  const handleRemoveItem = (setter, list, index) => {
    const updated = list.filter((_, i) => i !== index);
    setter(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('description', description);
    references.forEach((ref, i) => formData.append(`references[${i}]`, ref));
    syllabus.forEach((s, i) => formData.append(`syllabus[${i}]`, s));

    if (coursePlanFile) {
      formData.append('coursePlan', coursePlanFile);
    }

    examFiles.forEach((file, i) => {
      formData.append(`examFiles[${i}]`, file);
    });

    try {
      const response = await axios.post(
        'http://localhost:5000/api/courses/update',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setMessage('✅ اطلاعات با موفقیت ذخیره شد.');
    } catch (err) {
      console.error('Error uploading:', err);
      setMessage('❌ خطا در ذخیره اطلاعات.');
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">ویرایش اطلاعات درس</h2>

      {message && (
        <p className="mb-4 text-center text-sm font-medium text-blue-600">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* معرفی درس */}
        <div>
          <label className="block font-semibold mb-1">معرفی درس</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded p-2"
            rows="4"
          />
        </div>

        {/* منابع */}
        <div>
          <label className="block font-semibold mb-1">مراجع</label>
          {references.map((ref, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={ref}
                onChange={(e) =>
                  handleListChange(
                    setReferences,
                    references,
                    index,
                    e.target.value
                  )
                }
                className="flex-grow border rounded p-2"
              />
              <button
                type="button"
                onClick={() =>
                  handleRemoveItem(setReferences, references, index)
                }
                className="text-red-500"
              >
                ❌
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => handleAddItem(setReferences, references)}
            className="text-blue-600"
          >
            + افزودن مرجع
          </button>
        </div>

        {/* سرفصل‌ها */}
        <div>
          <label className="block font-semibold mb-1">سرفصل‌ها</label>
          {syllabus.map((s, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={s}
                onChange={(e) =>
                  handleListChange(setSyllabus, syllabus, index, e.target.value)
                }
                className="flex-grow border rounded p-2"
              />
              <button
                type="button"
                onClick={() => handleRemoveItem(setSyllabus, syllabus, index)}
                className="text-red-500"
              >
                ❌
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => handleAddItem(setSyllabus, syllabus)}
            className="text-blue-600"
          >
            + افزودن سرفصل
          </button>
        </div>

        {/* طرح درس */}
        <div>
          <label className="block font-semibold mb-1">طرح درس (PDF)</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setCoursePlanFile(e.target.files[0])}
            className="block"
          />
          {coursePlanFile && (
            <p className="text-sm mt-1 text-green-600">
              فایل انتخاب‌شده: {coursePlanFile.name}
            </p>
          )}
        </div>

        {/* نمونه امتحانات */}
        <div>
          <label className="block font-semibold mb-1">
            نمونه امتحانات (PDF, JPG, PNG)
          </label>
          <input
            type="file"
            multiple
            accept=".pdf, image/*"
            onChange={(e) => setExamFiles([...e.target.files])}
            className="block"
          />
          {examFiles.length > 0 && (
            <ul className="text-sm mt-1 list-disc pl-5 text-blue-700">
              {examFiles.map((file, index) => (
                <li key={index}>{file.name}</li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
        >
          ذخیره اطلاعات
        </button>
      </form>
    </div>
  );
};

export default EditCourse;
