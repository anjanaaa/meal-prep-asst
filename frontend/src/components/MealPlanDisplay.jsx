import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider,
  Stack,
} from '@mui/material';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { searchRecipeImage } from '../services/api';

const MEAL_TYPE_COLORS = {
  breakfast: '#FFB74D',
  lunch: '#42A5F5',
  dinner: '#66BB6A',
  snack: '#BA68C8',
};

function MealPlanDisplay({ mealPlan }) {
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [mealImages, setMealImages] = useState({});
  const [loadingImages, setLoadingImages] = useState(true);

  // Organize meals by day and type
  const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];

  // Fetch images for all meals when meal plan changes
  useEffect(() => {
    if (!mealPlan || !mealPlan.weekPlan) {
      return;
    }

    const fetchImages = async () => {
      setLoadingImages(true);
      const imageCache = {};

      // Collect all unique meals
      const allMeals = [];
      mealPlan.weekPlan.forEach((day) => {
        day.meals.forEach((meal) => {
          allMeals.push(meal);
        });
      });

      // Fetch images for each meal
      const imagePromises = allMeals.map(async (meal) => {
        const mealKey = `${meal.name}-${meal.type}`;
        const result = await searchRecipeImage(meal.name, meal.imageQuery);

        if (result.success && result.imageUrl) {
          imageCache[mealKey] = result.imageUrl;
        }
      });

      await Promise.all(imagePromises);
      setMealImages(imageCache);
      setLoadingImages(false);
    };

    fetchImages();
  }, [mealPlan]);

  if (!mealPlan || !mealPlan.weekPlan) {
    return null;
  }

  const handleMealClick = (meal) => {
    setSelectedMeal(meal);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedMeal(null);
  };

  // Get meal by type for a specific day
  const getMealByType = (dayMeals, type) => {
    return dayMeals.find(meal => meal.type === type);
  };

  // Generate image URL or gradient for meal
  const getImageUrl = (meal) => {
    const mealKey = `${meal.name}-${meal.type}`;
    const fetchedImage = mealImages[mealKey];

    // Gradient fallbacks
    const gradients = {
      breakfast: 'linear-gradient(135deg, #FFB74D 0%, #FFA726 100%)',
      lunch: 'linear-gradient(135deg, #42A5F5 0%, #1E88E5 100%)',
      dinner: 'linear-gradient(135deg, #66BB6A 0%, #43A047 100%)',
      snack: 'linear-gradient(135deg, #BA68C8 0%, #AB47BC 100%)',
    };

    if (fetchedImage) {
      return {
        backgroundImage: `url(${fetchedImage})`,
        isRealImage: true,
      };
    }

    return {
      backgroundImage: gradients[meal.type] || gradients.dinner,
      isRealImage: false,
    };
  };

  return (
    <Box sx={{ maxWidth: '100%', mx: 'auto', mt: 3, px: { xs: 1, sm: 2 } }}>
      <Typography
        variant="h4"
        gutterBottom
        align="center"
        sx={{
          mb: 3,
          fontSize: { xs: '1.5rem', sm: '2rem', md: '2.125rem' },
          fontWeight: 600,
          background: 'linear-gradient(45deg, #2e7d32 30%, #66BB6A 90%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        <RestaurantIcon sx={{ verticalAlign: 'middle', mr: 1, color: '#2e7d32' }} />
        Your Weekly Meal Plan
      </Typography>

      <Typography
        variant="body2"
        align="center"
        color="text.secondary"
        sx={{ mb: 2, fontSize: { xs: '0.85rem', md: '0.95rem' } }}
      >
        Click on any meal to view the full recipe
      </Typography>

      <TableContainer
        component={Paper}
        sx={{
          mb: 3,
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          borderRadius: 3,
          overflow: 'auto',
          '&::-webkit-scrollbar': {
            height: 8,
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#f1f1f1',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#888',
            borderRadius: 4,
          },
          '&::-webkit-scrollbar-thumb:hover': {
            backgroundColor: '#555',
          },
        }}
      >
        <Table sx={{ minWidth: { xs: 800, md: 650 } }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell
                sx={{
                  fontWeight: 'bold',
                  fontSize: { xs: '0.9rem', md: '1.1rem' },
                  width: { xs: '80px', md: '120px' },
                  position: 'sticky',
                  left: 0,
                  backgroundColor: '#f5f5f5',
                  zIndex: 2,
                  borderRight: '2px solid #e0e0e0'
                }}
              >
                Day
              </TableCell>
              {mealTypes.map((type) => (
                <TableCell
                  key={type}
                  align="center"
                  sx={{
                    fontWeight: 'bold',
                    fontSize: { xs: '0.85rem', md: '1.1rem' },
                    textTransform: 'capitalize',
                    backgroundColor: MEAL_TYPE_COLORS[type],
                    color: 'white',
                    minWidth: { xs: '150px', sm: '180px', md: '200px' }
                  }}
                >
                  {type}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {mealPlan.weekPlan.map((day, dayIndex) => (
              <TableRow
                key={dayIndex}
                sx={{
                  '&:last-child td, &:last-child th': { border: 0 },
                  height: { xs: '160px', sm: '180px', md: '220px' },
                  '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.01)'
                  }
                }}
              >
                <TableCell
                  component="th"
                  scope="row"
                  sx={{
                    fontWeight: 'bold',
                    fontSize: { xs: '0.85rem', md: '1rem' },
                    verticalAlign: 'top',
                    pt: 2,
                    backgroundColor: '#fafafa',
                    position: 'sticky',
                    left: 0,
                    zIndex: 1,
                    borderRight: '2px solid #e0e0e0'
                  }}
                >
                  {day.day}
                </TableCell>
                {mealTypes.map((type) => {
                  const meal = getMealByType(day.meals, type);
                  return (
                    <TableCell
                      key={type}
                      align="center"
                      sx={{
                        p: 0,
                        position: 'relative',
                        cursor: meal ? 'pointer' : 'default',
                        border: '1px solid #e0e0e0',
                        transition: 'all 0.3s ease',
                        '&:hover': meal ? {
                          transform: 'scale(1.02)',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                          zIndex: 1,
                          '& .meal-overlay': {
                            opacity: 1,
                            background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 100%)',
                          },
                          '& .meal-image': {
                            transform: 'scale(1.05)',
                          }
                        } : {}
                      }}
                      onClick={() => meal && handleMealClick(meal)}
                    >
                      {meal ? (
                        <Box
                          sx={{
                            position: 'relative',
                            height: { xs: '160px', sm: '180px', md: '220px' },
                            width: '100%',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'flex-end',
                          }}
                        >
                          {/* Background Image */}
                          <Box
                            className="meal-image"
                            sx={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                              background: getImageUrl(meal).backgroundImage,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                              transition: 'transform 0.3s ease',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {/* Icon or emoji for visual interest (only if gradient) */}
                            {!getImageUrl(meal).isRealImage && (
                              <Box
                                sx={{
                                  fontSize: { xs: '2rem', md: '3rem' },
                                  opacity: 0.3,
                                }}
                              >
                                {meal.type === 'breakfast' && '🍳'}
                                {meal.type === 'lunch' && '🥗'}
                                {meal.type === 'dinner' && '🍽️'}
                                {meal.type === 'snack' && '🍎'}
                              </Box>
                            )}
                          </Box>

                          {/* Dark overlay with meal info */}
                          <Box
                            className="meal-overlay"
                            sx={{
                              position: 'absolute',
                              bottom: 0,
                              left: 0,
                              right: 0,
                              background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 100%)',
                              color: 'white',
                              p: { xs: 1.5, md: 2 },
                              transition: 'all 0.3s ease',
                              opacity: 0.85,
                            }}
                          >
                            <Typography
                              variant="subtitle1"
                              sx={{
                                fontWeight: 'bold',
                                fontSize: { xs: '0.8rem', md: '0.95rem' },
                                mb: 0.5,
                                textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                                lineHeight: 1.2,
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                              }}
                            >
                              {meal.name}
                            </Typography>
                            {meal.prepTime && (
                              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <AccessTimeIcon sx={{ fontSize: { xs: '0.75rem', md: '0.9rem' }, mr: 0.5 }} />
                                <Typography
                                  variant="caption"
                                  sx={{
                                    textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                                    fontSize: { xs: '0.7rem', md: '0.75rem' }
                                  }}
                                >
                                  {meal.prepTime}
                                </Typography>
                              </Box>
                            )}
                          </Box>
                        </Box>
                      ) : (
                        <Box sx={{
                          height: { xs: '160px', sm: '180px', md: '220px' },
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: '#fafafa'
                        }}>
                          <Typography variant="body2" color="text.secondary">
                            -
                          </Typography>
                        </Box>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Recipe Details Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            maxHeight: '90vh'
          }
        }}
      >
        {selectedMeal && (
          <>
            <DialogTitle sx={{
              backgroundColor: MEAL_TYPE_COLORS[selectedMeal.type],
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              p: { xs: 2, md: 3 },
              fontSize: { xs: '1.1rem', md: '1.25rem' }
            }}>
              <Chip
                label={selectedMeal.type}
                size="small"
                sx={{
                  textTransform: 'capitalize',
                  backgroundColor: 'rgba(255,255,255,0.3)',
                  color: 'white',
                  fontWeight: 600
                }}
              />
              {selectedMeal.name}
            </DialogTitle>
            <DialogContent sx={{ mt: 2, p: { xs: 2, md: 3 } }}>
              {/* Recipe Image */}
              <Box
                sx={{
                  width: '100%',
                  height: { xs: '200px', sm: '250px', md: '300px' },
                  background: getImageUrl(selectedMeal).backgroundImage,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: 2,
                  mb: 2,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {!getImageUrl(selectedMeal).isRealImage && (
                  <Box sx={{ fontSize: '5rem', opacity: 0.4 }}>
                    {selectedMeal.type === 'breakfast' && '🍳'}
                    {selectedMeal.type === 'lunch' && '🥗'}
                    {selectedMeal.type === 'dinner' && '🍽️'}
                    {selectedMeal.type === 'snack' && '🍎'}
                  </Box>
                )}
              </Box>

              <Typography variant="body1" paragraph>
                {selectedMeal.description}
              </Typography>

              {selectedMeal.prepTime && (
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <AccessTimeIcon sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="body2" color="text.secondary">
                    Prep Time: {selectedMeal.prepTime}
                  </Typography>
                </Box>
              )}

              <Divider sx={{ my: 2 }} />

              <Typography variant="h6" gutterBottom>
                Ingredients:
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} sx={{ mb: 2 }}>
                {selectedMeal.ingredients.map((ingredient, idx) => (
                  <Chip key={idx} label={ingredient} size="small" variant="outlined" />
                ))}
              </Stack>

              <Divider sx={{ my: 2 }} />

              <Typography variant="h6" gutterBottom>
                Directions:
              </Typography>
              <List>
                {selectedMeal.directions.map((direction, idx) => (
                  <ListItem key={idx} sx={{ py: 0.5 }}>
                    <ListItemText
                      primary={`${idx + 1}. ${direction}`}
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                ))}
              </List>
            </DialogContent>
            <DialogActions sx={{ p: { xs: 2, md: 3 } }}>
              <Button
                onClick={handleCloseDialog}
                variant="contained"
                sx={{
                  backgroundColor: MEAL_TYPE_COLORS[selectedMeal.type],
                  '&:hover': {
                    backgroundColor: MEAL_TYPE_COLORS[selectedMeal.type],
                    opacity: 0.9,
                  }
                }}
              >
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Shopping List */}
      {mealPlan.shoppingList && mealPlan.shoppingList.length > 0 && (
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom color="secondary">
              Additional Shopping List
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Items you may need beyond your available ingredients:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} sx={{ mt: 1 }}>
              {mealPlan.shoppingList.map((item, idx) => (
                <Chip key={idx} label={item} color="secondary" variant="outlined" />
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}

      {/* Meal Prep Tips */}
      {mealPlan.mealPrepTips && mealPlan.mealPrepTips.length > 0 && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              Meal Prep Tips
            </Typography>
            <List>
              {mealPlan.mealPrepTips.map((tip, idx) => (
                <ListItem key={idx}>
                  <ListItemText primary={`• ${tip}`} />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}

export default MealPlanDisplay;
