"use client";

import { useRef, useCallback, MutableRefObject } from "react";

interface MagneticHoverResult {
  containerRef: MutableRefObject<HTMLDivElement | null>;
  imageRef: MutableRefObject<HTMLDivElement | null>;
  handleMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
  handleMouseLeave: () => void;
}

export function useMagneticHover(strength: number = 15): MagneticHoverResult {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current || !imageRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const deltaX = ((x - centerX) / centerX) * strength;
      const deltaY = ((y - centerY) / centerY) * strength;

      imageRef.current.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.08)`;
      imageRef.current.style.transition = "transform 0.1s ease-out";
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => {
    if (!imageRef.current) return;
    imageRef.current.style.transform = "translate(0px, 0px) scale(1)";
    imageRef.current.style.transition = "transform 0.4s ease-out";
  }, []);

  return { containerRef, imageRef, handleMouseMove, handleMouseLeave };
}
