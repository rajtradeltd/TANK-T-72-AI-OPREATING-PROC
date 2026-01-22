
import React, { useEffect, useRef } from 'react';

interface AmnUnloadScreenProps {
  selectedIndex: number;
}

export const AmnUnloadScreen: React.FC<AmnUnloadScreenProps> = ({ selectedIndex }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const steps = [
    { title: "Check Clm Auto, Mode On Ruch (Cdr & Gnr Both)", result: "Unloading mode standby" },
    { title: "Cdr All Cb On.", result: "Commander system powered" },
    { title: "Gnr All Cb On.", result: "Gunner system powered" },
    { title: "Check Amn Qty", result: "Ammunition status verified" },
    { title: "Amn Selector Sw To Unloding Amn", result: "Selection switch engaged" },
    { title: "Press Alg", result: "Auto-loader reversal initiated" },
    { title: "Remove Projectile & Charger From Cassette", result: "Round cleared from chamber" }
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
          SYSTEM FAULT REMEDIATION / AMMUNITION UNLOADING PROTOCOL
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
              className={`p-5 border transition-all duration-200 ${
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
                <h3 className={`text-[18px] font-bold leading-tight ${isActive ? 'text-white' : 'text-gray-400'}`}>
                  {step.title}
                </h3>
                <p className={`text-[11px] italic mt-1 ${isActive ? 'text-[#2a8a8a]' : 'text-gray-600'}`}>
                  EXPECTED: {step.result}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Meta Footer */}
      <div className="mt-8 flex justify-between items-center text-[10px] text-[#222] border-t border-[#111] pt-4">
        <span className="tracking-[0.2em]">MANUAL REF: TFCS-14-CASSETTE-099</span>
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
