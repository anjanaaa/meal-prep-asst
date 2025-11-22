import os
from anthropic import Anthropic
import json

def generate_meal_plan(ingredients, preferences, pantry_items, include_snacks):
    """
    Generate meal plan using Claude API with web search capability

    Args:
        ingredients: List of available fruits and vegetables
        preferences: Dict with numPeople, cuisines, proteins, dietary
        pantry_items: List of standard pantry items
        include_snacks: Boolean indicating whether to include snacks

    Returns:
        dict: Meal plan with recipes for the week
    """
    try:
        api_key = os.getenv('ANTHROPIC_API_KEY')
        if not api_key:
            raise Exception("ANTHROPIC_API_KEY not found in environment variables")

        client = Anthropic(api_key=api_key)

        # Build the prompt
        prompt = build_meal_plan_prompt(
            ingredients=ingredients,
            preferences=preferences,
            pantry_items=pantry_items,
            include_snacks=include_snacks
        )

        # Call Claude API with extended thinking for better meal planning
        response = client.messages.create(
            model="claude-sonnet-4-5-20250929",
            max_tokens=16000,
            thinking={
                "type": "enabled",
                "budget_tokens": 10000
            },
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        # Extract the meal plan from response
        meal_plan_text = ""
        for block in response.content:
            if block.type == "text":
                meal_plan_text += block.text

        # Parse the response (expecting JSON format)
        try:
            meal_plan = json.loads(meal_plan_text)
        except json.JSONDecodeError:
            # If not JSON, try to extract JSON from markdown code blocks
            if "```json" in meal_plan_text:
                json_start = meal_plan_text.find("```json") + 7
                json_end = meal_plan_text.find("```", json_start)
                meal_plan = json.loads(meal_plan_text[json_start:json_end].strip())
            elif "```" in meal_plan_text:
                json_start = meal_plan_text.find("```") + 3
                json_end = meal_plan_text.find("```", json_start)
                meal_plan = json.loads(meal_plan_text[json_start:json_end].strip())
            else:
                # Return as text if parsing fails
                meal_plan = {"plan": meal_plan_text}

        return meal_plan

    except Exception as e:
        raise Exception(f"Error generating meal plan: {str(e)}")

def build_meal_plan_prompt(ingredients, preferences, pantry_items, include_snacks):
    """Build comprehensive prompt for Claude API"""

    num_people = preferences.get('numPeople', 2)
    cuisines = preferences.get('cuisines', [])
    proteins = preferences.get('proteins', [])
    dietary = preferences.get('dietary', [])

    prompt = f"""You are a meal prep expert. Create a detailed 7-day meal plan based on the following:

**Available Ingredients:**
{', '.join(ingredients)}

**Pantry Items Available:**
{', '.join(pantry_items) if pantry_items else 'Standard pantry items (flour, rice, pasta, oils, spices, canned goods)'}

**Preferences:**
- Number of people: {num_people}
- Preferred cuisines: {', '.join(cuisines) if cuisines else 'Any'}
- Protein choices: {', '.join(proteins) if proteins else 'Any'}
- Dietary restrictions: {', '.join(dietary) if dietary else 'None'}
- Include snacks: {'Yes' if include_snacks else 'No'}

**Requirements:**
1. Create a balanced meal plan for 7 days (Monday to Sunday)
2. Include breakfast, lunch, and dinner for each day
3. {'Include healthy snacks for each day' if include_snacks else ''}
4. Maximize use of the available ingredients
5. Ensure variety throughout the week
6. Consider the dietary restrictions and preferences
7. For each meal, provide:
   - Meal name
   - Brief description (2-3 sentences)
   - Key ingredients used
   - Estimated prep time
   - Cooking directions (step-by-step)
   - A suggested image search query that would help find a photo of this dish

**Output Format:**
Return ONLY a valid JSON object with this structure:
{{
  "weekPlan": [
    {{
      "day": "Monday",
      "meals": [
        {{
          "type": "breakfast",
          "name": "Meal Name",
          "description": "Brief description",
          "ingredients": ["ingredient1", "ingredient2"],
          "prepTime": "20 minutes",
          "directions": ["Step 1", "Step 2", "Step 3"],
          "imageQuery": "search query for meal image"
        }},
        // ... lunch, dinner, and optionally snack
      ]
    }},
    // ... other days
  ],
  "shoppingList": ["items needed beyond available ingredients"],
  "mealPrepTips": ["tip1", "tip2", "tip3"]
}}

Make the meals creative, nutritious, and practical for meal prepping. Focus on recipes that can be partially prepared in advance."""

    return prompt
