export const getDaysOfWeek = () => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = new Date();
  const currentDay = today.getDay();
  
  return days.map((day, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + (index - currentDay));
    
    return {
      name: day,
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      fullDate: date.toISOString().split('T')[0],
      isToday: index === currentDay
    };
  });
};

export const generateShoppingList = (mealPlan) => {
  const ingredients = {};
  
  Object.values(mealPlan).forEach(dayMeals => {
    Object.values(dayMeals).forEach(recipe => {
      if (recipe && recipe.ingredients) {
        recipe.ingredients.forEach(ingredient => {
          const key = ingredient.name.toLowerCase();
          if (ingredients[key]) {
            ingredients[key].measure += `, ${ingredient.measure}`;
          } else {
            ingredients[key] = { ...ingredient };
          }
        });
      }
    });
  });
  
  return Object.values(ingredients);
};