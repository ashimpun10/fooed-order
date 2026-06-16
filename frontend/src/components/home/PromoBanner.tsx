import React from 'react';

export const PromoBanner: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-linear-to-r from-orange-500 to-red-500 rounded-3xl overflow-hidden p-8 lg:p-12">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Get 20% Off Your First Order
              </h2>
              <p className="text-orange-100 text-lg mb-6">
                Use code <span className="font-bold text-white bg-white/20 px-3 py-1 rounded-lg">FIRST20</span> at checkout
              </p>
              <button className="bg-white text-orange-500 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg">
                Order Now
              </button>
            </div>
            <div className="hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop" 
                alt="Promo"
                className="w-64 h-64 object-cover rounded-2xl shadow-2xl rotate-6 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
        </div>
      </div>
    </section>
  );
};