import os
import requests
import base64

def process_image(image_file):
    """
    Process image using Google Vision API to identify fruits and vegetables

    Args:
        image_file: File object from Flask request.files

    Returns:
        list: List of identified ingredients (fruits and vegetables)
    """
    try:
        # Get API key from environment
        api_key = os.getenv('GOOGLE_VISION_API_KEY')

        if not api_key:
            raise Exception("GOOGLE_VISION_API_KEY not found in environment variables")

        # Read and encode image
        content = image_file.read()
        encoded_image = base64.b64encode(content).decode('utf-8')

        # Prepare API request
        url = f'https://vision.googleapis.com/v1/images:annotate?key={api_key}'

        request_body = {
            'requests': [
                {
                    'image': {
                        'content': encoded_image
                    },
                    'features': [
                        {'type': 'LABEL_DETECTION', 'maxResults': 20},
                        {'type': 'OBJECT_LOCALIZATION', 'maxResults': 20}
                    ]
                }
            ]
        }

        # Make API request
        response = requests.post(url, json=request_body)
        response.raise_for_status()

        result = response.json()

        if 'responses' not in result or not result['responses']:
            raise Exception("No response from Vision API")

        api_response = result['responses'][0]

        # Extract labels and objects
        labels = api_response.get('labelAnnotations', [])
        objects = api_response.get('localizedObjectAnnotations', [])

        # Common fruits and vegetables keywords
        produce_keywords = {
            'apple', 'banana', 'orange', 'grape', 'strawberry', 'blueberry',
            'raspberry', 'blackberry', 'watermelon', 'cantaloupe', 'honeydew',
            'pear', 'peach', 'plum', 'cherry', 'mango', 'pineapple', 'kiwi',
            'lemon', 'lime', 'grapefruit', 'avocado', 'tomato', 'cucumber',
            'carrot', 'broccoli', 'cauliflower', 'lettuce', 'spinach', 'kale',
            'cabbage', 'bell pepper', 'pepper', 'onion', 'garlic', 'potato',
            'sweet potato', 'squash', 'zucchini', 'eggplant', 'celery',
            'asparagus', 'green bean', 'pea', 'corn', 'mushroom', 'radish',
            'beet', 'turnip', 'parsnip', 'leek', 'chard', 'arugula',
            'fruit', 'vegetable', 'produce', 'berry', 'melon', 'citrus',
            'papaya', 'dragon fruit', 'pomegranate', 'fig', 'date',
            'brussels sprout', 'artichoke', 'fennel', 'ginger', 'herbs'
        }

        identified_ingredients = set()

        # Process labels
        for label in labels:
            label_text = label.get('description', '').lower()
            if any(keyword in label_text for keyword in produce_keywords):
                identified_ingredients.add(label.get('description'))

        # Process objects
        for obj in objects:
            object_name = obj.get('name', '').lower()
            if any(keyword in object_name for keyword in produce_keywords):
                identified_ingredients.add(obj.get('name'))

        # If no specific items found but "Fruit" or "Vegetable" detected, add generic terms
        if not identified_ingredients:
            for label in labels[:10]:  # Check top 10 labels
                label_text = label.get('description', '').lower()
                if label_text in ['fruit', 'vegetable', 'produce', 'food']:
                    identified_ingredients.add('Mixed Produce')
                    break

        return list(identified_ingredients)

    except Exception as e:
        raise Exception(f"Error processing image: {str(e)}")
