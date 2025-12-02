import React from 'react';
import { Header } from './components/Header';
import { ShortenerCard } from './components/ShortenerCard';
import { AdBanner } from './components/AdBanner';
import { Features } from './components/Features';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <ShortenerCard />
        <AdBanner />
        <Features />
      </main>
      <Footer />
    </div>
  );
};

export default App;