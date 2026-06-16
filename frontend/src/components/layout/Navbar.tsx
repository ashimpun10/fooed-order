import React, { useState } from 'react';
import { 
  ShoppingCart, 
  Search, 
  Menu, 
  X, 
  User, 
  Bike 
} from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useCart } from '../../context/CartContextHook';
import { IconButton } from '../ui/IconButton';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ searchQuery, onSearchChange }) => {
  const isScrolled = useScrollPosition(20);
  const { cartCount, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const textColor = isScrolled ? 'text-gray-900' : 'text-white';
  const bgColor = isScrolled ? 'bg-white shadow-md' : 'bg-transparent';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgColor}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <Bike className="w-6 h-6 text-white" />
            </div>
            <span className={`text-2xl font-bold ${textColor}`}>FoodDash</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Restaurants', 'Deals', 'My Orders'].map(item => (
              <a 
                key={item}
                href="#" 
                className={`font-medium hover:text-orange-500 transition-colors ${
                  isScrolled ? 'text-gray-700' : 'text-white/90'
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <div className={`hidden md:flex items-center rounded-full px-4 py-2 transition-colors ${
              isScrolled ? 'bg-gray-100' : 'bg-white/20 backdrop-blur-md'
            }`}>
              <Search className={`w-4 h-4 ${isScrolled ? 'text-gray-500' : 'text-white'}`} />
              <input
                type="text"
                placeholder="Search food..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className={`bg-transparent border-none outline-none ml-2 w-48 text-sm placeholder-current ${textColor}`}
              />
            </div>

            <IconButton 
              icon={ShoppingCart} 
              onClick={() => setIsCartOpen(true)}
              badge={cartCount}
              className={textColor}
              variant={isScrolled ? 'default' : 'ghost'}
            />

            <IconButton 
              icon={User}
              className={`hidden md:block ${textColor}`}
              variant={isScrolled ? 'default' : 'ghost'}
            />

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
            >
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${textColor}`} />
              ) : (
                <Menu className={`w-6 h-6 ${textColor}`} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-3">
            {['Restaurants', 'Deals', 'My Orders'].map(item => (
              <a key={item} href="#" className="block py-2 text-gray-700 font-medium">{item}</a>
            ))}
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
              <Search className="w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search food..."
                className="bg-transparent border-none outline-none ml-2 w-full text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};