// app/api/analyze-recipe/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY!);

// Expected response format
interface RecipeResponse {
  recipe: {
    name: string;
    ingredients: string[];
    instructions: string[];
    prepTime: string;
    cookTime: string;
    servings: number;
  };
  nutrition: {
    calories: number;
    protein: number;
    carbohydrates: number;
    fat: number;
    fiber?: number;
    sugar?: number;
    sodium?: number;
  };
}

// Helper to clean and parse JSON from Gemini response
function extractAndParseJSON(text: string): RecipeResponse {
  // Remove markdown code blocks if present
  let cleaned = text.replace(/```json\n?/g, '');
  cleaned = cleaned.replace(/```\n?/g, '');
  cleaned = cleaned.trim();
  
  // Try to find JSON object if there's extra text
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    cleaned = jsonMatch[0];
  }
  
  try {
    return JSON.parse(cleaned) as RecipeResponse;
  } catch (error) {
    console.error('Failed to parse JSON:', cleaned);
    throw new Error('Invalid JSON format from Gemini');
  }
}

// Prompt engineering for consistent JSON output
const SYSTEM_PROMPT = `You are a professional chef and nutritionist. Analyze the food image and return ONLY a valid JSON object with this exact structure (no markdown, no explanations):

{
  "recipe": {
    "name": "Recipe name",
    "ingredients": ["ingredient 1", "ingredient 2"],
    "instructions": ["step 1", "step 2"],
    "prepTime": "15 minutes",
    "cookTime": "30 minutes",
    "servings": 4
  },
  "nutrition": {
    "calories": 450,
    "protein": 25,
    "carbohydrates": 35,
    "fat": 20,
    "fiber": 5,
    "sugar": 8,
    "sodium": 600
  }
}

Rules:
1. Estimate realistic values based on the dish shown
2. Use common serving sizes
3. Include nutritional values per serving
4. Return ONLY the JSON object, no other text
5. Do not wrap in markdown code blocks`;

export async function POST(request: NextRequest) {
  try {
    // Validate API key
    if (!process.env.GOOGLE_GEMINI_API_KEY) {
      console.error('Missing GOOGLE_GEMINI_API_KEY environment variable');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    // Parse request body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid JSON body' },
        { status: 400 }
      );
    }

    const { imageBase64 } = body;

    // Validate image
    if (!imageBase64) {
      return NextResponse.json(
        { error: 'Missing imageBase64 field' },
        { status: 400 }
      );
    }

    // Validate Base64 format
    if (typeof imageBase64 !== 'string') {
      return NextResponse.json(
        { error: 'imageBase64 must be a string' },
        { status: 400 }
      );
    }

    // Remove data URL prefix if present
    let base64Data = imageBase64;
    if (imageBase64.includes(';base64,')) {
      base64Data = imageBase64.split(';base64,')[1];
    }

    // Validate it's valid base64
    if (!base64Data.match(/^[A-Za-z0-9+/=]+$/)) {
      return NextResponse.json(
        { error: 'Invalid Base64 format' },
        { status: 400 }
      );
    }

    // Get Gemini model
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Prepare image part
    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: 'image/jpeg', // Adjust if you know the actual type
      },
    };

    // Send to Gemini with prompt engineering
    const result = await model.generateContent([
      SYSTEM_PROMPT,
      "Analyze this food image and provide recipe details in the specified JSON format:",
      imagePart
    ]);

    const response = await result.response;
    const text = response.text();

    if (!text) {
      throw new Error('Empty response from Gemini');
    }

    // Parse and validate the response
    let recipeData: RecipeResponse;
    try {
      recipeData = extractAndParseJSON(text);
    } catch (parseError) {
      console.error('Parse error. Raw response:', text);
      
      // Attempt to fix common markdown issues
      const fixedText = text
        .replace(/^```json\s*/, '')
        .replace(/\s*```$/, '')
        .replace(/\\/g, '\\\\')
        .replace(/[\u0000-\u001F]+/g, ' ');
      
      try {
        recipeData = JSON.parse(fixedText);
      } catch {
        // Return the raw text for debugging but with error status
        return NextResponse.json(
          { 
            error: 'Gemini returned invalid format',
            rawResponse: text,
            hint: 'Expected JSON but got markdown or malformed JSON'
          },
          { status: 422 }
        );
      }
    }

    // Validate required fields
    const requiredRecipeFields = ['name', 'ingredients', 'instructions', 'prepTime', 'cookTime', 'servings'];
    const requiredNutritionFields = ['calories', 'protein', 'carbohydrates', 'fat'];
    
    const missingRecipeFields = requiredRecipeFields.filter(field => !recipeData.recipe?.[field as keyof typeof recipeData.recipe]);
    const missingNutritionFields = requiredNutritionFields.filter(field => !recipeData.nutrition?.[field as keyof typeof recipeData.nutrition]);
    
    if (missingRecipeFields.length > 0 || missingNutritionFields.length > 0) {
      return NextResponse.json(
        {
          error: 'Incomplete data from Gemini',
          missingRecipeFields,
          missingNutritionFields,
          receivedData: recipeData
        },
        { status: 422 }
      );
    }

    // Ensure arrays are actually arrays
    if (!Array.isArray(recipeData.recipe.ingredients)) {
      recipeData.recipe.ingredients = [recipeData.recipe.ingredients as unknown as string];
    }
    
    if (!Array.isArray(recipeData.recipe.instructions)) {
      recipeData.recipe.instructions = [recipeData.recipe.instructions as unknown as string];
    }

    // Return successful response
    return NextResponse.json({
      success: true,
      data: recipeData,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Unexpected error:', error);
    
    // Handle specific Gemini errors
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        return NextResponse.json(
          { error: 'Invalid or missing API key' },
          { status: 401 }
        );
      }
      
      if (error.message.includes('quota')) {
        return NextResponse.json(
          { error: 'API quota exceeded' },
          { status: 429 }
        );
      }
      
      if (error.message.includes('safety')) {
        return NextResponse.json(
          { error: 'Content blocked by safety filters' },
          { status: 400 }
        );
      }
    }
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Optional: Add OPTIONS for CORS if needed
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
