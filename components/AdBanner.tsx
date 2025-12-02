import React from 'react';

export const AdBanner: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 mt-10">
      <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-lg shadow-lg p-8 flex flex-col md:flex-row items-center justify-between text-white relative overflow-hidden">
        {/* Button */}
        <button className="bg-white text-orange-500 font-bold py-2 px-6 rounded shadow hover:bg-gray-100 transition z-10">
          Buy Now
        </button>
        
        {/* Text */}
        <h3 className="text-2xl md:text-3xl font-bold opacity-90 mt-4 md:mt-0 z-10">
          Ad Placement
        </h3>

        {/* Decorative background circle */}
        <div className="absolute -right-10 -bottom-20 w-60 h-60 bg-white opacity-10 rounded-full blur-xl pointer-events-none"></div>
      </div>
    </div>
  );
};