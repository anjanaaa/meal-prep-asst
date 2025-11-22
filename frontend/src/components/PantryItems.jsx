import { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  TextField,
  Chip,
  Stack,
  IconButton,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import KitchenIcon from '@mui/icons-material/Kitchen';
import { getPantryItems, savePantryItems, resetPantryItems } from '../utils/localStorage';

function PantryItems() {
  const [pantryItems, setPantryItems] = useState([]);
  const [newItem, setNewItem] = useState('');

  useEffect(() => {
    setPantryItems(getPantryItems());
  }, []);

  const handleAddItem = () => {
    const trimmed = newItem.trim();
    if (trimmed && !pantryItems.includes(trimmed)) {
      const updated = [...pantryItems, trimmed];
      setPantryItems(updated);
      savePantryItems(updated);
      setNewItem('');
    }
  };

  const handleDeleteItem = (itemToDelete) => {
    const updated = pantryItems.filter((item) => item !== itemToDelete);
    setPantryItems(updated);
    savePantryItems(updated);
  };

  const handleReset = () => {
    const defaults = resetPantryItems();
    setPantryItems(defaults);
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleAddItem();
    }
  };

  return (
    <Card sx={{ maxWidth: 600, mx: 'auto', mt: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">
            <KitchenIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
            Pantry Items
          </Typography>
          <IconButton onClick={handleReset} size="small" title="Reset to defaults">
            <RestartAltIcon />
          </IconButton>
        </Box>

        <Typography variant="body2" color="text.secondary" gutterBottom>
          These are standard items assumed to be available in your pantry
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, my: 2 }}>
          <TextField
            fullWidth
            label="Add pantry item"
            placeholder="e.g., Balsamic Vinegar, Sesame Oil"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyPress={handleKeyPress}
            size="small"
          />
          <Button
            variant="contained"
            onClick={handleAddItem}
            startIcon={<AddIcon />}
            disabled={!newItem.trim()}
          >
            Add
          </Button>
        </Box>

        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} sx={{ mt: 2 }}>
          {pantryItems.map((item, index) => (
            <Chip
              key={index}
              label={item}
              onDelete={() => handleDeleteItem(item)}
              size="small"
              variant="outlined"
            />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}

export default PantryItems;
