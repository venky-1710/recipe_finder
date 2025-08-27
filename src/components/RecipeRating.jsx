import { useState } from 'react';
import { StarIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';

function RecipeRating({ recipeId, initialRating = 0, onRatingChange }) {
  const [rating, setRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);

  const handleRating = (value) => {
    setRating(value);
    if (onRatingChange) {
      onRatingChange(recipeId, value);
    }
  };

  return (
    <div className="recipe-rating">
      <div className="stars-container">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            className="star-button"
            onClick={() => handleRating(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
          >
            {star <= (hoverRating || rating) ? (
              <StarSolidIcon className="star-icon filled" />
            ) : (
              <StarIcon className="star-icon" />
            )}
          </button>
        ))}
      </div>
      <span className="rating-text">
        {rating > 0 ? `${rating}/5` : 'Rate this recipe'}
      </span>
    </div>
  );
}

export default RecipeRating;