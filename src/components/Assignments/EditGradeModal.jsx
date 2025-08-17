import React from 'react';
import { Dialog } from '@headlessui/react';
import { motion } from 'framer-motion';

const EditGradeModal = ({
  isOpen,
  onClose,
  student,
  onSubmit,
  initialData,
}) => {
  const [grade, setGrade] = React.useState(initialData?.grade || '');
  const [feedback, setFeedback] = React.useState(initialData?.feedback || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ grade, feedback });
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed z-50 inset-0">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      <div className="flex items-center justify-center h-screen p-4">
        <motion.div
          className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <Dialog.Title className="text-lg font-bold mb-4">
            ویرایش نمره برای {student.full_name}
          </Dialog.Title>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm">نمره:</label>
              <input
                type="number"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full border rounded p-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm">بازخورد:</label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full border rounded p-2"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="bg-gray-200 px-4 py-2 rounded"
              >
                بستن
              </button>
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                ذخیره
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </Dialog>
  );
};

export default EditGradeModal;
