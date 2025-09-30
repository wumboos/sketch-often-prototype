import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';

interface TimerProps {
  duration: number; // in seconds
  onComplete?: () => void;
  autoStart?: boolean;
}

export const Timer: React.FC<TimerProps> = ({ duration, onComplete, autoStart = false }) => {
  const { timeRemaining, isActive, isPaused, formattedTime, start, pause, resume, reset } = useTimer({
    initialTime: duration,
    onComplete,
  });

  React.useEffect(() => {
    if (autoStart && !isActive) {
      start();
    }
  }, [autoStart, isActive, start]);

  const progress = ((duration - timeRemaining) / duration) * 100;

  const handlePlayPause = () => {
    if (!isActive) {
      start();
    } else if (isPaused) {
      resume();
    } else {
      pause();
    }
  };

  return (
    <div className="timer-container bg-white rounded-lg shadow-md p-4 min-w-[200px]">
      <div className="relative mb-4">
        {/* Circular Progress */}
        <svg className="w-20 h-20 mx-auto transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="#3b82f6"
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-linear"
          />
        </svg>
        
        {/* Time Display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-mono font-bold text-gray-800">
            {formattedTime}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={handlePlayPause}
          className="flex items-center justify-center w-10 h-10 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors"
        >
          {!isActive || isPaused ? <Play size={16} /> : <Pause size={16} />}
        </button>
        
        <button
          onClick={reset}
          className="flex items-center justify-center w-10 h-10 bg-gray-500 hover:bg-gray-600 text-white rounded-full transition-colors"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Status */}
      <div className="text-center mt-2">
        <span className="text-xs text-gray-500">
          {!isActive ? 'Ready' : isPaused ? 'Paused' : 'Drawing...'}
        </span>
      </div>
    </div>
  );
};