
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./stopwatch.css";

const Stopwatch = () => {
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timeElapsedSec, setTimeElapsedSec] = useState(0);
  const timeInterval = useRef(null);

  useEffect(() => {
    // Cleanup when component unmounts
    return () => {
      clearInterval(timeInterval.current);
    };
  }, []);

  const onResetTimer = () => {
    clearInterval(timeInterval.current);
    setIsTimerRunning(false);
    setTimeElapsedSec(0);
  };

  const onStopTimer = () => {
    clearInterval(timeInterval.current);
    setIsTimerRunning(false);
  };

  const updateTime = () => {
    setTimeElapsedSec((prevState) => prevState + 1);
  };

  const onStartTimer = () => {
    timeInterval.current = setInterval(updateTime, 1000);
    setIsTimerRunning(true);
  };

  const renderSeconds = () => {
    const seconds = timeElapsedSec % 60;
    return seconds < 10 ? `0${seconds}` : seconds;
  };

  const renderMinutes = () => {
    const minutes = Math.floor(timeElapsedSec / 60);
    return minutes < 10 ? `0${minutes}` : minutes;
  };

  const time = `${renderMinutes()}:${renderSeconds()}`;

  return (
    <div className="bg-container">
      <div className="content-container">
        <h1 className="title">Stopwatch</h1>

        <div className="stopwatch-con">
          <h1 className="stopwatch-time">{time}</h1>

          <div className="timer-buttons">
            <button
              type="button"
              className="start"
              onClick={onStartTimer}
              disabled={isTimerRunning}
            >
              Start
            </button>

            <button
              type="button"
              className="stop"
              onClick={onStopTimer}
            >
              Stop
            </button>

            <button
              type="button"
              className="reset "
              onClick={onResetTimer}
            >
              Reset
            </button>
          </div>
        </div>

        {/* Optional: link back to home or other routes */}
        <Link to="/" className="back-link">Go Back</Link>
      </div>
    </div>
  );
};

export default Stopwatch;
