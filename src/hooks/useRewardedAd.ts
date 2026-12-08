import { useState, useCallback, useRef, useEffect } from 'react';
import { retroAudio } from '../utils/retroAudio';
import { haptics } from '../utils/haptics';

export interface UseRewardedAdReturn {
  isLoading: boolean;
  isCompleted: boolean;
  showAd: () => Promise<boolean>;
  resetAd: () => void;
  timeRemainingSeconds: number;
}

/**
 * useRewardedAd - Simulated Rewarded Ad hook for NutriAndina Bolivia
 * Returns a Promise that resolves after exactly 2 seconds (2000ms).
 */
export function useRewardedAd(): UseRewardedAdReturn {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number>(2);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const resetAd = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsLoading(false);
    setIsCompleted(false);
    setTimeRemainingSeconds(2);
  }, []);

  const showAd = useCallback((): Promise<boolean> => {
    return new Promise((resolve) => {
      // Clear any prior timer
      if (timerRef.current) clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);

      setIsLoading(true);
      setIsCompleted(false);
      setTimeRemainingSeconds(2);

      retroAudio.playStageEnterSound();
      haptics.trigger('selection');

      // Countdown ticker for the 2 seconds
      intervalRef.current = setInterval(() => {
        setTimeRemainingSeconds((prev) => {
          if (prev <= 1) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Resolve the promise strictly after 2 seconds (2000 ms)
      timerRef.current = setTimeout(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsLoading(false);
        setIsCompleted(true);
        setTimeRemainingSeconds(0);

        retroAudio.playCollectSound();
        haptics.trigger('success');

        resolve(true);
      }, 2000);
    });
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return {
    isLoading,
    isCompleted,
    showAd,
    resetAd,
    timeRemainingSeconds,
  };
}

export default useRewardedAd;
