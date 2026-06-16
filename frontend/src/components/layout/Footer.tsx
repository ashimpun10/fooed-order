import React from 'react';
import { Bike } from 'lucide-react';

export const Footer: React.FC = () => {
  const links = {
    Company: ['About Us', 'Careers', 'Blog'],
    Support: ['Help Center', 'Terms of Service', 'Privacy Policy'],
    Contact: ['support@fooddash.com', '1-800-FOOD-DASH', '123 Delivery St, Food City']
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Bike className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">FoodDash</span>
            </div>
            <p className="text-gray-400 text-sm">
              Delivering happiness to your doorstep. Fresh, fast, and delicious.
            </p>
          </div>
          
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-bold mb-4">{title}</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2026 FoodDash. All rights reserved.</p>
          <div className="flex gap-4">
            {['f', 't', 'i'].map(social => (
              <div key={social} className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                <span className="text-xs font-bold">{social}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};