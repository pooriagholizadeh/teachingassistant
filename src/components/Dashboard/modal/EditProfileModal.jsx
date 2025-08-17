import React, { useState } from 'react';
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  CircularProgress,
} from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '90%', sm: '80%', md: '600px' },
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: '12px',
};

const EditProfileModal = ({ open, onClose, profile, onSave }) => {
  const [formData, setFormData] = useState(profile || {});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave(formData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          ویرایش پروفایل
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={3} mt={2}>
            <TextField
              name="name"
              label="نام کامل"
              value={formData.name || ''}
              onChange={handleChange}
              fullWidth
              required
            />

            <TextField
              name="major"
              label="تخصص"
              value={formData.major || ''}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              name="teaching_experience"
              label="سابقه تدریس"
              value={
                formData.teaching_experience || formData.research_papers || ''
              }
              onChange={handleChange}
              fullWidth
            />

            <TextField
              name="academic_background"
              label="سوابق تحصیلی"
              multiline
              rows={4}
              value={formData.academic_background || ''}
              onChange={handleChange}
              fullWidth
            />

            <Box display="flex" justifyContent="flex-end" gap={2}>
              <Button onClick={onClose} variant="outlined">
                انصراف
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                startIcon={loading && <CircularProgress size={20} />}
              >
                ذخیره تغییرات
              </Button>
            </Box>
          </Stack>
        </form>
      </Box>
    </Modal>
  );
};

export default EditProfileModal;
