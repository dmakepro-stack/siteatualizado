import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-dark via-navy to-primary flex items-center justify-center">
      <div className="text-center space-y-8">
        <div className="relative">
          <div className="animate-pulse-slow">
            <img
              src="/dmarke-logo.svg"
              alt="DMarke Logo"
              className="h-20 w-auto mx-auto drop-shadow-[0_0_20px_rgba(212,175,55,0.8)] drop-shadow-[0_0_40px_rgba(212,175,55,0.5)]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-gold to-gold-light blur-3xl opacity-40 animate-pulse"></div>
        </div>

        <div className="w-64 mx-auto">
          <div className="h-2 bg-white bg-opacity-20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-white mt-4 font-semibold">{progress}%</p>
        </div>
      </div>
    </div>
  );
}
