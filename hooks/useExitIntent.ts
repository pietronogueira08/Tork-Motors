"use client";

import { useEffect, useCallback } from "react";

export function useExitIntent(callback: () => void, delay: number = 500) {
  const handleMouseLeave = useCallback(
    (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setTimeout(() => {
          callback();
        }, delay);
      }
    },
    [callback, delay]
  );

  useEffect(() => {
    const hasShown = sessionStorage.getItem("exitIntentShown");
    if (hasShown) return;

    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 3000); // Wait 3s before activating

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseLeave]);
}
