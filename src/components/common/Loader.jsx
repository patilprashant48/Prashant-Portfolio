import { useEffect, useState } from 'react';

const Loader = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsComplete(true);
            if (onLoadingComplete) {
              onLoadingComplete();
            }
          }, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  if (isComplete) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] bg-darker flex flex-col items-center justify-center transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Animated Logo/Icon */}
      <div className="relative mb-8">
        <div className="w-16 h-16 border-4 border-primary/30 rounded-full" />
        <div 
          className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-primary rounded-full animate-spin"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-display font-bold gradient-text">P</span>
        </div>
      </div>

      {/* Loading Text */}
      <p className="text-light/70 font-medium mb-4">Loading Experience</p>

      {/* Progress Bar */}
      <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 ease-out rounded-full"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      {/* Progress Percentage */}
      <p className="text-light/50 text-sm mt-2">
        {Math.min(Math.round(progress), 100)}%
      </p>
    </div>
  );
};

export default Loader;
