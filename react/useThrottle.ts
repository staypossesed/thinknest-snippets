import { useState, useCallback, useRef } from "react";

export function useThrottle<T>(value: T, delay: number): T {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastRan = useRef(Date.now());

  if (Date.now() - lastRan.current >= delay) {
    lastRan.current = Date.now();
    setThrottledValue(value);
  }

  return throttledValue;
}
