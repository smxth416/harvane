"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  useLayoutEffect,
} from "react";
import Lenis from "lenis";

/**
 * Type definitions for the Smooth Scroll Context
 */
export interface SmoothScrollContextValue {
  lenis: Lenis | null;
  scroll: number;
  velocity: number;
  progress: number;
  isScrolling: boolean;
  direction: number;
  pause: () => void;
  resume: () => void;
  scrollTo: (target: string | HTMLElement | number, options?: Record<string, unknown>) => void;
  lock: () => void;
  unlock: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | undefined>(
  undefined
);

export { SmoothScrollContext };

interface SmoothScrollProviderProps {
  children: React.ReactNode;
  options?: Record<string, unknown>;
}

/**
 * SmoothScrollProvider
 * 
 * A high-performance wrapper for Lenis smooth scrolling.
 * Implements manual RAF loop with delta-based time for consistency.
 */
export const SmoothScrollProvider: React.FC<SmoothScrollProviderProps> = ({
  children,
  options = {},
}) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  
  // Stabilize options to prevent infinite re-renders
  const optionsString = JSON.stringify(options);
  const memoizedOptions = React.useMemo(() => options, [optionsString]);
  const [scrollData, setScrollData] = useState({
    scroll: 0,
    velocity: 0,
    progress: 0,
    isScrolling: false,
    direction: 0,
  });

  const lenisRef = useRef<Lenis | null>(null);
  const requestRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  // Manual RequestAnimationFrame loop for high-performance delta-based animation
  const animate = useCallback((time: number) => {
    if (lenisRef.current) {
      lenisRef.current.raf(time);
    }
    requestRef.current = requestAnimationFrame(animate);
  }, []);

  // Isomorphic layout effect helper
  const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

  // Initialize Lenis on client-side
  useIsomorphicLayoutEffect(() => {
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Framer-like deceleration
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
      ...options,
    });

    lenisRef.current = lenisInstance;
    setLenis(lenisInstance);

    // Sync state with Lenis events
    const handleScroll = (e: {
      scroll: number;
      velocity: number;
      progress: number;
      direction: number;
    }) => {
      // We throttle state updates slightly or use the event data
      setScrollData({
        scroll: e.scroll,
        velocity: e.velocity,
        progress: e.progress,
        isScrolling: Math.abs(e.velocity) > 0.1,
        direction: e.direction,
      });
    };

    // Initial scroll sync
    lenisInstance.on("scroll", handleScroll);

    // Start RAF loop
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      lenisInstance.destroy();
      lenisRef.current = null;
    };
  }, [animate, memoizedOptions]);

  // Methods
  const pause = useCallback(() => lenisRef.current?.stop(), []);
  const resume = useCallback(() => lenisRef.current?.start(), []);
  const scrollTo = useCallback((target: string | HTMLElement | number, options?: Record<string, unknown>) => 
    lenisRef.current?.scrollTo(target, options), []);
  
  const lock = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.stop();
      document.body.classList.add('lenis-stopped');
      document.body.style.overflow = "hidden";
    }
  }, []);

  const unlock = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.start();
      document.body.classList.remove('lenis-stopped');
      document.body.style.overflow = "";
    }
  }, []);

  // Memoize the context value to prevent unnecessary re-renders of consumers
  // only when essential properties change.
  const value = React.useMemo(() => ({
    lenis,
    ...scrollData,
    pause,
    resume,
    scrollTo,
    lock,
    unlock,
  }), [lenis, scrollData, pause, resume, scrollTo, lock, unlock]);

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
