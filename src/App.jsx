import { useState, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import LoadingSpinner from './components/LoadingSpinner';
import EmptyState from './components/EmptyState';
import SearchFilters from './components/SearchFilters';
import FavoritesPanel from './components/FavoritesPanel';
import MealPlanner from './components/MealPlanner';
import { searchRecipesByIngredient, getRandomRecipe } from './utils/api';
import './App.css';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isDarkMode, setIsDarkMode] = useLocalStorage('theme', true);
  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  const [mealPlan, setMealPlan] = useLocalStorage('mealPlan', {});
  const [filters, setFilters] = useState({ category: '', area: '', difficulty: '' });
  const [showFilters, setShowFilters] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showMealPlanner, setShowMealPlanner] = useState(false);
  const [filteredRecipes, setFilteredRecipes] = useState([]);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Filter recipes based on active filters
  useEffect(() => {
    let filtered = [...recipes];
    
    if (filters.category) {
      filtered = filtered.filter(recipe => recipe.strCategory === filters.category);
    }
    
    if (filters.area) {
      filtered = filtered.filter(recipe => recipe.strArea === filters.area);
    }
    
    if (filters.difficulty) {
      filtered = filtered.filter(recipe => {
        const ingredients = Object.keys(recipe)
          .filter(key => key.startsWith('strIngredient') && recipe[key])
          .length;
        
        if (filters.difficulty === 'Easy') return ingredients <= 5;
        if (filters.difficulty === 'Medium') return ingredients > 5 && ingredients <= 8;
        if (filters.difficulty === 'Advanced') return ingredients > 8;
        return true;
      });
    }
    
    setFilteredRecipes(filtered);
  }, [recipes, filters]);

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSearch = async (ingredient) => {
    try {
      setLoading(true);
      setError('');
      setSearchTerm(ingredient);
      const results = await searchRecipesByIngredient(ingredient);
      setRecipes(results);
      
      if (results.length === 0) {
        setError(`No recipes found with "${ingredient}". Try a different ingredient!`);
      }
    } catch (err) {
      setError('Failed to search recipes. Please check your connection and try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRandomRecipe = async () => {
    try {
      setLoading(true);
      setError('');
      setSearchTerm('');
      const randomRecipe = await getRandomRecipe();
      if (randomRecipe) {
        setRecipes([randomRecipe]);
      }
    } catch (err) {
      setError('Failed to get random recipe. Please try again.');
      console.error('Random recipe error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleCloseModal = () => {
    setSelectedRecipe(null);
  };

  const handleToggleFavorite = (recipe) => {
    const isFavorite = favorites.some(fav => fav.idMeal === recipe.idMeal);
    
    if (isFavorite) {
      setFavorites(favorites.filter(fav => fav.idMeal !== recipe.idMeal));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  const handleRemoveFavorite = (recipeId) => {
    setFavorites(favorites.filter(fav => fav.idMeal !== recipeId));
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleUpdateMealPlan = (newMealPlan) => {
    setMealPlan(newMealPlan);
  };

  const closePanels = () => {
    setShowFilters(false);
    setShowFavorites(false);
    setShowMealPlanner(false);
  };

  return (
    <div className="app">
      <Header 
        onSearch={handleSearch}
        onRandomRecipe={handleRandomRecipe}
        isLoading={loading}
        isDark={isDarkMode}
        onThemeToggle={handleThemeToggle}
      />
      
      <main className="main-content">
        <div className="container">
          <div className="controls-section">
            <div className="search-controls">
              <SearchFilters
                onFiltersChange={handleFiltersChange}
                isVisible={showFilters}
                onToggle={() => {
                  setShowFilters(!showFilters);
                  if (!showFilters) {
                    setShowFavorites(false);
                    setShowMealPlanner(false);
                  }
                }}
              />
              <FavoritesPanel
                favorites={favorites}
                onRemoveFavorite={handleRemoveFavorite}
                onRecipeClick={handleRecipeClick}
                isVisible={showFavorites}
                onToggle={() => {
                  setShowFavorites(!showFavorites);
                  if (!showFavorites) {
                    setShowFilters(false);
                    setShowMealPlanner(false);
                  }
                }}
              />
              <MealPlanner
                mealPlan={mealPlan}
                onUpdateMealPlan={handleUpdateMealPlan}
                favorites={favorites}
                onRecipeClick={handleRecipeClick}
                isVisible={showMealPlanner}
                onToggle={() => {
                  setShowMealPlanner(!showMealPlanner);
                  if (!showMealPlanner) {
                    setShowFilters(false);
                    setShowFavorites(false);
                  }
                }}
              />
            </div>
          </div>
          
          {error && (
            <div className="error-message">
              <p>{error}</p>
            </div>
          )}
          
          {loading ? (
            <LoadingSpinner />
          ) : filteredRecipes.length > 0 ? (
            <div className="recipes-section">
              <div className="recipes-header">
                <h2>
                  {searchTerm 
                    ? `Recipes with "${searchTerm}"` 
                    : 'Recipe Suggestion'
                  }
                </h2>
                <p className="recipes-count">
                  {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''} found
                  {filteredRecipes.length !== recipes.length && ` (${recipes.length} total)`}
                </p>
              </div>
              
              <div className="recipes-grid">
                {filteredRecipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.idMeal}
                    recipe={recipe}
                    onClick={handleRecipeClick}
                    onToggleFavorite={handleToggleFavorite}
                    isFavorite={favorites.some(fav => fav.idMeal === recipe.idMeal)}
                  />
                ))}
              </div>
            </div>
          ) : (
            <EmptyState 
              onRandomRecipe={handleRandomRecipe}
              searchTerm={searchTerm}
            />
          )}
        </div>
      </main>
      
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={handleCloseModal}
          onToggleFavorite={handleToggleFavorite}
          isFavorite={favorites.some(fav => fav.idMeal === selectedRecipe.idMeal)}
        />
      )}
      
      {(showFilters || showFavorites || showMealPlanner) && (
        <div className="panels-overlay" onClick={closePanels}></div>
      )}
    </div>
  );
}

export default App;