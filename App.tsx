import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { History } from './components/History';
import { Services } from './components/Services';
import { Safety } from './components/Safety';
import { Footer } from './components/Footer';
import { StickyRuler } from './components/StickyRuler';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  // Simple loading simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full bg-[#0A192F] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 border-8 border-base-navy-light border-t-base-orange rounded-full animate-spin mb-6"></div>
          <p className="font-oswald text-base-orange tracking-[0.5em] text-sm animate-pulse">BUILDING...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="w-full bg-base-navy min-h-screen text-gray-100 selection:bg-base-orange selection:text-white">
      <StickyRuler />
      
      {/* 
        The sections use `position: sticky; top: 0; min-height: 100vh;` 
        This creates a stacking card effect as the user scrolls.
        The z-index is handled in the component files (10, 20, 30...)
      */}
      <Hero />
      <History />
      <Philosophy />
      <Services />
      <Safety />
      <Footer />
      
      {/* Mobile Contact Button (Fixed) */}
      <div className="fixed bottom-0 w-full z-[100] md:hidden">
        <a href="#contact" className="block bg-base-orange text-white font-bold text-center py-4 text-lg shadow-lg">
          お問い合わせ
        </a>
      </div>
    </main>
  );
};

export default App;
