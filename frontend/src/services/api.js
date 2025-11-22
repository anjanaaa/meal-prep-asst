import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Process image to identify ingredients
export const processImage = async (imageFile) => {
  try {
    const formData = new FormData();
    formData.append('image', imageFile);

    const response = await axios.post(`${API_BASE_URL}/api/process-image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to process image');
  }
};

// Generate meal plan
export const generateMealPlan = async (ingredients, preferences, pantryItems, includeSnacks) => {
  try {
    const response = await api.post('/api/generate-meal-plan', {
      ingredients,
      preferences,
      pantryItems,
      includeSnacks,
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to generate meal plan');
  }
};

// Search for recipe image
export const searchRecipeImage = async (mealName, searchQuery = null) => {
  try {
    const response = await api.post('/api/search-recipe-image', {
      mealName,
      searchQuery,
    });

    return response.data;
  } catch (error) {
    console.error('Failed to search recipe image:', error);
    return { success: false, imageUrl: null };
  }
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('API is not available');
  }
};

export default api;
