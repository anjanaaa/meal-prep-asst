import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
} from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import { getPreferences, savePreferences } from '../utils/localStorage';

const CUISINE_OPTIONS = [
  'Italian',
  'Mexican',
  'Chinese',
  'Japanese',
  'Indian',
  'Thai',
  'Mediterranean',
  'American',
  'French',
  'Korean',
  'Vietnamese',
  'Middle Eastern',
];

const PROTEIN_OPTIONS = [
  'Chicken',
  'Beef',
  'Pork',
  'Fish',
  'Shrimp',
  'Tofu',
  'Tempeh',
  'Eggs',
  'Legumes',
  'Turkey',
];

const DIETARY_OPTIONS = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Dairy-Free',
  'Nut-Free',
  'Low-Carb',
  'Keto',
  'Paleo',
  'Halal',
  'Kosher',
];

function PreferencesSettings() {
  const [preferences, setPreferences] = useState({
    numPeople: 2,
    cuisines: [],
    proteins: [],
    dietary: [],
  });

  useEffect(() => {
    setPreferences(getPreferences());
  }, []);

  const handleChange = (field, value) => {
    const updated = { ...preferences, [field]: value };
    setPreferences(updated);
    savePreferences(updated);
  };

  return (
    <Card sx={{ maxWidth: 600, mx: 'auto', mt: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          <SettingsIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
          Meal Preferences
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
          <TextField
            label="Number of People"
            type="number"
            value={preferences.numPeople}
            onChange={(e) => handleChange('numPeople', parseInt(e.target.value) || 1)}
            inputProps={{ min: 1, max: 10 }}
            size="small"
            fullWidth
          />

          <FormControl fullWidth size="small">
            <InputLabel>Preferred Cuisines</InputLabel>
            <Select
              multiple
              value={preferences.cuisines}
              onChange={(e) => handleChange('cuisines', e.target.value)}
              input={<OutlinedInput label="Preferred Cuisines" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {CUISINE_OPTIONS.map((cuisine) => (
                <MenuItem key={cuisine} value={cuisine}>
                  {cuisine}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small">
            <InputLabel>Protein Choices</InputLabel>
            <Select
              multiple
              value={preferences.proteins}
              onChange={(e) => handleChange('proteins', e.target.value)}
              input={<OutlinedInput label="Protein Choices" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {PROTEIN_OPTIONS.map((protein) => (
                <MenuItem key={protein} value={protein}>
                  {protein}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small">
            <InputLabel>Dietary Restrictions</InputLabel>
            <Select
              multiple
              value={preferences.dietary}
              onChange={(e) => handleChange('dietary', e.target.value)}
              input={<OutlinedInput label="Dietary Restrictions" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" />
                  ))}
                </Box>
              )}
            >
              {DIETARY_OPTIONS.map((dietary) => (
                <MenuItem key={dietary} value={dietary}>
                  {dietary}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
          Your preferences are saved automatically
        </Typography>
      </CardContent>
    </Card>
  );
}

export default PreferencesSettings;
