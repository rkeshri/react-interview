import React, { useState, useEffect } from 'react';
import './style.css';

export default function App() {
  const DEFAULT_TIMER = 10;

  const [counter, setCounter] = useState(DEFAULT_TIMER);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = React.useRef(null);

  useEffect(() => {
    if (isRunning && counter > 0) {
      intervalRef.current = setInterval(() => {
        setCounter((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, isPaused, counter]);

  useEffect(() => {
    if (counter === 0) {
      setIsRunning(false);
      clearInterval(intervalRef.current);
    }
  });

  const pauseCounter = () => {
    setIsPaused(true);
    // setIsRunning(false);
    clearInterval(intervalRef.current);
  };
  const handleClick = () => {
    setCounter(DEFAULT_TIMER);
    setIsRunning(true);
    setIsPaused(false);
  };
  const resumeCounter = () => {
    if (counter > 0) {
      setIsRunning(true);
      setIsPaused(false);
    }
  };

  return (
    <div>
      <h1>{counter === 0 ? 'takeOff' : counter}</h1>
      <button onClick={handleClick}>Start</button>
      <button onClick={pauseCounter}>Pause</button>
      <button onClick={resumeCounter}>Resume</button>
    </div>
  );
}
