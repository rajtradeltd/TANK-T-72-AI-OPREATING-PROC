
import React from 'react';

interface SideControlsProps {
  onAction: (action: 'ENTER' | 'BACK' | 'OK' | 'UP' | 'DOWN') => void;
}

export const SideControls: React.FC<SideControlsProps> = ({ onAction }) => {
  return (
    <div className="w-28 bg-[#0a0a0a] border-l border-[#1a1a1a] flex flex-col p-2 gap-2 justify-center">
      <div className="flex flex-col gap-1 mb-2">
        <button 
          onClick={() => onAction('UP')}
          className="w-full h-12 bg-[#222] border border-[#333] text-gray-400 hover:text-white flex items-center justify-center active:bg-[#444] transition-all"
          title="UP"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
        </button>
        <button 
          onClick={() => onAction('DOWN')}
          className="w-full h-12 bg-[#222] border border-[#333] text-gray-400 hover:text-white flex items-center justify-center active:bg-[#444] transition-all"
          title="DOWN"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </button>
      </div>

      <ActionButton 
        label="Enter" 
        onClick={() => onAction('ENTER')} 
        variant="primary"
      />
      <ActionButton 
        label="Back" 
        onClick={() => onAction('BACK')} 
        variant="secondary"
      />
      <ActionButton 
        label="OK" 
        onClick={() => onAction('OK')} 
        variant="success"
      />
    </div>
  );
};

interface ActionButtonProps {
  label: string;
  onClick: () => void;
  variant: 'primary' | 'secondary' | 'success';
}

const ActionButton: React.FC<ActionButtonProps> = ({ label, onClick, variant }) => {
  const getColors = () => {
    switch (variant) {
      case 'primary': return 'bg-[#1a3a6a] border-[#2a4a8a] text-white hover:bg-[#1f4580]';
      case 'secondary': return 'bg-[#2a2a2a] border-[#3a3a3a] text-gray-300 hover:bg-[#333]';
      case 'success': return 'bg-[#1a6a3a] border-[#2a8a4a] text-white hover:bg-[#1f8045]';
    }
  };

  return (
    <button
      onClick={onClick}
      className={`
        w-full h-16 rounded border font-bold uppercase text-[11px] tracking-widest
        transition-all duration-150 active:scale-95 flex items-center justify-center
        ${getColors()}
      `}
    >
      {label}
    </button>
  );
};
