import React from 'react';

export const Footer: React.FC = () => {
  return (
    <div className="relative mt-auto">
       {/* Decorative Curve Top of Footer */}
       <div className="absolute top-0 left-0 w-full overflow-hidden leading-none transform -translate-y-[99%]">
          {/* Using a simpler polygon to create a slant or reuse SVG for consistency */}
          <svg className="block w-full h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
             <path d="M1200,120H0V0S300,60,600,60s600-60,600-60Z" className="fill-brand-yellow/0"></path> 
             {/* Note: The image shows a clean cut or straight gradient footer, but lets add a slight angle */}
             <path d="M0,120 L1200,120 L1200,0 L0,120" fill="url(#grad1)"></path>
             <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{stopColor:'rgb(253, 224, 71)', stopOpacity:1}} />
                  <stop offset="100%" style={{stopColor:'rgb(236, 72, 153)', stopOpacity:1}} />
                </linearGradient>
             </defs>
          </svg>
       </div>

      <footer className="bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 text-white py-12 relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/20 transform rotate-45 translate-y-1/2 translate-x-1/4"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10 px-4">
          <p className="text-sm font-medium">
            Copyright © 2025 url All Right Reserved
          </p>
        </div>
      </footer>
    </div>
  );
};