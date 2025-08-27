import { useState } from 'react';
import { CalendarDaysIcon, XMarkIcon, PlusIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import { getDaysOfWeek, generateShoppingList } from '../utils/mealPlanner';

function MealPlanner({ mealPlan, onUpdateMealPlan, favorites, onRecipeClick, isVisible, onToggle }) {
  const [showShoppingList, setShowShoppingList] = useState(false);
  const days = getDaysOfWeek();
  const mealTypes = ['breakfast', 'lunch', 'dinner'];

  const addRecipeToMeal = (dayDate, mealType, recipe) => {
    const updatedPlan = {
      ...mealPlan,
      [dayDate]: {
        ...mealPlan[dayDate],
        [mealType]: recipe
      }
    };
    onUpdateMealPlan(updatedPlan);
  };

  const removeRecipeFromMeal = (dayDate, mealType) => {
    const updatedPlan = { ...mealPlan };
    if (updatedPlan[dayDate]) {
      delete updatedPlan[dayDate][mealType];
      if (Object.keys(updatedPlan[dayDate]).length === 0) {
        delete updatedPlan[dayDate];
      }
    }
    onUpdateMealPlan(updatedPlan);
  };

  const shoppingList = generateShoppingList(mealPlan);

  if (!isVisible) {
    return (
      <button onClick={onToggle} className="btn btn-secondary meal-planner-toggle">
        <CalendarDaysIcon className="btn-icon" />
        Meal Planner
        {Object.keys(mealPlan).length > 0 && (
          <span className="planner-badge">{Object.keys(mealPlan).length}</span>
        )}
      </button>
    );
  }

  if (showShoppingList) {
    return (
      <div className="meal-planner-panel">
        <div className="panel-header">
          <h3>Shopping List</h3>
          <div className="panel-actions">
            <button 
              onClick={() => setShowShoppingList(false)}
              className="btn-text"
            >
              Back to Planner
            </button>
            <button onClick={onToggle} className="close-panel">
              <XMarkIcon className="close-icon" />
            </button>
          </div>
        </div>
        
        <div className="panel-content">
          {shoppingList.length === 0 ? (
            <div className="empty-shopping-list">
              <ShoppingBagIcon className="empty-icon" />
              <p>No ingredients yet</p>
              <p className="empty-subtitle">Add meals to your planner to generate a shopping list</p>
            </div>
          ) : (
            <div className="shopping-list">
              <div className="shopping-list-header">
                <p>{shoppingList.length} ingredients needed</p>
              </div>
              <ul className="ingredients-checklist">
                {shoppingList.map((ingredient, index) => (
                  <li key={index} className="checklist-item">
                    <input type="checkbox" id={`ingredient-${index}`} />
                    <label htmlFor={`ingredient-${index}`}>
                      <span className="ingredient-measure">{ingredient.measure}</span>
                      <span className="ingredient-name">{ingredient.name}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="meal-planner-panel">
      <div className="panel-header">
        <h3>Weekly Meal Planner</h3>
        <div className="panel-actions">
          {Object.keys(mealPlan).length > 0 && (
            <button 
              onClick={() => setShowShoppingList(true)}
              className="btn-text"
            >
              <ShoppingBagIcon className="btn-icon" />
              Shopping List
            </button>
          )}
          <button onClick={onToggle} className="close-panel">
            <XMarkIcon className="close-icon" />
          </button>
        </div>
      </div>
      
      <div className="panel-content">
        <div className="meal-planner-grid">
          {days.map(day => (
            <div key={day.fullDate} className={`day-column ${day.isToday ? 'today' : ''}`}>
              <div className="day-header">
                <h4>{day.name}</h4>
                <span className="day-date">{day.date}</span>
              </div>
              
              <div className="meals-column">
                {mealTypes.map(mealType => (
                  <div key={mealType} className="meal-slot">
                    <div className="meal-type">{mealType}</div>
                    {mealPlan[day.fullDate]?.[mealType] ? (
                      <div className="planned-meal">
                        <img 
                          src={mealPlan[day.fullDate][mealType].strMealThumb}
                          alt={mealPlan[day.fullDate][mealType].strMeal}
                          onClick={() => onRecipeClick(mealPlan[day.fullDate][mealType])}
                        />
                        <div className="meal-info">
                          <h5 onClick={() => onRecipeClick(mealPlan[day.fullDate][mealType])}>
                            {mealPlan[day.fullDate][mealType].strMeal}
                          </h5>
                          <button 
                            onClick={() => removeRecipeFromMeal(day.fullDate, mealType)}
                            className="remove-meal"
                          >
                            <XMarkIcon className="remove-icon" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="empty-meal-slot">
                        <div className="add-meal-dropdown">
                          <PlusIcon className="add-icon" />
                          <span>Add meal</span>
                          {favorites.length > 0 && (
                            <div className="meal-suggestions">
                              {favorites.slice(0, 3).map(recipe => (
                                <button
                                  key={recipe.idMeal}
                                  onClick={() => addRecipeToMeal(day.fullDate, mealType, recipe)}
                                  className="suggestion-item"
                                >
                                  <img src={recipe.strMealThumb} alt={recipe.strMeal} />
                                  <span>{recipe.strMeal}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MealPlanner;