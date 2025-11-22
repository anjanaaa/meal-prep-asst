from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os
import logging
from services.vision_service import process_image
from services.meal_planner_service import generate_meal_plan
from services.image_search_service import search_recipe_image

load_dotenv()

app = Flask(__name__)
CORS(app)

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy'}), 200

@app.route('/api/process-image', methods=['POST'])
def process_image_route():
    """Process uploaded image using Google Vision API to identify fruits and vegetables"""
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400

        image_file = request.files['image']

        if image_file.filename == '':
            return jsonify({'error': 'No image selected'}), 400

        ingredients = process_image(image_file)

        return jsonify({
            'success': True,
            'ingredients': ingredients
        }), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/generate-meal-plan', methods=['POST'])
def generate_meal_plan_route():
    """Generate meal plan using Claude API based on available ingredients and preferences"""
    try:
        data = request.json

        ingredients = data.get('ingredients', [])
        preferences = data.get('preferences', {})
        pantry_items = data.get('pantryItems', [])
        include_snacks = data.get('includeSnacks', False)

        if not ingredients:
            return jsonify({'error': 'No ingredients provided'}), 400

        meal_plan = generate_meal_plan(
            ingredients=ingredients,
            preferences=preferences,
            pantry_items=pantry_items,
            include_snacks=include_snacks
        )

        return jsonify({
            'success': True,
            'mealPlan': meal_plan
        }), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/search-recipe-image', methods=['POST'])
def search_recipe_image_route():
    """Search for recipe image using Pexels"""
    try:
        data = request.json
        meal_name = data.get('mealName')
        search_query = data.get('searchQuery')

        logger.info(f"=== IMAGE SEARCH REQUEST ===")
        logger.info(f"Meal: {meal_name}")
        logger.info(f"Query: {search_query}")

        if not meal_name:
            return jsonify({'error': 'No meal name provided'}), 400

        image_url = search_recipe_image(meal_name, search_query)

        logger.info(f"=== IMAGE SEARCH RESPONSE ===")
        logger.info(f"Meal: {meal_name}")
        logger.info(f"Image URL: {image_url}")
        logger.info(f"Success: {image_url is not None}")

        if image_url:
            return jsonify({
                'success': True,
                'imageUrl': image_url
            }), 200
        else:
            return jsonify({
                'success': False,
                'imageUrl': None
            }), 200

    except Exception as e:
        logger.error(f"=== IMAGE SEARCH ERROR ===")
        logger.error(f"Error: {str(e)}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    app.run(debug=True, port=port)
