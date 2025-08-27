import { useState } from 'react';
import { FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline';

function SearchFilters({ onFiltersChange, isVisible, onToggle }) {
  const [filters, setFilters] = useState({
    category: '',
    area: '',
    difficulty: ''
  });

  const categories = [
    'Beef', 'Chicken', 'Dessert', 'Lamb', 'Miscellaneous', 'Pasta', 
    'Pork', 'Seafood', 'Side', 'Starter', 'Vegan', 'Vegetarian'
  ];

  const areas = [
    'American', 'British', 'Canadian', 'Chinese', 'Croatian', 'Dutch',
    'Egyptian', 'French', 'Greek', 'Indian', 'Irish', 'Italian',
    'Jamaican', 'Japanese', 'Kenyan', 'Malaysian', 'Mexican', 'Moroccan',
    'Polish', 'Portuguese', 'Russian', 'Spanish', 'Thai', 'Tunisian',
    'Turkish', 'Vietnamese'
  ];

  const difficulties = ['Easy', 'Medium', 'Advanced'];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = { category: '', area: '', difficulty: '' };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const hasActiveFilters = Object.values(filters).some(filter => filter !== '');

  if (!isVisible) {
    return (
      <button onClick={onToggle} className="btn btn-secondary filter-toggle">
        <FunnelIcon className="btn-icon" />
        Filters
        {hasActiveFilters && <span className="filter-badge">{Object.values(filters).filter(f => f).length}</span>}
      </button>
    );
  }

  return (
    <div className="search-filters">
      <div className="filters-header">
        <h3>Filters</h3>
        <div className="filters-actions">
          {hasActiveFilters && (
            <button onClick={clearFilters} className="btn-text">
              Clear all
            </button>
          )}
          <button onClick={onToggle} className="close-filters">
            <XMarkIcon className="close-icon" />
          </button>
        </div>
      </div>
      
      <div className="filters-grid">
        <div className="filter-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="filter-select"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="area">Cuisine</label>
          <select
            id="area"
            value={filters.area}
            onChange={(e) => handleFilterChange('area', e.target.value)}
            className="filter-select"
          >
            <option value="">All Cuisines</option>
            {areas.map(area => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="difficulty">Difficulty</label>
          <select
            id="difficulty"
            value={filters.difficulty}
            onChange={(e) => handleFilterChange('difficulty', e.target.value)}
            className="filter-select"
          >
            <option value="">All Levels</option>
            {difficulties.map(difficulty => (
              <option key={difficulty} value={difficulty}>{difficulty}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default SearchFilters;