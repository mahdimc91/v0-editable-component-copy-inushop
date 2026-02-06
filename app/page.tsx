"use client";

import { useState, useEffect } from "react";
import { HeroSection } from "@/components/ui/HeroSection";
import { PhilosophySection } from "@/components/ui/PhilosophySection";
import { HistorySection } from "@/components/ui/HistorySection";
import { ServicesSection } from "@/components/ui/ServicesSection";
import { SafetySection } from "@/components/ui/SafetySection";
import { FooterSection } from "@/components/ui/FooterSection";
import { StickyRulerNav } from "@/components/ui/StickyRulerNav";

export default function Page() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full bg-[#E8EDF2] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 border-8 border-[#D1D9E0] border-t-[#F97316] rounded-full animate-spin mb-6" />
          <p className="font-oswald text-[#F97316] tracking-[0.5em] text-sm animate-pulse">
            BUILDING...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="w-full bg-[#E8EDF2] min-h-screen text-[#2D3E50] selection:bg-[#F97316] selection:text-white">
      <StickyRulerNav />

      {/* Sections scroll normally, with Hero having a fixed 3D background */}
      <HeroSection />
      <HistorySection />
      <PhilosophySection />
      <ServicesSection />
      <SafetySection />
      <FooterSection />

      {/* Mobile Contact Button (Fixed) */}
      <div className="fixed bottom-0 w-full z-[100] md:hidden">
        <a
          href="#contact"
          className="block bg-[#F97316] text-white font-bold text-center py-4 text-lg shadow-lg"
        >
          お問い合わせ
        </a>
      </div>
    </main>
  );
}
