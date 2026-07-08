import { useEffect, useState } from 'react';
import { TIMER } from '../config/config';

export default function QuestionTimer({ reset, handleTimeExpired }) {
  const [remainingTime, setRemainingTime] = useState(TIMER);
  // Timeout if no answer has been selected.
  useEffect(() => {
    const timeout = setTimeout(handleTimeExpired, TIMER);
    return () => {
      clearTimeout(timeout);
    };
  }, [reset]);

  // Timer INTERVAL for the Progress Bar.
  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime(prevTime => prevTime - 1000);
    }, 1000);

    return () => {
      clearInterval(interval);
      setRemainingTime(prevTime => TIMER);
    };
  }, [reset]);

  return (
    <>
      <progress id="question-time" value={remainingTime} max={TIMER} />
    </>
  );
}
