import { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Stepper,
  Step,
  StepLabel,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Tabs,
  Tab,
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import ImageUpload from './components/ImageUpload';
import ManualInput from './components/ManualInput';
import PreferencesSettings from './components/PreferencesSettings';
import PantryItems from './components/PantryItems';
import MealPlanDisplay from './components/MealPlanDisplay';
import { generateMealPlan } from './services/api';
import { getPreferences, getPantryItems, saveIngredients, getIngredients } from './utils/localStorage';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2e7d32',
    },
    secondary: {
      main: '#ff6f00',
    },
  },
});

const steps = ['Add Ingredients', 'Set Preferences', 'Generate Plan'];

function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [ingredients, setIngredients] = useState(getIngredients());
  const [inputTab, setInputTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [mealPlan, setMealPlan] = useState(null);
  const [snackDialogOpen, setSnackDialogOpen] = useState(false);

  const handleIngredientsUpdate = (newIngredients) => {
    setIngredients(newIngredients);
    saveIngredients(newIngredients);
    setError(null);
  };

  const handleNext = () => {
    if (activeStep === 0 && ingredients.length === 0) {
      setError('Please add at least one ingredient to continue');
      return;
    }
    setError(null);
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setError(null);
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleGeneratePlan = () => {
    setSnackDialogOpen(true);
  };

  const handleSnackChoice = async (includeSnacks) => {
    setSnackDialogOpen(false);
    setLoading(true);
    setError(null);

    try {
      const preferences = getPreferences();
      const pantryItems = getPantryItems();

      const result = await generateMealPlan(
        ingredients,
        preferences,
        pantryItems,
        includeSnacks
      );

      if (result.success && result.mealPlan) {
        setMealPlan(result.mealPlan);
        setActiveStep(3);
      } else {
        setError('Failed to generate meal plan. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while generating the meal plan');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setActiveStep(0);
    setMealPlan(null);
    setError(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom align="center" color="primary">
            Meal Prep Assistant
          </Typography>
          <Typography variant="subtitle1" align="center" color="text.secondary">
            Plan your weekly meals with AI-powered recipe suggestions
          </Typography>
        </Box>

        {mealPlan ? (
          <>
            <MealPlanDisplay mealPlan={mealPlan} />
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Button variant="contained" onClick={handleReset}>
                Create New Meal Plan
              </Button>
            </Box>
          </>
        ) : (
          <>
            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {activeStep === 0 && (
              <Box>
                <Paper sx={{ mb: 2 }}>
                  <Tabs
                    value={inputTab}
                    onChange={(e, newValue) => setInputTab(newValue)}
                    centered
                  >
                    <Tab label="Upload Image" />
                    <Tab label="Manual Entry" />
                  </Tabs>
                </Paper>

                {inputTab === 0 && (
                  <ImageUpload onIngredientsDetected={handleIngredientsUpdate} />
                )}

                {inputTab === 1 && (
                  <ManualInput
                    onIngredientsAdded={handleIngredientsUpdate}
                    initialIngredients={ingredients}
                  />
                )}

                {ingredients.length > 0 && (
                  <Box sx={{ mt: 2, textAlign: 'center' }}>
                    <Typography variant="body1" gutterBottom>
                      {ingredients.length} ingredient{ingredients.length > 1 ? 's' : ''} added
                    </Typography>
                  </Box>
                )}
              </Box>
            )}

            {activeStep === 1 && (
              <Box>
                <PreferencesSettings />
                <Box sx={{ mt: 2 }}>
                  <PantryItems />
                </Box>
              </Box>
            )}

            {activeStep === 2 && (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="h5" gutterBottom>
                  Ready to Generate Your Meal Plan!
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  We'll create a personalized 7-day meal plan based on your ingredients and preferences.
                </Typography>

                {loading ? (
                  <Box sx={{ my: 4 }}>
                    <CircularProgress size={60} />
                    <Typography variant="body2" sx={{ mt: 2 }}>
                      Generating your meal plan... This may take a minute.
                    </Typography>
                  </Box>
                ) : (
                  <Button
                    variant="contained"
                    size="large"
                    onClick={handleGeneratePlan}
                    sx={{ mt: 2 }}
                  >
                    Generate Meal Plan
                  </Button>
                )}
              </Box>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
              <Button onClick={handleBack} disabled={activeStep === 0 || loading}>
                Back
              </Button>
              {activeStep < 2 && (
                <Button variant="contained" onClick={handleNext} disabled={loading}>
                  Next
                </Button>
              )}
            </Box>
          </>
        )}

        <Dialog open={snackDialogOpen} onClose={() => setSnackDialogOpen(false)}>
          <DialogTitle>Include Snacks?</DialogTitle>
          <DialogContent>
            <Typography>
              Would you like to include healthy snack suggestions in your meal plan?
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => handleSnackChoice(false)}>No, Just Meals</Button>
            <Button onClick={() => handleSnackChoice(true)} variant="contained" autoFocus>
              Yes, Include Snacks
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </ThemeProvider>
  );
}

export default App;
