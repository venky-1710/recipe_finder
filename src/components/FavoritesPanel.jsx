import { HeartIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

function FavoritesPanel({ favorites, onRemoveFavorite, onRecipeClick, isVisible, onToggle }) {
  if (!isVisible) {
    return (
      <button onClick={onToggle} className="btn btn-secondary favorites-toggle">
        <HeartSolidIcon className="btn-icon" />
        Favorites
        {favorites.length > 0 && <span className="favorites-badge">{favorites.length}</span>}
      </button>
    );
  }

  return (
    <div className="favorites-panel">
      <div className="panel-header">
        <h3>My Favorites</h3>
        <button onClick={onToggle} className="close-panel">
          <XMarkIcon className="close-icon" />
        </button>
      </div>
      
      <div className="panel-content">
        {favorites.length === 0 ? (
          <div className="empty-favorites">
            <HeartIcon className="empty-icon" />
            <p>No favorite recipes yet</p>
            <p className="empty-subtitle">Heart recipes to save them here</p>
          </div>
        ) : (
          <div className="favorites-list">
            {favorites.map(recipe => (
              <div key={recipe.idMeal} className="favorite-item">
                <div className="favorite-image">
                  <img 
                    src={recipe.strMealThumb} 
                    alt={recipe.strMeal}
                    onClick={() => onRecipeClick(recipe)}
                  />
                </div>
                <div className="favorite-info">
                  <h4 onClick={() => onRecipeClick(recipe)}>{recipe.strMeal}</h4>
                  <p>{recipe.strCategory}</p>
                </div>
                <button 
                  onClick={() => onRemoveFavorite(recipe.idMeal)}
                  className="remove-favorite"
                  aria-label="Remove from favorites"
                >
                  <XMarkIcon className="remove-icon" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FavoritesPanel;