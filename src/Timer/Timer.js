
import { useState, useEffect, useRef } from 'react';

function Clock() {
	const countdownTime = 30;
  const [time, setTime] = useState(countdownTime * 60);
  const [running, setRunning] = useState(true);
  const timer = useRef(null);

  useEffect(() => {
    if (running && time > 0) {
      timer.current = setInterval(() => {
        setTime(prev => Math.max(prev - 1, 0));
      }, 1000);
    }

    return () => clearInterval(timer.current);
  }, [running, time]);

  const handleStart = () => {
    if (time > 0) {
      setRunning(true);
    }
  };

  const handleStop = () => {
    setRunning(false);
  };

  const handleReset = () => {
    setRunning(false);
    setTime(30 * 60);
  };

  const handleCountdown = (seconds) => {
    setTime(seconds);
    setRunning(true);
  };

  const format = (time) => {
    const hh = String(Math.floor(time / 3600)).padStart(2, '0');
    const mm = String(Math.floor((time % 3600) / 60)).padStart(2, '0');
    const ss = String(time % 60).padStart(2, '0');

    return hh !== '00' ? `${hh}:${mm}:${ss}` : `${mm}:${ss}`;
  };

  return (
    <div className="container">
      <h2 className='timer__text'>{format(time)}</h2>

      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default Clock;
