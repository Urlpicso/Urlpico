import React, { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export const ShortenerCard: React.FC = () => {
  const [url, setUrl] = useState('');
  const [generated, setGenerated] = useState('');

  const handleGenerate = () => {
    if (!url) return;
    // Mock shortening logic
    const mockShort = `https://lnk.sh/${Math.random().toString(36).substring(7)}`;
    setGenerated(mockShort);
  };

  return (
    <div className="relative -mt-24 z-20 max-w-4xl mx-auto px-4">
      <div className="bg-white rounded-lg shadow-xl p-2 md:p-8">
        
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold flex items-center justify-center gap-2 text-gray-800">
            <span className="text-yellow-400 text-2xl">•</span> Generate Link
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-stretch border border-gray-200 rounded-md overflow-hidden p-1 gap-2">
          <div className="flex-1 flex items-center bg-white px-3 relative">
            <div className="bg-teal-400 p-2 rounded text-white mr-3 shrink-0">
               <ArrowRight size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Enter your link here..." 
              className="w-full py-3 outline-none text-gray-600 placeholder-gray-400"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <button 
            onClick={handleGenerate}
            className="bg-teal-400 hover:bg-teal-500 text-white px-8 py-3 font-semibold transition-colors flex items-center justify-center gap-2 rounded md:rounded-l-none"
          >
            <ShieldCheck size={18} />
            Generate
          </button>
        </div>

        {generated && (
          <div className="mt-4 p-4 bg-gray-50 border border-gray-100 rounded text-center animate-pulse">
            <p className="text-gray-500 text-sm">Your shortened link:</p>
            <a href={generated} className="text-teal-500 font-bold text-lg hover:underline">{generated}</a>
          </div>
        )}

      </div>

      <div className="flex justify-center mt-8">
        <button className="bg-slate-700 text-white text-sm py-1.5 px-4 rounded shadow-md hover:bg-slate-800 transition">
          How To Use
        </button>
      </div>
    </div>
  );
};