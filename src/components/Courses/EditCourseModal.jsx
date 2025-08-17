import React, { useState, useEffect } from 'react';
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Divider,
  Chip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import UploadIcon from '@mui/icons-material/Upload';

const EditCourseModal = ({ open, onClose, onSave, course }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [materials, setMaterials] = useState([]);
  const [newMaterial, setNewMaterial] = useState({
    title: '',
    type: 'lecture_notes',
    file: null,
  });
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    if (course) {
      setName(course.name || '');
      setDescription(course.description || '');
      // در اینجا باید مواد درسی را از API دریافت کنید
      fetchMaterials(course.id);
    }
  }, [course]);

  const fetchMaterials = async (courseId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/courses/${courseId}/materials`
      );
      const data = await response.json();
      if (response.ok) {
        setMaterials(data);
      }
    } catch (err) {
      console.error('Error fetching materials:', err);
    }
  };

  const handleSubmit = () => {
    if (!name.trim()) return alert('نام درس الزامی است');
    onSave({
      id: course.id,
      name,
      description,
      materials, // اضافه کردن مواد درسی به داده‌های ذخیره شده
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewMaterial({ ...newMaterial, file });
    }
  };

  const addMaterial = async () => {
    if (!newMaterial.title || !newMaterial.file) return;

    const formData = new FormData();
    formData.append('title', newMaterial.title);
    formData.append('type', newMaterial.type);
    formData.append('file', newMaterial.file);

    try {
      const response = await fetch(
        `http://localhost:5000/api/courses/${course.id}/materials`,
        {
          method: 'POST',
          body: formData,
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setMaterials([...materials, data]);
        setNewMaterial({ title: '', type: 'lecture_notes', file: null });
      }
    } catch (err) {
      console.error('Error adding material:', err);
    }
  };

  const deleteMaterial = async (materialId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/courses/materials/${materialId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      if (response.ok) {
        setMaterials(materials.filter((m) => m.material_id !== materialId));
      }
    } catch (err) {
      console.error('Error deleting material:', err);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={styles.modal}>
        <Typography variant="h6" mb={2}>
          ویرایش درس
        </Typography>

        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
        >
          <Tab label="اطلاعات اصلی" />
          <Tab label="محتوای درسی" />
        </Tabs>

        {activeTab === 0 ? (
          <>
            <TextField
              label="نام درس"
              fullWidth
              value={name}
              onChange={(e) => setName(e.target.value)}
              sx={{ mt: 2 }}
            />
            <TextField
              label="توضیحات"
              fullWidth
              multiline
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              sx={{ mt: 2 }}
            />
          </>
        ) : (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              افزودن محتوای جدید:
            </Typography>

            <Box display="flex" gap={2} alignItems="center" mb={3}>
              <TextField
                label="عنوان محتوا"
                size="small"
                value={newMaterial.title}
                onChange={(e) =>
                  setNewMaterial({ ...newMaterial, title: e.target.value })
                }
              />

              <select
                value={newMaterial.type}
                onChange={(e) =>
                  setNewMaterial({ ...newMaterial, type: e.target.value })
                }
                style={{ padding: '8px', borderRadius: '4px' }}
              >
                <option value="lecture_notes">جزوه</option>
                <option value="reference">منبع</option>
                <option value="exam">نمونه سوال</option>
                <option value="syllabus">سرفصل</option>
              </select>

              <Button
                variant="outlined"
                component="label"
                startIcon={<UploadIcon />}
              >
                آپلود فایل
                <input type="file" hidden onChange={handleFileUpload} />
              </Button>

              {newMaterial.file && (
                <Chip
                  label={newMaterial.file.name}
                  onDelete={() =>
                    setNewMaterial({ ...newMaterial, file: null })
                  }
                />
              )}

              <Button
                variant="contained"
                onClick={addMaterial}
                disabled={!newMaterial.title || !newMaterial.file}
              >
                افزودن
              </Button>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" gutterBottom>
              محتوای موجود:
            </Typography>

            <List>
              {materials.map((material) => (
                <ListItem
                  key={material.material_id}
                  secondaryAction={
                    <IconButton
                      edge="end"
                      onClick={() => deleteMaterial(material.material_id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  }
                >
                  <ListItemText
                    primary={material.title}
                    secondary={`نوع: ${material.type} - تاریخ آپلود: ${new Date(
                      material.uploaded_at
                    ).toLocaleDateString('fa-IR')}`}
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        )}

        <Box display="flex" justifyContent="flex-end" mt={3}>
          <Button onClick={onClose} sx={{ mr: 1 }}>
            لغو
          </Button>
          <Button onClick={handleSubmit} variant="contained">
            ذخیره تغییرات
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

const styles = {
  modal: {
    width: 600,
    maxHeight: '80vh',
    overflowY: 'auto',
    bgcolor: 'background.paper',
    p: 3,
    mx: 'auto',
    mt: '5%',
    borderRadius: 2,
    boxShadow: 24,
  },
};

export default EditCourseModal;
