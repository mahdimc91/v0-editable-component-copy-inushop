"use client";

import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'hero', label: 'TOP', num: 'F1' },
  { id: 'history', label: 'HISTORY', num: 'F2' },
  { id: 'philosophy', label: 'VISION', num: 'F3' },
  { id: 'services', label: 'WORKS', num: 'F4' },
  { id: 'safety', label: 'SAFETY', num: 'F5' },
  { id: 'contact', label: 'END', num: 'F6' },
];

export const StickyRuler: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      // Logic adjusted for sticky stacking sections
      // We check which element is currently at the top of the viewport
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Since sections stack, we want the "highest" stacked section in the DOM that has reached the top
      // Reverse loop to find the last section that has reached near top
      let current = 'hero';
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element) {
           const rect = element.getBoundingClientRect();
           if (rect.top <= windowHeight / 2) {
             current = section.id;
           }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 h-[60vh] z-50 hidden sm:flex flex-col items-end justify-between py-4">
      {/* Elevator Cable Line */}
      <div className="absolute right-[19px] top-0 bottom-0 w-[2px] bg-[#112240] border-r border-white/10"></div>
      
      {SECTIONS.map((item) => (
        <button
          key={item.id}
          onClick={() => scrollTo(item.id)}
          className="group relative flex items-center justify-end w-48 pr-12"
        >
          {/* Label */}
          <div 
            className={`font-oswald text-xs tracking-widest transition-all duration-300 mr-4 ${
              activeSection === item.id ? 'opacity-100 translate-x-0 text-[#F97316]' : 'opacity-0 translate-x-4 text-white/50'
            }`}
          >
            {item.label}
          </div>

          {/* Floor Number Indicator */}
          <div className={`
             relative z-10 flex items-center justify-center w-10 h-10 border-2 transition-all duration-300
             ${activeSection === item.id 
               ? 'bg-[#F97316] border-[#F97316] text-[#0A192F] font-bold scale-110' 
               : 'bg-[#0A192F] border-[#112240] text-white/30 hover:border-[#F97316]/50'}
          `}>
            <span className="font-oswald text-xs">{item.num}</span>
          </div>

          {/* Active Line Connector */}
          <div className={`absolute right-[19px] h-[2px] bg-[#F97316] transition-all duration-300 ${activeSection === item.id ? 'w-12' : 'w-0'}`}></div>
        </button>
      ))}
    </div>
  );
};
