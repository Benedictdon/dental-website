import { useState, useEffect } from 'react';

export const useVisitorCount = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const KEY = 'belleville_visitor_count';
    const SESSION_KEY = 'belleville_session_counted';
    
    const currentCount = parseInt(localStorage.getItem(KEY) || '1240');
    
    if (!sessionStorage.getItem(SESSION_KEY)) {
      const newCount = currentCount + 1;
      localStorage.setItem(KEY, newCount.toString());
      sessionStorage.setItem(SESSION_KEY, 'true');
      setCount(newCount);
    } else {
      setCount(currentCount);
    }
  }, []);

  return count;
};
