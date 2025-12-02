import React from 'react';
import { Facebook, Instagram, Twitter, Github, Dribbble, Youtube, LayoutGrid } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-br from-yellow-300 via-orange-400 to-pink-500 pt-10 pb-32 lg:pb-48 px-4 overflow-hidden">
      {/* Abstract Background Shapes (Optional visual flare) */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative z-10">
        
        {/* Left Section */}
        <div className="text-white space-y-4">
          <div>
            <h1 className="text-4xl font-bold tracking-wide">LNK SHORTENER</h1>
            <p className="text-lg italic opacity-90">Shortener URL Website</p>
          </div>
          
          <div className="flex space-x-3 pt-2">
            {[Facebook, Instagram, Twitter, Github, Dribbble, Youtube].map((Icon, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="w-10 h-10 border-2 border-white/40 rounded-full flex items-center justify-center hover:bg-white hover:text-pink-500 transition-colors duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="text-white md:text-right max-w-md">
          <p className="text-sm font-medium mb-6 leading-relaxed opacity-90">
            This blog is a url shortener and home interior design. The shortener.
          </p>
          <button className="bg-white text-teal-400 font-bold py-2 px-6 rounded shadow-lg flex items-center gap-2 hover:bg-gray-50 transition-colors mx-auto md:mx-0 md:ml-auto">
            <LayoutGrid size={20} />
            BIO PAGES
          </button>
        </div>
      </div>

      {/* Decorative Wave/Curve at bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" className="fill-white"></path>
        </svg>
      </div>
    </div>
  );
};