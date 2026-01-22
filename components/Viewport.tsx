
import React, { useRef, useEffect } from 'react';
import { TacticalState } from '../types';

interface ViewportProps {
  tacticalState: TacticalState;
}

export const Viewport: React.FC<ViewportProps> = ({ tacticalState }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        // Silent fail for environment where camera is restricted
      }
    }
    startCamera();
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-[#050505]">
      {/* Simulated Camera Feed */}
      <video 
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale contrast-150"
      />
      
      {/* Clean Tactical Reticle */}
      <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-300
        ${tacticalState.isFiring ? 'scale-105' : 'scale-100'}`}>
        
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" className="opacity-60">
            {/* Center Crosshair */}
            <line x1="500" y1="480" x2="500" y2="495" stroke="white" strokeWidth="1" />
            <line x1="500" y1="505" x2="500" y2="520" stroke="white" strokeWidth="1" />
            <line x1="480" y1="500" x2="495" y2="500" stroke="white" strokeWidth="1" />
            <line x1="505" y1="500" x2="520" y2="500" stroke="white" strokeWidth="1" />
            
            {/* Field Corner Brackets */}
            <path d="M 440 440 L 460 440 M 440 440 L 440 460" stroke="white" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M 560 440 L 540 440 M 560 440 L 560 460" stroke="white" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M 440 560 L 460 560 M 440 560 L 440 540" stroke="white" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M 560 560 L 540 560 M 560 560 L 560 540" stroke="white" strokeWidth="1" fill="none" opacity="0.3" />
        </svg>

        {/* Firing Flash */}
        {tacticalState.isFiring && (
            <div className="absolute inset-0 bg-white/10 animate-pulse" />
        )}
      </div>

      {/* Screen scanlines effect */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px]" />
    </div>
  );
};
