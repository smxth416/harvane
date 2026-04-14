import { useContext } from "react";
import { SmoothScrollContext } from "@/providers/SmoothScrollProvider";

/**
 * Custom hook to access the Lenis smooth scroll instance and values.
 * Provides real-time scroll position, velocity, and control methods.
 * 
 * @returns {SmoothScrollContextValue} The scroll context values and methods.
 */
export const useSmoothScroll = () => {
  const context = useContext(SmoothScrollContext);
  if (!context) {
    throw new Error(
      "useSmoothScroll must be used within a SmoothScrollProvider"
    );
  }
  return context;
};
