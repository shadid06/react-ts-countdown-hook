import { useEffect, useRef, useState, useCallback } from "react";

export function useCountdown(initialSeconds: number = 120) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 🟢 Start the timer
  const start = useCallback(() => {
    if (timerRef.current) return; // prevent multiple intervals

    setIsActive(true);
    timerRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          timerRef.current = null;
          setIsActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  // 🔴 Stop the timer
  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      setIsActive(false);
    }
  }, []);

  // 🔁 Reset timer back to initial value
  const reset = useCallback(() => {
    stop();
    setSeconds(initialSeconds);
  }, [initialSeconds, stop]);

  // 🧹 Cleanup on unmount
  useEffect(() => {
    return () => stop();
  }, [stop]);

  // Format as mm:ss
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const formatted = `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;

  return {
    seconds,
    formatted,
    isActive,
    start,
    stop,
    reset, 
  };
}

