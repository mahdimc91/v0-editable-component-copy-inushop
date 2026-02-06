"use client";

import React from 'react';
import { SectionObserver } from './SectionObserver';

const MILESTONES = [
  { year: '2024.10', title: 'FOUNDATION', desc: '創業準備室設置・現場ニーズの調査' },
  { year: '2025.04', title: 'ESTABLISHMENT', desc: 'BASE合同会社 設立' },
  { year: '2025.11', title: 'TEAM UP', desc: '常用・請負現場の拡大、人員増強' },
  { year: 'FUTURE', title: 'EXPANSION', desc: '対応エリアの拡大とサービス品質の向上' },
];

export const HistorySection: React.FC = () => {
  return (
    <section id="history" className="relative min-h-screen text-[#2D3E50] py-24 z-10 flex flex-col justify-center bg-[#F5F7FA]">
      <div className="container mx-auto px-6 md:px-20 relative">
        
        <div className="flex items-end gap-6 mb-16 border-b border-[#F97316]/30 pb-4">
          <div className="text-5xl md:text-7xl font-oswald font-bold text-[#2D3E50] opacity-10 absolute right-10 top-20">02 HISTORY</div>
          <h2 className="text-4xl md:text-5xl font-black text-[#2D3E50]">
            <span className="text-[#F97316]">{'歩み'}</span>{'と展望'}
          </h2>
        </div>

        <SectionObserver>
          {(isVisible) => (
            <div className={`relative grid grid-cols-1 md:grid-cols-4 gap-8 ${isVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`}>
               {/* Connecting Beam */}
               <div className="absolute top-1/2 left-0 w-full h-2 bg-[#E8EDF2] border-y border-[#F97316]/30 hidden md:block transform -translate-y-1/2 -z-10"></div>
               
               {MILESTONES.map((item, idx) => (
                 <div 
                   key={idx} 
                   className="relative bg-white p-6 border border-[#D1D9E0] transform transition-all duration-700 hover:-translate-y-2 hover:border-[#F97316] hover:shadow-lg flex flex-col justify-between h-64 shadow-xl"
                   style={{ 
                     transitionDelay: `${idx * 200}ms`,
                     opacity: isVisible ? 1 : 0,
                     transform: isVisible ? 'translateY(0)' : 'translateY(50px)'
                   }}
                 >
                    {/* Connection Point */}
                    <div className="absolute -top-3 left-1/2 w-6 h-6 bg-[#F97316] transform -translate-x-1/2 rotate-45 border-4 border-white hidden md:block shadow-lg"></div>
                    
                    <div>
                      <span className="font-oswald text-4xl font-bold text-[#2D3E50]/10 absolute bottom-4 right-4 z-0">{item.year}</span>
                      <div className="font-oswald text-[#F97316] tracking-widest mb-2 relative z-10">{item.title}</div>
                      <div className="text-2xl font-bold text-[#2D3E50] mb-4 relative z-10">{item.year}</div>
                      <p className="text-sm text-[#64748B] relative z-10 leading-relaxed border-t border-[#E8EDF2] pt-4">
                        {item.desc}
                      </p>
                    </div>
                    
                    <div className="h-1 w-full bg-[#F97316]/20 mt-auto overflow-hidden">
                       <div className="h-full bg-[#F97316] animate-pulse w-4/12 border-0"></div>
                    </div>
                 </div>
               ))}
            </div>
          )}
        </SectionObserver>
      </div>
    </section>
  );
};
