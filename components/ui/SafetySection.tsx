"use client";

import React from 'react';
import { SectionObserver } from './SectionObserver';
import { ShieldCheck } from 'lucide-react';

export const SafetySection: React.FC = () => {
  return (
    <section id="safety" className="relative min-h-screen bg-white text-[#0A192F] z-10 py-24 flex flex-col justify-center">
      
      {/* Caution Tape stripes bg */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-[repeating-linear-gradient(45deg,#F97316,#F97316_20px,#ffffff_20px,#ffffff_40px)] opacity-10"></div>

      <div className="container mx-auto px-6 md:px-20 relative">
        <SectionObserver>
           {(isVisible) => (
              <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                 
                 <div className="flex items-center gap-6 mb-12">
                    <div className="bg-[#0A192F] text-white p-4 rounded-full">
                       <ShieldCheck className="w-12 h-12" />
                    </div>
                    <div>
                       <h2 className="text-4xl md:text-6xl font-black uppercase font-oswald text-[#0A192F]">Safety First</h2>
                       <p className="text-[#F97316] font-bold text-xl">{'安全はすべてに優先する'}</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="border-l-8 border-[#0A192F] pl-8 py-4">
                       <h3 className="text-2xl font-bold mb-4">{'徹底した教育と管理'}</h3>
                       <p className="leading-relaxed text-gray-600">
                          {'毎日のKY活動（危険予知）、送り出し教育、フルハーネス特別教育の受講。'}<br/>
                          {'私たちは「だろう運転」ならぬ「だろう作業」を一切排除し、'}<br/>
                          {'プロフェッショナルとして現場のルールを遵守します。'}
                       </p>
                    </div>
                    <div className="bg-[#0A192F] text-white p-8 shadow-xl relative overflow-hidden group">
                       <div className="relative z-10">
                          <h3 className="text-2xl font-bold mb-4 text-[#F97316]">INSURANCE</h3>
                          <p>{'損害賠償責任保険 完備'}</p>
                          <p>{'労働災害保険 完備'}</p>
                          <div className="mt-8 pt-8 border-t border-white/20 text-sm opacity-70">
                             {'万が一の事態にも万全の体制で対応します。'}
                          </div>
                       </div>
                       <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#F97316] rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500"></div>
                    </div>
                 </div>

              </div>
           )}
        </SectionObserver>
      </div>
    </section>
  );
};
