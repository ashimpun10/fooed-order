import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { Restaurant } from '../../types';
import { RestaurantCard } from './RestaurantCard';

interface RestaurantGridProps {
  restaurants: Restaurant[];
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
}

export const RestaurantGrid: React.FC<RestaurantGridProps> = ({ 
  restaurants, 
  favorites, 
  onToggleFavorite 
}) => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Featured Restaurants</h2>
            <p className="text-gray-500 mt-1">Hand-picked favorites in your area</p>
          </div>
          <button className="flex items-center gap-1 text-orange-500 font-medium hover:text-orange-600 transition-colors">
            View all <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map(restaurant => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              isFavorite={favorites.has(restaurant.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </div>
    </section>
  );
};