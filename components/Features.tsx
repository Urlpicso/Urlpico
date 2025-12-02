import React from 'react';
import { Shield, BarChart3, DollarSign } from 'lucide-react';

const FeatureCard: React.FC<{ 
  icon: React.ReactNode; 
  title: string; 
  description: string;
  iconBg: string; 
}> = ({ icon, title, description, iconBg }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-8 text-center shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center">
      <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white mb-6 shadow-inner ${iconBg}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-4">{title}</h3>
      <p className="text-xs text-gray-500 leading-relaxed max-w-[200px]">
        {description}
      </p>
    </div>
  );
};

export const Features: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 mt-12 mb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
      <FeatureCard 
        icon={<Shield size={36} strokeWidth={2.5} />}
        title="Generate"
        description="Generate Your Link with http:// or https://"
        iconBg="bg-gradient-to-b from-yellow-300 to-pink-500 shadow-pink-200"
      />
      <FeatureCard 
        icon={<BarChart3 size={36} strokeWidth={2.5} />}
        title="Analytics"
        description="Analytics Your Click and Views"
        iconBg="bg-gradient-to-b from-yellow-300 to-orange-500 shadow-orange-200"
      />
      <FeatureCard 
        icon={<DollarSign size={36} strokeWidth={2.5} />}
        title="Earn"
        description="Get Money From Your Ads"
        iconBg="bg-gradient-to-b from-yellow-300 to-pink-500 shadow-pink-200"
      />
    </div>
  );
};