// Local storage utility functions for managing user preferences

const PREFERENCES_KEY = 'mealPrepPreferences';
const PANTRY_ITEMS_KEY = 'mealPrepPantryItems';
const INGREDIENTS_KEY = 'mealPrepIngredients';

// Default pantry items
const DEFAULT_PANTRY_ITEMS = [
  'Olive Oil',
  'Salt',
  'Pepper',
  'Flour',
  'Sugar',
  'Rice',
  'Pasta',
  'Canned Tomatoes',
  'Soy Sauce',
  'Vinegar',
  'Garlic Powder',
  'Onion Powder',
  'Paprika',
  'Cumin',
  'Oregano',
  'Basil',
  'Thyme',
  'Chicken Broth',
  'Vegetable Broth',
  'Honey'
];

// Preferences
export const getPreferences = () => {
  const stored = localStorage.getItem(PREFERENCES_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    numPeople: 2,
    cuisines: [],
    proteins: [],
    dietary: []
  };
};

export const savePreferences = (preferences) => {
  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
};

// Pantry Items
export const getPantryItems = () => {
  const stored = localStorage.getItem(PANTRY_ITEMS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return DEFAULT_PANTRY_ITEMS;
};

export const savePantryItems = (items) => {
  localStorage.setItem(PANTRY_ITEMS_KEY, JSON.stringify(items));
};

export const resetPantryItems = () => {
  localStorage.setItem(PANTRY_ITEMS_KEY, JSON.stringify(DEFAULT_PANTRY_ITEMS));
  return DEFAULT_PANTRY_ITEMS;
};

// Ingredients (from image or manual input)
export const getIngredients = () => {
  const stored = localStorage.getItem(INGREDIENTS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return [];
};

export const saveIngredients = (ingredients) => {
  localStorage.setItem(INGREDIENTS_KEY, JSON.stringify(ingredients));
};

export const clearIngredients = () => {
  localStorage.removeItem(INGREDIENTS_KEY);
};
