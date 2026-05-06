import { useState, useEffect } from 'react';

export default function useCountUp(end, duration = 1800, trigger = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    
    let startTimestamp = null;
    let requestRef = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = timestamp - startTimestamp;
      const ratio = Math.min(progress / duration, 1);
      
      // easeOutExpo
      const easeOutExpo = ratio === 1 ? 1 : 1 - Math.pow(2, -10 * ratio);
      
      setCount(Math.floor(easeOutExpo * end));
      
      if (progress < duration) {
        requestRef = window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    
    requestRef = window.requestAnimationFrame(step);

    return () => {
      if (requestRef) cancelAnimationFrame(requestRef);
    };
  }, [end, duration, trigger]);

  return count;
}
