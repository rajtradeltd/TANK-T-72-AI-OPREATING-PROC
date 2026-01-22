
import React from 'react';
import { MenuItem, SystemStatus } from '../types';

interface HeaderMenuProps {
  items: MenuItem[];
  onToggle: (id: string) => void;
}

export const HeaderMenu: React.FC<HeaderMenuProps> = ({ items, onToggle }) => {
  const getStatusColors = (status: SystemStatus) => {
    switch (status) {
      case 'ACTIVE': return 'bg-[#1a4a2a] border-[#2a6a2a] text-[#8aff8a] shadow-[inset_0_0_10px_rgba(42,106,42,0.5)]';
      case 'READY': return 'bg-[#111] border-[#222] text-[#4a6a4a]';
      default: return 'bg-[#0a0a0a] border-[#1a1a1a] text-[#333]';
    }
  };

  return (
    <div className="h-14 bg-black border-b border-[#1a1a1a] flex items-stretch px-2 gap-1 z-10">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onToggle(item.id)}
          className={`
            flex-1 flex flex-col items-center justify-center 
            border transition-all duration-150 uppercase font-bold
            ${getStatusColors(item.status)}
            hover:brightness-125 active:brightness-90
          `}
        >
          <span className="text-[9px] tracking-tight leading-none mb-1">{item.label}</span>
          <span className="text-[7px] font-mono opacity-80 leading-none">
            {item.status}
          </span>
        </button>
      ))}
    </div>
  );
};
