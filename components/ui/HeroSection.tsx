"use client";

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ThreeScene } from './ThreeScene';

// Virtual scroll amount needed to complete the animation (in pixels)
const SCROLL_DISTANCE = 800;

export const HeroSection: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [isLocked, setIsLocked] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  const sectionRef = useRef<HTMLElement>(null);
  const virtualScrollRef = useRef(0);
  const isAnimatingRef = useRef(false);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    if (mediaQuery.matches) {
      setProgress(1);
      setIsLocked(false);
    }
    
    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) {
        setProgress(1);
        setIsLocked(false);
      }
    };
    
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Smooth animation helper
  const animateTo = useCallback((targetProgress: number) => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    
    const startProgress = progress;
    const startTime = performance.now();
    const duration = 300; // ms
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const newProgress = startProgress + (targetProgress - startProgress) * eased;
      
      setProgress(newProgress);
      virtualScrollRef.current = newProgress * SCROLL_DISTANCE;
      
      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        isAnimatingRef.current = false;
      }
    };
    
    requestAnimationFrame(animate);
  }, [progress]);

  // Handle wheel/touch scroll when locked
  useEffect(() => {
    if (prefersReducedMotion) return;
    
    const handleWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      
      const rect = section.getBoundingClientRect();
      const isInHero = rect.top <= 0 && rect.bottom > 0;
      
      if (!isInHero) return;
      
      // If animation is complete and scrolling down, allow normal scroll
      if (progress >= 1 && e.deltaY > 0) {
        setIsLocked(false);
        return;
      }
      
      // If at top of hero and scrolling up with progress at 0, allow normal scroll (to scroll above if there's content)
      if (progress <= 0 && e.deltaY < 0 && window.scrollY === 0) {
        return;
      }
      
      // If we're below hero and scrolling up, check if we need to re-engage
      if (!isLocked && e.deltaY < 0 && rect.top >= -10) {
        setIsLocked(true);
        virtualScrollRef.current = SCROLL_DISTANCE;
        setProgress(1);
      }
      
      // If locked, capture scroll and drive animation
      if (isLocked || (progress > 0 && progress < 1)) {
        e.preventDefault();
        
        // Update virtual scroll
        virtualScrollRef.current = Math.max(0, Math.min(SCROLL_DISTANCE, virtualScrollRef.current + e.deltaY));
        const newProgress = virtualScrollRef.current / SCROLL_DISTANCE;
        setProgress(newProgress);
        
        // Check for unlock conditions
        if (newProgress >= 1) {
          setIsLocked(false);
        } else if (newProgress <= 0) {
          setIsLocked(true);
        }
      }
    };

    // Touch handling for mobile
    let touchStartY = 0;
    let lastTouchY = 0;
    
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      lastTouchY = touchStartY;
    };
    
    const handleTouchMove = (e: TouchEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      
      const rect = section.getBoundingClientRect();
      const isInHero = rect.top <= 0 && rect.bottom > 0;
      
      if (!isInHero) return;
      
      const currentY = e.touches[0].clientY;
      const deltaY = lastTouchY - currentY; // Positive = scrolling down
      lastTouchY = currentY;
      
      // Same logic as wheel
      if (progress >= 1 && deltaY > 0) {
        setIsLocked(false);
        return;
      }
      
      if (progress <= 0 && deltaY < 0 && window.scrollY === 0) {
        return;
      }
      
      if (!isLocked && deltaY < 0 && rect.top >= -10) {
        setIsLocked(true);
        virtualScrollRef.current = SCROLL_DISTANCE;
        setProgress(1);
      }
      
      if (isLocked || (progress > 0 && progress < 1)) {
        e.preventDefault();
        
        virtualScrollRef.current = Math.max(0, Math.min(SCROLL_DISTANCE, virtualScrollRef.current + deltaY * 2));
        const newProgress = virtualScrollRef.current / SCROLL_DISTANCE;
        setProgress(newProgress);
        
        if (newProgress >= 1) {
          setIsLocked(false);
        } else if (newProgress <= 0) {
          setIsLocked(true);
        }
      }
    };

    // Track scroll position for re-engagement when scrolling back up
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      
      const rect = section.getBoundingClientRect();
      
      // If we scrolled back to the top of hero from below
      if (!isLocked && rect.top >= -5 && rect.top <= 5 && progress >= 1) {
        // Re-engage lock for reverse animation
        setIsLocked(true);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [progress, isLocked, prefersReducedMotion]);

  return (
    <section 
      ref={sectionRef}
      id="hero" 
      className="relative h-screen w-full bg-[#2D3E50]"
      style={{ 
        // Add extra height when animation is complete to allow scrolling to next section
        minHeight: progress >= 1 ? '100vh' : '100vh'
      }}
    >
      {/* Fixed 3D Background */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <ThreeScene progress={progress} />
      </div>
      
      {/* Content overlay */}
      <div className="relative z-10 h-full w-full flex flex-col justify-center">
        {/* Background Blueprint Grid - Fades out as we build */}
        <div 
          className="absolute inset-0 bg-blueprint pointer-events-none transition-opacity duration-300" 
          style={{ opacity: 0.3 * (1 - progress) }} 
        />

        {/* Structural Lines SVG - "Draws" itself */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <svg className="w-full h-full opacity-50">
            {/* Vertical Lines dropping in */}
            <line 
              x1="10%" y1="0" x2="10%" y2="100%" 
              stroke="#F97316" strokeWidth="1" 
              strokeDasharray="1000" 
              strokeDashoffset={1000 * (1 - progress)}
            />
            <line 
              x1="90%" y1="0" x2="90%" y2="100%" 
              stroke="#F97316" strokeWidth="1" 
              strokeDasharray="1000" 
              strokeDashoffset={1000 * (1 - progress)} 
            />
            {/* Center Box Assembling */}
            <rect 
              x="30%" y="20%" width="40%" height="60%" 
              fill="none" stroke="white" strokeWidth="0.5"
              strokeDasharray="2000"
              strokeDashoffset={2000 * (1 - progress)}
            />
          </svg>
        </div>

        <div className="container mx-auto px-6 md:px-20 relative z-20">
          <div className="flex flex-col items-center md:items-start">
            
            {/* Top Tag - Slides down */}
            <div 
              className="bg-[#F97316] text-[#0A192F] font-bold px-4 py-1 mb-6 inline-block transform transition-transform duration-500 origin-left"
              style={{ 
                transform: `translateY(${ -50 * (1 - progress) }px) skewX(-12deg)`,
                opacity: progress 
              }}
            >
              <span className="block transform skew-x-12 font-oswald tracking-widest text-sm">PROFESSIONAL HANDLING</span>
            </div>

            {/* Main Title - Wireframe to Solid Transition */}
            <div className="relative">
              {/* Wireframe (Always visible foundation) */}
              <h1 className="text-7xl md:text-9xl font-black font-oswald leading-[0.85] stroke-text-white absolute top-0 left-0">
                <span className="block">BASE</span>
              </h1>
              
              {/* Solid Fill (Builds up) */}
              <h1 
                className="text-7xl md:text-9xl font-black font-oswald leading-[0.85] text-white mix-blend-normal relative"
                style={{ 
                  clipPath: `inset(0 ${100 - (progress * 100)}% 0 0)`,
                  opacity: 0.9
                }}
              >
                <span className="block" style={{ textShadow: '4px 4px 0px #000' }}>BASE</span>
              </h1>

              {/* Decorative Spinner */}
              <div 
                className="absolute -top-6 -right-12 hidden md:block transition-all duration-500"
                style={{ 
                  transform: `scale(${progress}) rotate(${progress * 360}deg)`, 
                  opacity: progress 
                }}
              >
                 <div className="w-24 h-24 border-4 border-[#F97316] rounded-full opacity-50 flex items-center justify-center">
                    <div className="w-20 h-20 border-t-2 border-white rounded-full animate-spin-slow"></div>
                 </div>
              </div>
            </div>

            {/* Subtitle / Description - Slides UP and Fades IN */}
            <div 
              className="mt-12 max-w-2xl border-l-4 border-[#F97316] pl-8 bg-[#1E2D3D]/5 p-6  rounded-r-lg transition-all duration-700 ease-out"
              style={{
                opacity: progress > 0.3 ? 1 : 0,
                transform: `translateY(${50 * (1 - Math.min(progress * 1.5, 1))}px)`,
                textShadow: '0 2px 8px rgba(0,0,0,0.8)'
              }}
            >
               <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight text-white">
                 {'現場の'}<span className="text-[#F97316]">{'「運ぶ」'}</span>{'を確実に。'}<br/>
                 {'揚重・荷揚げの専門チーム。'}
               </h2>
               <p className="text-white/80 leading-relaxed font-mono text-sm">
                 {'石膏ボード・LGS・建材の搬入から間配りまで。'}<br/>
                 {'BASE合同会社は、確かな技術と体力で現場の物流を支えます。'}
               </p>
            </div>

          </div>
        </div>

        {/* Scroll Prompt - Shows progress and changes based on state */}
        <div 
          className="absolute bottom-10 left-0 w-full flex flex-col justify-center items-center pointer-events-none transition-opacity duration-500"
          style={{ opacity: progress < 1 ? 1 : 0 }}
        >
          {/* Progress bar */}
          <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden mb-4">
            <div 
              className="h-full bg-[#F97316] rounded-full transition-all duration-100"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <div className="flex items-center">
            <div className="h-[1px] w-20 bg-white"></div>
            <div className="mx-4 font-oswald text-xs tracking-widest text-[#F97316] animate-pulse">
              {progress < 1 ? 'SCROLL TO BUILD' : 'COMPLETE'}
            </div>
            <div className="h-[1px] w-20 bg-white"></div>
          </div>
        </div>

        {/* Down arrow indicator when complete */}
        <div 
          className="absolute bottom-10 left-0 w-full flex justify-center items-center pointer-events-none transition-opacity duration-500"
          style={{ opacity: progress >= 1 ? 1 : 0 }}
        >
          <div className="flex flex-col items-center">
            <div className="font-oswald text-xs tracking-widest text-[#F97316] mb-2">CONTINUE</div>
            <svg 
              className="w-6 h-6 text-[#F97316] animate-bounce" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
};
