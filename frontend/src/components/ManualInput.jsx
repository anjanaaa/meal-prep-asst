import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  TextField,
  Chip,
  Stack,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditNoteIcon from '@mui/icons-material/EditNote';

function ManualInput({ onIngredientsAdded, initialIngredients = [] }) {
  const [ingredientInput, setIngredientInput] = useState('');
  const [ingredients, setIngredients] = useState(initialIngredients);

  const handleAddIngredient = () => {
    const trimmed = ingredientInput.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      const newIngredients = [...ingredients, trimmed];
      setIngredients(newIngredients);
      onIngredientsAdded(newIngredients);
      setIngredientInput('');
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleAddIngredient();
    }
  };

  const handleDeleteIngredient = (ingredientToDelete) => {
    const newIngredients = ingredients.filter((ing) => ing !== ingredientToDelete);
    setIngredients(newIngredients);
    onIngredientsAdded(newIngredients);
  };

  return (
    <Card sx={{ maxWidth: 600, mx: 'auto', mt: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          <EditNoteIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
          Manually Add Ingredients
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, my: 2 }}>
          <TextField
            fullWidth
            label="Add ingredient"
            placeholder="e.g., Tomatoes, Carrots, Spinach"
            value={ingredientInput}
            onChange={(e) => setIngredientInput(e.target.value)}
            onKeyPress={handleKeyPress}
            size="small"
          />
          <Button
            variant="contained"
            onClick={handleAddIngredient}
            startIcon={<AddIcon />}
            disabled={!ingredientInput.trim()}
          >
            Add
          </Button>
        </Box>

        {ingredients.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Your Ingredients:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
              {ingredients.map((ingredient, index) => (
                <Chip
                  key={index}
                  label={ingredient}
                  onDelete={() => handleDeleteIngredient(ingredient)}
                  color="primary"
                />
              ))}
            </Stack>
          </Box>
        )}

        {ingredients.length === 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Start adding ingredients one by one, or use the image upload feature above.
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default ManualInput;
