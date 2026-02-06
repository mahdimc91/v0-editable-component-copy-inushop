"use client";

import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export const FooterSection: React.FC = () => {
  return (
    <footer id="contact" className="relative min-h-screen bg-[#0A192F] z-10 flex flex-col justify-center text-white border-t-8 border-[#F97316]">
      <div className="container mx-auto px-6 md:px-20 py-20 opacity-100">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-7xl md:text-9xl font-oswald font-black text-transparent stroke-text-white mb-[-40px] select-none opacity-70">
              CONTACT
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 relative z-10">
              {'お問い合わせ'}
            </h3>
            <p className="text-gray-400 mb-10 max-w-md">
              {'お見積もり、現場調査のご依頼、採用に関するお問い合わせなど、お気軽にご連絡ください。'}
            </p>
            
            <a 
              href="mailto:info@base-llc.jp"
              className="group inline-flex items-center gap-4 bg-[#F97316] text-white px-10 py-5 text-lg font-bold hover:bg-white hover:text-[#0A192F] transition-all duration-300"
            >
              <span>SEND MESSAGE</span>
              <span className="group-hover:translate-x-2 transition-transform">{'→'}</span>
            </a>
          </div>

          <div className="bg-[#112240] p-10 border border-white/10 relative opacity-100">
             <div className="absolute top-0 right-0 w-20 h-20 bg-[#F97316] opacity-20" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}></div>
             
             <div className="space-y-8 font-mono">
                <div className="flex items-start gap-4">
                   <MapPin className="text-[#F97316] shrink-0 mt-1" />
                   <div>
                      <div className="text-sm text-gray-500 mb-1">ADDRESS</div>
                      <p>{'〒100-0000'}<br/>{'東京都渋谷区神宮前X-X-X'}</p>
                   </div>
                </div>
                <div className="flex items-start gap-4">
                   <Phone className="text-[#F97316] shrink-0 mt-1" />
                   <div>
                      <div className="text-sm text-gray-500 mb-1">PHONE</div>
                      <p className="text-2xl font-bold">080-2397-8845</p>
                      <span className="text-xs text-gray-500">{'9:00 - 18:00 (平日)'}</span>
                   </div>
                </div>
                <div className="flex items-start gap-4">
                   <Mail className="text-[#F97316] shrink-0 mt-1" />
                   <div>
                      <div className="text-sm text-gray-500 mb-1">EMAIL</div>
                      <p className="font-bold text-lg leading-7 tracking-normal">contact@base-25.com</p>
                   </div>
                </div>
             </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between text-xs text-gray-500 font-mono">
           <p>{'© 2025 BASE LLC.'}</p>
           <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-[#F97316]">PRIVACY POLICY</a>
              <a href="#" className="hover:text-[#F97316]">COMPANY PROFILE</a>
           </div>
        </div>

      </div>
    </footer>
  );
};
