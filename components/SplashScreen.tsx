import React, { useState, useEffect } from 'react';

interface SplashScreenProps {
  onFinished: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);
  const [isFadingIn, setIsFadingIn] = useState(false);

  useEffect(() => {
    // Trigger fade-in
    const fadeInTimer = setTimeout(() => setIsFadingIn(true), 100);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinished, 500); // Wait for fade out
          return 100;
        }
        return prev + 1;
      });
    }, 25); 

    return () => {
      clearInterval(interval)
      clearTimeout(fadeInTimer);
    };
  }, [onFinished]);

  return (
    <div className={`fixed inset-0 bg-slate-50 flex flex-col justify-center items-center transition-opacity duration-500 z-50 ${progress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className={`transition-all duration-1000 flex flex-col items-center ${isFadingIn ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <span className="font-bold text-2xl text-slate-900 tracking-tight mb-4">
          Clic & Crée
        </span>
        <div className="w-64 bg-slate-200 rounded-full h-1.5">
          <div 
            className="bg-emerald-500 h-1.5 rounded-full transition-all duration-100 ease-linear" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
