// Mock nutrition data - in a real app, you'd use a nutrition API like Edamam or Spoonacular
const mockNutritionData = {
  calories: Math.floor(Math.random() * 400) + 200,
  protein: Math.floor(Math.random() * 30) + 15,
  carbs: Math.floor(Math.random() * 50) + 20,
  fat: Math.floor(Math.random() * 20) + 5,
  fiber: Math.floor(Math.random() * 10) + 3,
  sugar: Math.floor(Math.random() * 15) + 5,
  sodium: Math.floor(Math.random() * 800) + 200
};

export const getNutritionInfo = async (recipeId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Generate consistent nutrition data based on recipe ID
  const seed = parseInt(recipeId) || 12345;
  const random = (seed * 9301 + 49297) % 233280;
  
  return {
    calories: Math.floor((random % 400) + 250),
    protein: Math.floor((random % 35) + 15),
    carbs: Math.floor((random % 60) + 25),
    fat: Math.floor((random % 25) + 8),
    fiber: Math.floor((random % 12) + 4),
    sugar: Math.floor((random % 20) + 5),
    sodium: Math.floor((random % 1000) + 300)
  };
};