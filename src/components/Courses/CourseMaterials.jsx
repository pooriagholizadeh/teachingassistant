import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  Button,
  Chip,
  Divider,
  Link,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';

const CourseMaterials = ({ courseId }) => {
  const [materials, setMaterials] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const fetchMaterials = async () => {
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

    fetchMaterials();
  }, [courseId]);

  const filteredMaterials =
    activeTab === 'all'
      ? materials
      : materials.filter((m) => m.type === activeTab);

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        محتوای درسی
      </Typography>

      <Tabs
        value={activeTab}
        onChange={(e, newValue) => setActiveTab(newValue)}
        sx={{ mb: 3 }}
      >
        <Tab label="همه" value="all" />
        <Tab label="جزوات" value="lecture_notes" />
        <Tab label="نمونه سوالات" value="exam" />
        <Tab label="منابع" value="reference" />
        <Tab label="سرفصل" value="syllabus" />
      </Tabs>

      <List>
        {filteredMaterials.map((material) => (
          <ListItem
            key={material.material_id}
            secondaryAction={
              <Button
                variant="outlined"
                size="small"
                startIcon={<DownloadIcon />}
                component="a"
                href={`http://localhost:5000/${material.file_path}`}
                download
              >
                دانلود
              </Button>
            }
          >
            <ListItemText
              primary={material.title}
              secondary={
                <>
                  <Chip label={material.type} size="small" sx={{ mr: 1 }} />
                  {new Date(material.uploaded_at).toLocaleDateString('fa-IR')}
                </>
              }
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default CourseMaterials;
