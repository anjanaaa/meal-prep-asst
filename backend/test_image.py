#!/usr/bin/env python3
"""Simple test script to fetch one recipe image"""

import requests

def test_pexels():
    """Test Pexels API (requires API key)"""
    # Get API key from https://www.pexels.com/api/
    api_key = "YOUR_PEXELS_API_KEY_HERE"  # You need to get this

    url = "https://api.pexels.com/v1/search"
    headers = {"Authorization": api_key}
    params = {"query": "chicken curry recipe", "per_page": 1}

    response = requests.get(url, headers=headers, params=params)
    if response.status_code == 200:
        data = response.json()
        if data.get('photos'):
            print(f"Success! Image URL: {data['photos'][0]['src']['large']}")
        else:
            print("No photos found")
    else:
        print(f"Failed: {response.status_code}")

def test_unsplash_direct():
    """Test Unsplash direct URL"""
    # This works without API key but images are random
    url = "https://source.unsplash.com/800x600/?chicken,curry,food"
    print(f"Unsplash URL (random image): {url}")
    print("Try opening this in your browser!")

def test_foodish():
    """Test Foodish API - free, no API key needed"""
    url = "https://foodish-api.com/api/"
    response = requests.get(url)
    if response.status_code == 200:
        data = response.json()
        print(f"Foodish Image: {data.get('image')}")
    else:
        print(f"Failed: {response.status_code}")

if __name__ == "__main__":
    print("Testing image sources...\n")

    print("1. Testing Foodish API (free, no auth):")
    test_foodish()

    print("\n2. Testing Unsplash:")
    test_unsplash_direct()

    print("\n3. Pexels (requires API key):")
    print("Get a free API key from: https://www.pexels.com/api/")
