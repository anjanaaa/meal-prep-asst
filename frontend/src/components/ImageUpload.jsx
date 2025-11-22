import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Chip,
  Stack,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import { processImage } from '../services/api';

function ImageUpload({ onIngredientsDetected }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [detectedIngredients, setDetectedIngredients] = useState([]);

  const handleImageSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      setError(null);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcessImage = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await processImage(selectedImage);

      if (result.success && result.ingredients) {
        setDetectedIngredients(result.ingredients);
        onIngredientsDetected(result.ingredients);
      } else {
        setError('No ingredients detected in the image');
      }
    } catch (err) {
      setError(err.message || 'Failed to process image');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setDetectedIngredients([]);
    setError(null);
  };

  return (
    <Card sx={{ maxWidth: 600, mx: 'auto', mt: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          <CameraAltIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
          Upload Image of Produce
        </Typography>

        <Box sx={{ my: 2 }}>
          {imagePreview && (
            <Box sx={{ mb: 2 }}>
              <img
                src={imagePreview}
                alt="Selected produce"
                style={{
                  maxWidth: '100%',
                  maxHeight: '300px',
                  borderRadius: '8px',
                  display: 'block',
                  margin: '0 auto',
                }}
              />
            </Box>
          )}

          <input
            accept="image/*"
            style={{ display: 'none' }}
            id="image-upload-button"
            type="file"
            onChange={handleImageSelect}
          />
          <label htmlFor="image-upload-button">
            <Button
              variant="outlined"
              component="span"
              startIcon={<CloudUploadIcon />}
              fullWidth
              disabled={loading}
            >
              Choose Image
            </Button>
          </label>
        </Box>

        {selectedImage && !detectedIngredients.length && (
          <Button
            variant="contained"
            fullWidth
            onClick={handleProcessImage}
            disabled={loading}
            sx={{ mb: 2 }}
          >
            {loading ? <CircularProgress size={24} /> : 'Identify Ingredients'}
          </Button>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {detectedIngredients.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Detected Ingredients:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
              {detectedIngredients.map((ingredient, index) => (
                <Chip key={index} label={ingredient} color="success" />
              ))}
            </Stack>
            <Button
              variant="outlined"
              size="small"
              onClick={handleReset}
              sx={{ mt: 2 }}
            >
              Upload Different Image
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default ImageUpload;
