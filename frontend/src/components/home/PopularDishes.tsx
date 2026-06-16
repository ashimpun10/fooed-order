import React from 'react';
import type { Dish } from '../../types';
import { DishCard } from './DishCard';

interface PopularDishesProps {
  dishes: Dish[];
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
}

export const PopularDishes: React.FC<PopularDishesProps> = ({ 
  dishes, 
  favorites, 
  onToggleFavorite 
}) => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Popular Dishes</h2>
            <p className="text-gray-500 mt-1">Most ordered this week</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map(dish => (
            <DishCard
              key={dish.id}
              dish={dish}
              isFavorite={favorites.has(dish.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </div>
    </section>
  );
};