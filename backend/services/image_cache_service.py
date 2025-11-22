import json
from pathlib import Path
import hashlib

# Cache file location
CACHE_DIR = Path(__file__).parent.parent / 'cache'
CACHE_FILE = CACHE_DIR / 'image_cache.json'

def ensure_cache_dir():
    """Ensure cache directory exists"""
    CACHE_DIR.mkdir(exist_ok=True)

def get_cache_key(meal_name, search_query=None):
    """Generate a cache key from meal name and search query"""
    key_string = search_query if search_query else meal_name
    return hashlib.md5(key_string.lower().encode()).hexdigest()

def get_cached_image(meal_name, search_query=None):
    """
    Get image URL from cache

    Args:
        meal_name: Name of the meal
        search_query: Optional specific search query

    Returns:
        str: Cached image URL or None if not found
    """
    try:
        ensure_cache_dir()

        if not CACHE_FILE.exists():
            return None

        with open(CACHE_FILE, 'r') as f:
            cache = json.load(f)

        cache_key = get_cache_key(meal_name, search_query)
        return cache.get(cache_key)

    except Exception as e:
        print(f"Error reading cache: {e}")
        return None

def save_to_cache(meal_name, image_url, search_query=None):
    """
    Save image URL to cache

    Args:
        meal_name: Name of the meal
        image_url: URL of the image to cache
        search_query: Optional specific search query
    """
    try:
        ensure_cache_dir()

        # Load existing cache or create new one
        cache = {}
        if CACHE_FILE.exists():
            with open(CACHE_FILE, 'r') as f:
                cache = json.load(f)

        # Add new entry
        cache_key = get_cache_key(meal_name, search_query)
        cache[cache_key] = image_url

        # Save back to file
        with open(CACHE_FILE, 'w') as f:
            json.dump(cache, f, indent=2)

    except Exception as e:
        print(f"Error writing to cache: {e}")

def clear_cache():
    """Clear the entire image cache"""
    try:
        if CACHE_FILE.exists():
            CACHE_FILE.unlink()
    except Exception as e:
        print(f"Error clearing cache: {e}")
