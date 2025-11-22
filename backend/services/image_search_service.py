import logging
import os
import requests
from services.image_cache_service import get_cached_image, save_to_cache

logger = logging.getLogger(__name__)

def search_recipe_image(meal_name, search_query=None):
    """
    Search for recipe image using Pexels API

    Args:
        meal_name: Name of the meal
        search_query: Optional specific search query (from imageQuery in meal plan)

    Returns:
        str: URL of the image from Pexels
    """
    # Check cache first
    cached_url = get_cached_image(meal_name, search_query)
    if cached_url:
        logger.info(f"Using cached image for: {meal_name}")
        return cached_url

    try:
        # Get Pexels API key from environment
        api_key = os.getenv('PEXELS_API_KEY')
        if not api_key:
            logger.warning("PEXELS_API_KEY not found in environment variables")
            return None

        # Use the more specific search query if provided, otherwise use meal name
        query = search_query if search_query else meal_name

        # Extract key food words (remove common cooking terms)
        food_terms = query.lower().replace(' recipe', '').replace(' food', '')

        # Search Pexels for the image
        url = "https://api.pexels.com/v1/search"
        headers = {"Authorization": api_key}
        params = {
            "query": f"{food_terms} food",
            "per_page": 1,
            "orientation": "landscape"
        }

        response = requests.get(url, headers=headers, params=params, timeout=5)

        if response.status_code == 200:
            data = response.json()
            if data.get('photos') and len(data['photos']) > 0:
                # Get the large image URL
                image_url = data['photos'][0]['src']['large']
                logger.info(f"Found Pexels image for '{meal_name}': {image_url}")

                # Save to cache
                save_to_cache(meal_name, image_url, search_query)

                return image_url
            else:
                logger.warning(f"No images found for '{meal_name}'")
                return None
        else:
            logger.error(f"Pexels API error: {response.status_code}")
            return None

    except Exception as e:
        logger.error(f"Error searching for image: {str(e)}")
        return None
