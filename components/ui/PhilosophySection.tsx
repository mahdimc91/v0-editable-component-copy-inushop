"use client";

import React from 'react';
import { SectionObserver } from './SectionObserver';
import { Target, Zap, Users } from 'lucide-react';

export const PhilosophySection: React.FC = () => {
  return (
    <section id="philosophy" className="relative min-h-screen bg-[#E8EDF2] z-10 flex flex-col justify-center py-24">
      {/* Caution Tape stripes bg */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-[repeating-linear-gradient(45deg,#F97316,#F97316_20px,#E8EDF2_20px,#E8EDF2_40px)] opacity-20"></div>

      <div className="container mx-auto px-6 md:px-20 relative">
        <SectionObserver>
          {(isVisible) => (
             <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                
                <div className="max-w-4xl mx-auto text-center mb-20">
                   <div className="inline-block border border-[#F97316] px-6 py-2 rounded-full text-[#F97316] font-oswald tracking-widest mb-6">
                     CORE VALUE
                   </div>
                   <h2 className="text-4xl md:text-6xl font-black mb-8 text-[#2D3E50]">
                     {'職人様が作業に'}<br/>
                     <span className="text-[#F97316]">{'集中できる環境'}</span>{'を作る。'}
                   </h2>
                   <p className="text-lg md:text-xl text-[#64748B] leading-relaxed font-medium">
                     {'私たちの役割は、単にモノを運ぶだけではありません。'}<br/>
                     {'「誰が」「いつ」「どこで」使うのかを理解し、'}<br/>
                     {'次工程の職人様がすぐに作業に取り掛かれるよう、'}<br/>
                     {'丁寧な「間配り」を行うことこそが、真の荷揚げだと考えています。'}
                   </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-b border-[#D1D9E0] bg-white">
                   {[
                     { icon: Target, title: "ACCURACY", desc: "施工しやすさを考慮した、正確で丁寧な資材配置。" },
                     { icon: Zap, title: "SPEED", desc: "現場の工程を止めない、迅速かつ安全な搬入作業。" },
                     { icon: Users, title: "MANNERS", desc: "挨拶・整理整頓・ルール順守。気持ちの良い現場作り。" }
                   ].map((item, idx) => (
                     <div 
                        key={idx} 
                        className={`
                          group border-r border-[#E8EDF2] p-10 hover:bg-[#F5F7FA] transition-colors
                          ${idx === 2 ? 'border-r-0' : ''}
                        `}
                     >
                        <item.icon className="w-12 h-12 text-[#F97316] mb-6 group-hover:scale-110 transition-transform" />
                        <h3 className="font-oswald text-2xl font-bold mb-2 text-[#2D3E50]">{item.title}</h3>
                        <p className="text-[#64748B] text-sm">{item.desc}</p>
                     </div>
                   ))}
                </div>

             </div>
          )}
        </SectionObserver>
      </div>
    </section>
  );
};
