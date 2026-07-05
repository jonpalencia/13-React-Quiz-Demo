import { useEffect, useState } from 'react';
import { TIMER } from '../config/config';

export default function QuestionTimer({ reset }) {
  const [remainingTime, setRemainingTime] = useState(TIMER);

  useEffect(() => {
    console.log('timer set');
    const interval = setInterval(() => {
      setRemainingTime(prevTime => prevTime - 10);
    }, 10);

    return () => {
      clearInterval(interval);
      setRemainingTime(TIMER);
      console.log('cleanup-render');
    };
  }, [reset]);

  return (
    <>
      <progress id="question-time" value={remainingTime} max={TIMER} />
    </>
  );
}
