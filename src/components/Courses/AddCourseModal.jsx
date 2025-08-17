import React, { useState } from 'react';
import { Modal, Box, Typography, TextField, Button } from '@mui/material';

const AddCourseModal = ({ open, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) return alert('نام درس الزامی است');
    onSave({ name, description }); // حذف to_study
    setName('');
    setDescription('');
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={styles.modal}>
        <Typography variant="h6" mb={2}>
          افزودن درس جدید
        </Typography>
        <TextField
          label="نام درس"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TextField
          label="توضیحات"
          fullWidth
          multiline
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Box display="flex" justifyContent="flex-end">
          <Button onClick={onClose} sx={{ mr: 1 }}>
            لغو
          </Button>
          <Button onClick={handleSubmit} variant="contained">
            ثبت
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

const styles = {
  modal: {
    width: 400,
    bgcolor: 'background.paper',
    p: 3,
    mx: 'auto',
    mt: '10%',
    borderRadius: 2,
    boxShadow: 24,
  },
};

export default AddCourseModal;
