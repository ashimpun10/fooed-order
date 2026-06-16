import  { useState, useMemo } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartSidebar } from './components/layout/CartSidebar';
import { HeroSection } from './components/home/HeroSection';
import { CategoryFilter } from './components/home/CategoryFilter';
import { RestaurantGrid } from './components/home/RestaurantGrid';
import { PopularDishes } from './components/home/PopularDishes';
import { PromoBanner } from './components/home/PromoBanner';
import { CartProvider } from './context/CartContext';
import { restaurants, popularDishes } from './data/mockData';

function AppContent() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const filteredRestaurants = useMemo(() => 
    selectedCategory
      ? restaurants.filter(r => r.categories.includes(selectedCategory))
      : restaurants,
    [selectedCategory]
  );

  const filteredDishes = useMemo(() => 
    searchQuery
      ? popularDishes.filter(d => 
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.restaurant.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : popularDishes,
    [searchQuery]
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <HeroSection />
      <CategoryFilter 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />
      <RestaurantGrid 
        restaurants={filteredRestaurants}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
      <PopularDishes 
        dishes={filteredDishes}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
      <PromoBanner />
      <Footer />
      <CartSidebar />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}