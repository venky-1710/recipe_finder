import { useState } from 'react';
import { MagnifyingGlassIcon, SparklesIcon } from '@heroicons/react/24/outline';
import ThemeToggle from './ThemeToggle';

function Header({ onSearch, onRandomRecipe, isLoading, isDark, onThemeToggle }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  const handleRandomRecipe = () => {
    onRandomRecipe();
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>Recipe Finder</h1>
            <p>Perfect meals for busy professionals</p>
          </div>
          
          <div className="header-controls">
            <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
          </div>
          
          <div className="search-section">
            <form onSubmit={handleSubmit} className="search-form">
              <div className="search-input-wrapper">
                <MagnifyingGlassIcon className="search-icon" />
                <input
                  type="text"
                  placeholder="Enter an ingredient (e.g., chicken, tomato, pasta)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                  disabled={isLoading}
                />
              </div>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isLoading || !searchTerm.trim()}
              >
                {isLoading ? 'Searching...' : 'Search'}
              </button>
            </form>
            
            <button 
              onClick={handleRandomRecipe}
              className="btn btn-secondary"
              disabled={isLoading}
            >
              <SparklesIcon className="btn-icon" />
              {isLoading ? 'Loading...' : 'Surprise Me!'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;