import { useState, useEffect } from 'react';
import { ClockIcon, PlayIcon, PauseIcon, StopIcon } from '@heroicons/react/24/outline';

function CookingTimer({ recipeName }) {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [inputMinutes, setInputMinutes] = useState(25);

  useEffect(() => {
    let interval;
    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime(time => {
          if (time <= 1) {
            setIsRunning(false);
            // Play notification sound or show notification
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification(`${recipeName} Timer Complete!`, {
                body: 'Your cooking timer has finished.',
                icon: '/vite.svg'
              });
            }
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, time, recipeName]);

  const startTimer = () => {
    if (time === 0) {
      setTime(inputMinutes * 60);
    }
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const requestNotificationPermission = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  };

  return (
    <div className="cooking-timer">
      <div className="timer-header">
        <ClockIcon className="timer-icon" />
        <h4>Cooking Timer</h4>
      </div>
      
      {time === 0 && !isRunning ? (
        <div className="timer-setup">
          <div className="time-input">
            <input
              type="number"
              value={inputMinutes}
              onChange={(e) => setInputMinutes(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              max="180"
              className="minutes-input"
            />
            <span>minutes</span>
          </div>
          <button onClick={startTimer} className="btn btn-primary timer-btn">
            <PlayIcon className="btn-icon" />
            Start Timer
          </button>
          <button onClick={requestNotificationPermission} className="btn-text">
            Enable Notifications
          </button>
        </div>
      ) : (
        <div className="timer-display">
          <div className={`timer-circle ${time <= 60 ? 'warning' : ''} ${time <= 10 ? 'critical' : ''}`}>
            <div className="timer-time">{formatTime(time)}</div>
            <div className="timer-progress" style={{
              background: `conic-gradient(var(--accent-primary) ${((inputMinutes * 60 - time) / (inputMinutes * 60)) * 360}deg, var(--border-color) 0deg)`
            }}></div>
          </div>
          <div className="timer-controls">
            {isRunning ? (
              <button onClick={pauseTimer} className="btn btn-secondary timer-btn">
                <PauseIcon className="btn-icon" />
                Pause
              </button>
            ) : (
              <button onClick={startTimer} className="btn btn-primary timer-btn">
                <PlayIcon className="btn-icon" />
                Resume
              </button>
            )}
            <button onClick={resetTimer} className="btn btn-outline timer-btn">
              <StopIcon className="btn-icon" />
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CookingTimer;