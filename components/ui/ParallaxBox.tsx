"use client";

import React, { useEffect, useRef } from 'react';

interface Props {
  children: React.ReactNode;
  speed?: number; // Negative for reverse direction
  className?: string;
}

export const ParallaxBox: React.FC<Props> = ({ children, speed = 0.5, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updatePosition = () => {
      if (!ref.current) return;
      const scrollY = window.pageYOffset;
      const elementTop = ref.current.offsetTop;
      // Calculate relative to viewport for smoother effect when in view
      // But for simple background parallax, global scrollY * speed is standard
      const offset = scrollY * speed;
      
      ref.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updatePosition);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
};
