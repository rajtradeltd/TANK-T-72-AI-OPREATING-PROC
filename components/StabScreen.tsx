
import React, { useEffect, useRef } from 'react';

interface StabScreenProps {
  selectedIndex: number;
}

export const StabScreen: React.FC<StabScreenProps> = ({ selectedIndex }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const steps = [
    { title: "Mode On Abt (Cdr & Gnr Both)", result: "Control mode synchronized" },
    { title: "Cdr All Cb On.", result: "Commander power grid active" },
    { title: "Gnr All Cb On.", result: "Gunner power grid active" },
    { title: "Dvr Cupola Properly Close", result: "Environmental seal verified" },
    { title: "Unlock The Turret Lock", result: "Mechanical travel lock disengaged" },
    { title: "No-01 Toggle Switch On", result: "Primary hydraulics energized" },
    { title: "Disengage Gyro Case Uncase Lever (12 To 7 O'Clock)", result: "Inertial sensors initialized" },
    { title: "Unlock Disengage Lever (6 To 9 O'Clock)", result: "Manual drive bypass cleared" },
    { title: "No-02 Toggle Switch On", result: "Full stabilization loop closed" },
    { title: "Move The Control Box Right, Left & Up, Down", result: "Servo-response test confirmed" }
  ];

  useEffect(() => {
    const activeItem = scrollRef.current?.children[selectedIndex] as HTMLElement;
    if (activeItem) {
      activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedIndex]);

  return (
    <div className="w-full h-full bg-[#05080c] flex flex-col p-8 font-mono">
      {/* Red Status Header */}
      <div className="bg-[#b32424] h-8 flex items-center px-4 mb-6 border-l-4 border-white">
        <span className="text-white font-bold text-[12px] tracking-[0.3em] uppercase">
          SYSTEM FAULT REMEDIATION / STABILIZATION ACTIVATION PROTOCOL
        </span>
      </div>

      {/* Steps Container */}
      <div 
        ref={scrollRef}
        className="flex-1 flex flex-col gap-4 overflow-y-auto custom-scrollbar pr-4"
      >
        {steps.map((step, index) => {
          const isActive = index === selectedIndex;
          return (
            <div 
              key={index}
              className={`p-4 border transition-all duration-200 ${
                isActive 
                  ? 'bg-[#1a2e2e] border-[#2a8a8a] shadow-[inset_0_0_20px_rgba(42,138,138,0.2)]' 
                  : 'bg-[#0a0f14] border-[#1a1a1a] opacity-60'
              }`}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 text-[10px] font-bold tracking-widest ${
                    isActive ? 'bg-[#2a8a8a] text-white' : 'bg-[#333] text-gray-500'
                  }`}>
                    STEP {index + 1}
                  </span>
                  {isActive && <span className="text-[#2a8a8a] text-[10px] animate-pulse">ACTIVE_TASK</span>}
                </div>
                <h3 className={`text-[17px] font-bold leading-tight ${isActive ? 'text-white' : 'text-gray-400'}`}>
                  {step.title}
                </h3>
                <p className={`text-[10px] italic mt-1 ${isActive ? 'text-[#2a8a8a]' : 'text-gray-600'}`}>
                  EXPECTED: {step.result}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Meta Footer */}
      <div className="mt-8 flex justify-between items-center text-[10px] text-[#222] border-t border-[#111] pt-4">
        <span className="tracking-[0.2em]">MANUAL REF: TFCS-STAB-NAV-102</span>
        <span className="tracking-[0.2em] text-[#3a1a1a]">RESTRICTED ACCESS ONLY</span>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #05080c; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1a2e2e; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #2a8a8a; }
      `}</style>
    </div>
  );
};
