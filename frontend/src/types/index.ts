export interface Category {
  id: string;
  name: string;
  icon: string; 
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: string;
  categories: string[];
  isOpen: boolean;
  featured?: boolean;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  restaurant: string;
  rating: number;
  calories: number;
  popular?: boolean;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
}