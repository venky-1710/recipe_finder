import { useState, useEffect } from 'react';
import { ChartBarIcon } from '@heroicons/react/24/outline';
import { getNutritionInfo } from '../utils/nutritionApi';

function NutritionInfo({ recipeId }) {
  const [nutrition, setNutrition] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNutrition = async () => {
      try {
        setLoading(true);
        const data = await getNutritionInfo(recipeId);
        setNutrition(data);
      } catch (error) {
        console.error('Error fetching nutrition info:', error);
      } finally {
        setLoading(false);
      }
    };

    if (recipeId) {
      fetchNutrition();
    }
  }, [recipeId]);

  if (loading) {
    return (
      <div className="nutrition-section">
        <h3>
          <ChartBarIcon className="section-icon" />
          Nutrition Information
        </h3>
        <div className="nutrition-loading">
          <div className="loading-spinner small"></div>
          <span>Loading nutrition data...</span>
        </div>
      </div>
    );
  }

  if (!nutrition) {
    return null;
  }

  const nutritionItems = [
    { label: 'Calories', value: nutrition.calories, unit: 'kcal', color: '#ef4444' },
    { label: 'Protein', value: nutrition.protein, unit: 'g', color: '#3b82f6' },
    { label: 'Carbs', value: nutrition.carbs, unit: 'g', color: '#f59e0b' },
    { label: 'Fat', value: nutrition.fat, unit: 'g', color: '#10b981' },
    { label: 'Fiber', value: nutrition.fiber, unit: 'g', color: '#8b5cf6' },
    { label: 'Sugar', value: nutrition.sugar, unit: 'g', color: '#ec4899' },
    { label: 'Sodium', value: nutrition.sodium, unit: 'mg', color: '#6b7280' }
  ];

  return (
    <div className="nutrition-section">
      <h3>
        <ChartBarIcon className="section-icon" />
        Nutrition Information
      </h3>
      <div className="nutrition-grid">
        {nutritionItems.map(item => (
          <div key={item.label} className="nutrition-item">
            <div className="nutrition-bar">
              <div 
                className="nutrition-fill" 
                style={{ 
                  backgroundColor: item.color,
                  width: `${Math.min((item.value / (item.label === 'Calories' ? 600 : item.label === 'Sodium' ? 2000 : 50)) * 100, 100)}%`
                }}
              ></div>
            </div>
            <div className="nutrition-info">
              <span className="nutrition-label">{item.label}</span>
              <span className="nutrition-value">{item.value}{item.unit}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="nutrition-note">
        <p>* Nutritional values are estimates per serving</p>
      </div>
    </div>
  );
}

export default NutritionInfo;