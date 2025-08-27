import { MagnifyingGlassIcon, SparklesIcon } from '@heroicons/react/24/outline';

function EmptyState({ onRandomRecipe, searchTerm }) {
  if (searchTerm) {
    return (
      <div className="empty-state">
        <MagnifyingGlassIcon className="empty-icon" />
        <h3>No recipes found for "{searchTerm}"</h3>
        <p>Try searching for a different ingredient or get a random suggestion!</p>
        <button onClick={onRandomRecipe} className="btn btn-primary">
          <SparklesIcon className="btn-icon" />
          Get Random Recipe
        </button>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <div className="welcome-content">
        <h2>Welcome to Recipe Finder!</h2>
        <p>Perfect for busy professionals who want to cook something delicious</p>
        <div className="tips">
          <h4>How to get started:</h4>
          <ul>
            <li>🔍 Search by ingredient you have at home</li>
            <li>✨ Try "Surprise Me!" for random inspiration</li>
            <li>⏱️ Find quick meals for busy weeknights</li>
            <li>📱 Save this page for easy access</li>
          </ul>
        </div>
        <button onClick={onRandomRecipe} className="btn btn-primary">
          <SparklesIcon className="btn-icon" />
          Get Started with Random Recipe
        </button>
      </div>
    </div>
  );
}

export default EmptyState;