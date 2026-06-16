import React from 'react';
import { UtensilsCrossed, Flame, Heart, Star, Pizza,  Hamburger } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { categories } from '../../data/mockData';

const iconMap: Record<string, LucideIcon> = {
  UtensilsCrossed,
  Flame,
  Heart,
  Star,
  Pizza,
  Hamburger,
};

interface CategoryFilterProps {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ 
  selectedCategory, 
  onSelectCategory 
}) => {
  return (
    <section className="py-8 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => onSelectCategory(null)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full whitespace-nowrap transition-all ${
              selectedCategory === null
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <UtensilsCrossed className="w-4 h-4" />
            All
          </button>
          {categories.map(cat => {
            const Icon = iconMap[cat.icon] || UtensilsCrossed;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === cat.name
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};