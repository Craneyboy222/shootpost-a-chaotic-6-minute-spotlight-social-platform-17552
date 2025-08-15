import React from 'react';

export function SpotlightTimer({ duration, onComplete }: { duration: number; onComplete: () => void; }) {
  const [timeLeft, setTimeLeft] = React.useState(duration);

  React.useEffect(() => {
    if (timeLeft <= 0) {
      onComplete();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onComplete]);

  return <div>{timeLeft} seconds left</div>;
}