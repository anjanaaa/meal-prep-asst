# Meal Prep Assistant

An AI-powered web application that helps you plan your weekly meals based on available ingredients. Upload a photo of your produce or manually enter ingredients, set your preferences, and get a personalized 7-day meal plan with detailed recipes.

## Features

- **Image Recognition**: Upload photos of fruits and vegetables, automatically identified using Google Vision API
- **Manual Input**: Alternatively, manually enter your available ingredients
- **Customizable Preferences**:
  - Number of people
  - Preferred cuisines
  - Protein choices
  - Dietary restrictions (vegetarian, vegan, gluten-free, etc.)
- **Pantry Management**: Maintain a list of standard pantry items
- **AI-Powered Meal Planning**: Uses Claude Sonnet 4 to generate creative, balanced meal plans
- **Detailed Recipes**: Each meal includes:
  - Description
  - Ingredients list
  - Step-by-step directions
  - Estimated prep time
  - Image search links for visual reference
- **Shopping List**: Get a list of additional items you might need
- **Meal Prep Tips**: Helpful suggestions for efficient meal preparation

## Tech Stack

### Frontend
- React 18 with Vite
- Material-UI (MUI) for UI components
- Axios for API calls
- Local Storage for preferences

### Backend
- Python Flask
- Google Cloud Vision API for image processing
- Anthropic Claude API for meal plan generation
- Flask-CORS for cross-origin requests

## Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- pip (Python package manager)
- Google Cloud account with Vision API enabled
- Anthropic API key

## Setup Instructions

### 1. Clone or Navigate to the Project

```bash
cd meal-prep-asst
```

### 2. Backend Setup

#### Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

#### Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and add your API keys:

```env
PORT=5000
FLASK_ENV=development

# Get your Anthropic API key from: https://console.anthropic.com/
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Get Google Vision API key from: https://console.cloud.google.com/
GOOGLE_VISION_API_KEY=your_google_vision_api_key_here
```

#### Set Up Google Cloud Vision API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Vision API:
   - Navigate to "APIs & Services" > "Library"
   - Search for "Cloud Vision API"
   - Click "Enable"
4. Create an API Key:
   - Navigate to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy the generated API key
   - (Optional but recommended) Click "Restrict Key" to limit it to Vision API only
5. Update `GOOGLE_VISION_API_KEY` in `.env` with your API key

#### Set Up Anthropic API

1. Sign up at [Anthropic Console](https://console.anthropic.com/)
2. Navigate to API Keys section
3. Create a new API key
4. Copy the key and update `ANTHROPIC_API_KEY` in `.env`

### 3. Frontend Setup

#### Install Node Dependencies

```bash
cd ../frontend
npm install
```

#### Optional: Configure API URL

If your backend runs on a different port or host, create a `.env` file:

```bash
echo "VITE_API_URL=http://localhost:5000" > .env
```

### 4. Running the Application

#### Start the Backend Server

In the `backend` directory:

```bash
python app.py
```

The backend will run on `http://localhost:5000`

#### Start the Frontend Development Server

In a new terminal, from the `frontend` directory:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### 5. Using the Application

1. Open your browser and navigate to `http://localhost:3000`
2. **Step 1: Add Ingredients**
   - Choose to upload an image of your produce, or
   - Manually enter ingredients one by one
3. **Step 2: Set Preferences**
   - Configure number of people
   - Select preferred cuisines (optional)
   - Choose protein options (optional)
   - Set dietary restrictions (optional)
   - Manage pantry items
4. **Step 3: Generate Meal Plan**
   - Click "Generate Meal Plan"
   - Choose whether to include snacks
   - Wait for AI to create your personalized plan
5. **View Your Plan**
   - Browse 7 days of meals
   - Expand each meal to see detailed recipes
   - Click "Search for recipe images" to find photos
   - Check the shopping list for additional items needed

## Project Structure

```
meal-prep-asst/
├── backend/
│   ├── app.py                      # Flask application entry point
│   ├── requirements.txt            # Python dependencies
│   ├── .env.example               # Environment variables template
│   └── services/
│       ├── vision_service.py      # Google Vision API integration
│       └── meal_planner_service.py # Claude API integration
├── frontend/
│   ├── package.json               # Node dependencies
│   ├── vite.config.js            # Vite configuration
│   ├── index.html                # HTML entry point
│   └── src/
│       ├── main.jsx              # React entry point
│       ├── App.jsx               # Main application component
│       ├── components/
│       │   ├── ImageUpload.jsx   # Image upload component
│       │   ├── ManualInput.jsx   # Manual ingredient entry
│       │   ├── PreferencesSettings.jsx # Preferences configuration
│       │   ├── PantryItems.jsx   # Pantry management
│       │   └── MealPlanDisplay.jsx # Meal plan visualization
│       ├── services/
│       │   └── api.js            # API client
│       └── utils/
│           └── localStorage.js    # Local storage utilities
└── README.md
```

## API Endpoints

### Backend API

- `GET /health` - Health check endpoint
- `POST /api/process-image` - Process uploaded image to identify ingredients
  - Body: `multipart/form-data` with `image` file
  - Returns: `{ success: true, ingredients: [...] }`
- `POST /api/generate-meal-plan` - Generate meal plan
  - Body: `{ ingredients, preferences, pantryItems, includeSnacks }`
  - Returns: `{ success: true, mealPlan: {...} }`

## Troubleshooting

### Backend Issues

1. **Import errors**: Make sure all dependencies are installed with `pip install -r requirements.txt`
2. **Google Vision API errors**:
   - Verify the API is enabled in Google Cloud Console
   - Check that `GOOGLE_VISION_API_KEY` is set correctly in `.env`
   - Ensure your API key has Vision API access (check restrictions in Google Cloud Console)
   - Verify you have sufficient quota/billing enabled
3. **Anthropic API errors**:
   - Verify your API key is correct
   - Check you have sufficient credits/quota

### Frontend Issues

1. **Cannot connect to backend**:
   - Ensure backend is running on port 5000
   - Check for CORS errors in browser console
2. **Build errors**: Delete `node_modules` and run `npm install` again

## Future Enhancements

- Save and favorite meal plans
- Grocery list export functionality
- Nutritional information display
- Recipe ratings and reviews
- Meal prep video tutorials
- Calendar integration
- Support for breakfast-only or lunch-only plans

## License

This project is for educational and personal use.

## Credits

- **Google Cloud Vision API** for image recognition
- **Anthropic Claude** for AI-powered meal planning
- **Material-UI** for beautiful React components
