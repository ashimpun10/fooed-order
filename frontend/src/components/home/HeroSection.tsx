import React, { useState } from 'react';
import { Flame, Bike, MapPin, ArrowRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'delivery' | 'pickup'>('delivery');

  return (
    <div className="relative h-125 lg:h-150 overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&h=1080&fit=crop"
          alt="Delicious food"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl pt-16">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 backdrop-blur-sm text-orange-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Flame className="w-4 h-4" />
            <span>Free delivery on first order</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Craving Something <br/>
            <span className="text-orange-500">Delicious?</span>
          </h1>
          
          <p className="text-lg text-gray-200 mb-8 max-w-lg">
            Discover the best restaurants in your area and get your favorite meals delivered in minutes.
          </p>

          <div className="inline-flex bg-white/10 backdrop-blur-md rounded-full p-1 mb-8">
            {(['delivery', 'pickup'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab 
                    ? 'bg-orange-500 text-white shadow-lg' 
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {tab === 'delivery' ? <Bike className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md">
            <div className="flex-1 flex items-center bg-white rounded-xl px-4 py-3 shadow-xl">
              <MapPin className="w-5 h-5 text-orange-500 mr-3" />
              <input
                type="text"
                placeholder="Enter your address..."
                className="flex-1 outline-none text-gray-900 placeholder-gray-400"
              />
            </div>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold shadow-xl transition-colors flex items-center gap-2">
              Find Food
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};