import { useState, useEffect } from 'react';
import { XMarkIcon, ClockIcon, UserGroupIcon, HeartIcon, CalendarDaysIcon, ShareIcon, PrinterIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { getRecipeDetails } from '../utils/api';
import YouTubePlayer from './YouTubePlayer';
import NutritionInfo from './NutritionInfo';
import CookingTimer from './CookingTimer';
import RecipeNotes from './RecipeNotes';
import RecipeRating from './RecipeRating';

function RecipeModal({ recipe, onClose, onToggleFavorite, isFavorite }) {
  const [detailedRecipe, setDetailedRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const details = await getRecipeDetails(recipe.idMeal);
        setDetailedRecipe(details);
      } catch (error) {
        console.error('Error fetching recipe details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [recipe.idMeal]);

  useEffect(() => {
    // Load notes from localStorage
    const savedNotes = localStorage.getItem(`recipe-notes-${recipe.idMeal}`);
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, [recipe.idMeal]);

  const getIngredientsList = (meal) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          name: ingredient.trim(),
          measure: measure ? measure.trim() : ''
        });
      }
    }
    return ingredients;
  };

  const handleFavoriteClick = () => {
    onToggleFavorite(recipe);
  };

  const handleNotesChange = (recipeId, newNotes) => {
    setNotes(newNotes);
    if (newNotes) {
      localStorage.setItem(`recipe-notes-${recipeId}`, newNotes);
    } else {
      localStorage.removeItem(`recipe-notes-${recipeId}`);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: detailedRecipe.strMeal,
          text: `Check out this ${detailedRecipe.strMeal} recipe!`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      // You could show a toast notification here
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="modal-overlay">
        <div className="modal-content loading enhanced">
          <div className="loading-container">
            <div className="loading-spinner large"></div>
            <p>Loading recipe details...</p>
            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!detailedRecipe) {
    return (
      <div className="modal-overlay">
        <div className="modal-content error enhanced">
          <p>Unable to load recipe details. Please try again.</p>
          <button onClick={onClose} className="btn btn-primary">Close</button>
        </div>
      </div>
    );
  }

  const ingredients = getIngredientsList(detailedRecipe);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content enhanced" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{detailedRecipe.strMeal}</h2>
          <div className="modal-actions">
            <button 
              onClick={handleShare}
              className="action-button share"
              aria-label="Share recipe"
            >
              <ShareIcon className="action-icon" />
            </button>
            <button 
              onClick={handlePrint}
              className="action-button print"
              aria-label="Print recipe"
            >
              <PrinterIcon className="action-icon" />
            </button>
            <button 
              onClick={handleFavoriteClick}
              className={`action-button favorite ${isFavorite ? 'favorited' : ''}`}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorite ? (
                <HeartSolidIcon className="action-icon" />
              ) : (
                <HeartIcon className="action-icon" />
              )}
            </button>
            <button onClick={onClose} className="close-button">
              <XMarkIcon className="close-icon" />
            </button>
          </div>
        </div>
        
        <div className="modal-body">
          <div className="recipe-hero">
            <img 
              src={detailedRecipe.strMealThumb} 
              alt={detailedRecipe.strMeal}
              className="hero-image"
            />
            <div className="hero-gradient"></div>
            <div className="recipe-quick-info">
              <div className="quick-info-item">
                <ClockIcon className="info-icon" />
                <span>30-45 min</span>
              </div>
              <div className="quick-info-item">
                <UserGroupIcon className="info-icon" />
                <span>4 servings</span>
              </div>
              <div className="recipe-tags">
                <span className="tag">{detailedRecipe.strCategory}</span>
                <span className="tag">{detailedRecipe.strArea}</span>
              </div>
            </div>
            
            <div className="recipe-rating-section">
              <RecipeRating recipeId={detailedRecipe.idMeal} />
            </div>
          </div>
          
          <div className="recipe-content">
            <div className="content-grid">
              <div className="main-content">
            <NutritionInfo recipeId={detailedRecipe.idMeal} />
            
            <div className="ingredients-section">
              <h3>Ingredients</h3>
                <div className="ingredients-grid">
                {ingredients.map((ingredient, index) => (
                    <div key={index} className="ingredient-card">
                      <div className="ingredient-check">
                        <input type="checkbox" id={`ingredient-${index}`} />
                        <label htmlFor={`ingredient-${index}`}></label>
                      </div>
                    <span className="ingredient-measure">{ingredient.measure}</span>
                    <span className="ingredient-name">{ingredient.name}</span>
                    </div>
                ))}
                </div>
            </div>
            
            <div className="instructions-section">
              <h3>Instructions</h3>
                <div className="instructions-list">
                {detailedRecipe.strInstructions.split('\n').map((step, index) => (
                  step.trim() && (
                      <div key={index} className="instruction-step">
                        <div className="step-number">{index + 1}</div>
                        <div className="step-content">
                      {step.trim()}
                        </div>
                      </div>
                  )
                ))}
                </div>
            </div>
            
            <YouTubePlayer 
              videoUrl={detailedRecipe.strYoutube} 
              title={detailedRecipe.strMeal}
            />
              </div>
              
              <div className="sidebar-content">
                <CookingTimer recipeName={detailedRecipe.strMeal} />
                <RecipeNotes 
                  recipeId={detailedRecipe.idMeal}
                  notes={notes}
                  onNotesChange={handleNotesChange}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeModal;