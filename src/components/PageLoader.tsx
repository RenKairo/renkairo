import React, { useState, useEffect } from 'react';
import { ToriiLogo } from './ToriiLogo';

interface PageLoaderProps {
  onComplete: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [fadingOut, setFadingOut] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(15);

  const handleFinish = () => {
    if (fadingOut) return;
    setFadingOut(true);
    sessionStorage.setItem('renkairo-intro-seen', '1');
    setTimeout(onComplete, 350);
  };

  useEffect(() => {
    if (sessionStorage.getItem('renkairo-intro-seen') === '1') {
      onComplete();
      return;
    }

    const tick = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(tick);
          handleFinish();
          return 100;
        }
        return Math.min(100, prev + 22);
      });
    }, 140);

    const safety = window.setTimeout(handleFinish, 1200);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <div
      onClick={handleFinish}
      className={`fixed inset-0 z-[60] bg-[#0a0b0e] text-white flex flex-col items-center justify-center p-6 cursor-pointer select-none transition-opacity duration-300 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center space-y-6 max-w-xs w-full text-center">
        <ToriiLogo size="lg" showBlogBadge={false} />
        <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-red-600 transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-[11px] font-mono text-slate-400 tracking-wider uppercase">
          Initializing Cloud &amp; RDTP Portal • Click to Skip
        </div>
      </div>
    </div>
  );
};
