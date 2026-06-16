import React from 'react';
import { Heart, Star, ShoppingCart, Flame } from 'lucide-react';
import type { Dish } from '../../types';
import { useCart } from '../../context/CartContextHook';

interface DishCardProps {
  dish: Dish;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export const DishCard: React.FC<DishCardProps> = ({ 
  dish, 
  isFavorite, 
  onToggleFavorite 
}) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={dish.image} 
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {dish.popular && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
            <Flame className="w-3 h-3" />
            Popular
          </div>
        )}
        <button 
          onClick={() => onToggleFavorite(dish.id)}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          <Heart 
            className={`w-4 h-4 transition-colors ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
            }`} 
          />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-bold text-gray-900 line-clamp-1">{dish.name}</h3>
          <div className="flex items-center gap-1 text-sm">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{dish.rating}</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{dish.description}</p>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-gray-900">${dish.price}</span>
            <span className="text-xs text-gray-400 ml-2">{dish.calories} kcal</span>
          </div>
          <button
            onClick={() => addToCart(dish)}
            className="bg-orange-500 hover:bg-orange-600 text-white p-2.5 rounded-xl transition-colors shadow-lg shadow-orange-500/25"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
        
        <p className="text-xs text-gray-400 mt-2">{dish.restaurant}</p>
      </div>
    </div>
  );
};