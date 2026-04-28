import { useState, useEffect, useRef } from 'react';

export const useTimer = () => {
  // Constants for focus and break times
  const WORK_TIME = 1500; // 25 minutes
  const BREAK_TIME = 300;  // 5 minutes

  const [seconds, setSeconds] = useState(WORK_TIME);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const toggle = () => setIsActive(!isActive);

  // General reset function
  const reset = (time = WORK_TIME) => {
    setIsActive(false);
    setSeconds(time);
  };

  // Switch to Work Mode
  const startWork = () => {
    setIsBreak(false);
    reset(WORK_TIME);
  };

  // Switch to Break Mode
  const startBreak = () => {
    setIsBreak(true);
    reset(BREAK_TIME);
  };

  // NEW: Restart function for the current mode
  const restart = () => {
    setIsActive(false);
    setSeconds(isBreak ? BREAK_TIME : WORK_TIME);
  };

  useEffect(() => {
    if (isActive && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => s - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      // Logic could be added here to trigger a notification or sound
      if (intervalRef.current) clearInterval(intervalRef.current);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, seconds]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return { 
    seconds, 
    isActive, 
    isBreak, 
    toggle, 
    reset, 
    restart, // Exporting restart
    startWork, 
    startBreak, 
    formatTime 
  };
};