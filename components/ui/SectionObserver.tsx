"use client";

import React, { useEffect, useRef, useState } from 'react';

interface Props {
  children: (isVisible: boolean) => React.ReactNode;
  threshold?: number;
  className?: string;
}

export const SectionObserver: React.FC<Props> = ({ children, threshold = 0.2, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    }, { threshold });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold]);

  return (
    <div ref={domRef} className={className}>
      {children(isVisible)}
    </div>
  );
};
