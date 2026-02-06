"use client";

import React from 'react';
import { SectionObserver } from './ui/SectionObserver';
import { Package, Truck, Hammer } from 'lucide-react';

const SERVICES = [
  {
    id: '01',
    title: 'LIFTING',
    jp: '揚重・荷揚げ',
    desc: '石膏ボード、LGS、フローリング、建具などの重量物を、指定された施工場所へ手運びで搬入・間配りいたします。階段作業やエレベーターなしの現場もお任せください。',
    icon: Package
  },
  {
    id: '02',
    title: 'CARRYING',
    jp: '資材搬入・搬出',
    desc: 'トラックからの荷下ろし、仮置き、各階への運び込み。また現場で発生した石膏クズや残材、産廃の搬出作業も行います。',
    icon: Truck
  },
  {
    id: '03',
    title: 'ASSIST',
    jp: '手元作業・雑工事',
    desc: '職人様の手元補助、資材移動、開口部の養生、現場清掃、片付けなど。現場監督様の指示のもと、円滑な現場進行をサポートする雑工業務です。',
    icon: Hammer
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="relative min-h-screen bg-[#F97316] z-10 py-24 flex flex-col justify-center">
      {/* Texture */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] mix-blend-multiply"></div>
      
      <div className="container mx-auto px-6 md:px-20 relative text-[#0A192F]">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b-4 border-[#0A192F] pb-6">
           <div>
             <div className="font-oswald text-xl tracking-widest mb-2">OUR SERVICES</div>
             <h2 className="text-5xl md:text-7xl font-black">MATERIAL<br/>HANDLING</h2>
           </div>
           <p className="text-xl font-bold text-right md:max-w-md mt-6 md:mt-0">
             揚重・搬入・間配り。<br/>
             現場の「力仕事」はお任せください。
           </p>
        </div>

        <SectionObserver>
          {(isVisible) => (
             <div className="space-y-4">
                {SERVICES.map((service, idx) => (
                   <div 
                     key={idx}
                     className={`
                       bg-[#0A192F] text-white p-8 md:p-12 shadow-2xl transform transition-all duration-700
                       flex flex-col md:flex-row items-center md:items-start gap-8
                     `}
                     style={{
                        transform: isVisible ? `translateX(0)` : `translateX(${idx % 2 === 0 ? '-100px' : '100px'})`,
                        opacity: isVisible ? 1 : 0,
                        transitionDelay: `${idx * 150}ms`
                     }}
                   >
                      <div className="bg-[#F97316] text-[#0A192F] p-4 rounded-sm">
                         <service.icon className="w-10 h-10" />
                      </div>
                      
                      <div className="flex-1 text-center md:text-left">
                         <div className="flex flex-col md:flex-row items-baseline gap-4 mb-2">
                           <h3 className="text-3xl font-oswald font-bold">{service.title}</h3>
                           <span className="text-[#F97316] font-bold">{service.jp}</span>
                         </div>
                         <p className="text-gray-300 leading-relaxed">{service.desc}</p>
                      </div>

                      <div className="font-oswald text-6xl font-bold text-white/5">
                        {service.id}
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
