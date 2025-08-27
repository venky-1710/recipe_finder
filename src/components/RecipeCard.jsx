import { ClockIcon, FireIcon, HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import RecipeRating from './RecipeRating';

function RecipeCard({ recipe, onClick, onToggleFavorite, isFavorite }) {
  const getEstimatedTime = (meal) => {
    // Simple logic to estimate cooking time based on recipe complexity
    const ingredients = Object.keys(meal)
      .filter(key => key.startsWith('strIngredient') && meal[key])
      .length;
    
    if (ingredients <= 5) return '15-20 min';
    if (ingredients <= 8) return '25-35 min';
    return '40+ min';
  };

  const getDifficultyLevel = (meal) => {
    const ingredients = Object.keys(meal)
      .filter(key => key.startsWith('strIngredient') && meal[key])
      .length;
    
    if (ingredients <= 5) return 'Easy';
    if (ingredients <= 8) return 'Medium';
    return 'Advanced';
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(recipe);
  };

  const handleRatingChange = (recipeId, rating) => {
    // This would typically save to localStorage or send to an API
    console.log(`Recipe ${recipeId} rated ${rating} stars`);
  };

  return (
    <div className="recipe-card enhanced" onClick={() => onClick(recipe)}>
      <div className="recipe-image-container">
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal}
          className="recipe-image"
          loading="lazy"
        />
        <div className="recipe-gradient-overlay"></div>
        <div className="recipe-overlay">
          <span className="recipe-category">{recipe.strCategory || 'Main Course'}</span>
          <button 
            onClick={handleFavoriteClick}
            className={`favorite-button ${isFavorite ? 'favorited' : ''}`}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? (
              <HeartSolidIcon className="heart-icon" />
            ) : (
              <HeartIcon className="heart-icon" />
            )}
          </button>
        </div>
      </div>
      
      <div className="recipe-info">
        <h3 className="recipe-title">{recipe.strMeal}</h3>
        
        <RecipeRating 
          recipeId={recipe.idMeal}
          onRatingChange={handleRatingChange}
        />
        
        <div className="recipe-meta">
          <div className="meta-item">
            <ClockIcon className="meta-icon" />
            <span>{getEstimatedTime(recipe)}</span>
          </div>
          <div className="meta-item">
            <FireIcon className="meta-icon" />
            <span>{getDifficultyLevel(recipe)}</span>
          </div>
        </div>
        
        <div className="recipe-area">
          <span className="area-tag">{recipe.strArea || 'International'}</span>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;