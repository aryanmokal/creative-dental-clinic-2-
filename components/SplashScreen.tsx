
import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'appear' | 'shine' | 'zoomOut' | 'finished'>('appear');

  // SVG Path for the stylized tooth matching the reference image
  const outerToothPath = "M12,4.5 C16.5,4.5 21,4.5 21,9.5 C21,13 19.5,17.5 18,20.5 C17.5,21.5 16.5,22 15.5,22 C14.5,22 13.5,21.5 13,20 C12.7,19 11.3,19 11,20 C10.5,21.5 9.5,22 8.5,22 C7.5,22 6.5,21.5 6,20.5 C4.5,17.5 3,13 3,9.5 C3,4.5 7.5,4.5 12,4.5 Z";
  const internalGroovePath = "M8.5,8 C10.5,10 13.5,10 15.5,8";

  useEffect(() => {
    // Phase 1: Tooth appears (0.8s)
    const t1 = setTimeout(() => setPhase('shine'), 800);
    // Phase 2: Display name and shine (2s)
    const t2 = setTimeout(() => setPhase('zoomOut'), 2800);
    // Phase 3: Zoom out and transition to app (0.6s)
    const t3 = setTimeout(() => {
      setPhase('finished');
      onComplete();
    }, 3400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  if (phase === 'finished') return null;

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-700 ${phase === 'zoomOut' ? 'opacity-0' : 'opacity-100'}`}>
      <style>{`
        @keyframes sweep {
          0% { transform: translateX(-150%) skewX(-25deg); }
          100% { transform: translateX(150%) skewX(-25deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .tooth-border {
          stroke: #2563eb; /* blue-600 */
          stroke-width: 0.8;
          fill: white;
          stroke-linejoin: round;
        }
        .groove-line {
          stroke: #2563eb;
          stroke-width: 0.6;
          fill: none;
          stroke-linecap: round;
          opacity: 0.6;
        }
        .shine-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
        }
        .shine-bar {
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(
            to right,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.9) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          animation: sweep 1.8s infinite ease-in-out;
        }
        .zoom-transition {
          transition: all 0.7s cubic-bezier(0.6, -0.28, 0.735, 0.045);
        }
      `}</style>

      <div className={`relative flex flex-col items-center zoom-transition ${phase === 'zoomOut' ? 'scale-[3] opacity-0' : 'scale-100'}`}>
        {/* The Molar Shape from Reference */}
        <div className="relative w-48 h-48 animate-[float_3s_ease-in-out_infinite]">
          <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-xl">
            {/* Main Tooth Body */}
            <path 
              className="tooth-border"
              d={outerToothPath} 
            />
            {/* Top Groove Line */}
            <path 
              className="groove-line"
              d={internalGroovePath}
            />
          </svg>
          
          {/* Glaze Shine Overlay */}
          {(phase === 'shine' || phase === 'zoomOut') && (
            <div className="shine-container" style={{ 
              maskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='${outerToothPath}' /%3E%3C/svg%3E")`, 
              WebkitMaskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='${outerToothPath}' /%3E%3C/svg%3E")`,
              maskSize: "contain", 
              WebkitMaskSize: "contain", 
              maskRepeat: "no-repeat", 
              WebkitMaskRepeat: "no-repeat", 
              maskPosition: "center", 
              WebkitMaskPosition: "center" 
            }}>
              <div className="shine-bar"></div>
            </div>
          )}
        </div>

        {/* Brand Text Reveal */}
        <div className={`mt-10 transition-all duration-1000 flex flex-col items-center ${phase === 'shine' || phase === 'zoomOut' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h1 className="text-3xl md:text-5xl font-serif text-blue-900 font-bold tracking-tight">Creative Dental Clinic</h1>
          <div className="h-1 w-32 bg-blue-600 rounded-full mt-3 shadow-lg animate-[grow_1.2s_ease-out_forwards]"></div>
          <p className="text-blue-600 font-bold tracking-[0.3em] text-[10px] mt-2 uppercase opacity-60">Excellence in Dentistry</p>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
