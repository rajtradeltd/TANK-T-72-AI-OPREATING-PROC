
import React from 'react';
import { TacticalState } from '../types';

interface StatusOverlayProps {
  time: string;
  state: TacticalState;
}

export const StatusOverlay: React.FC<StatusOverlayProps> = ({ time, state }) => {
  return (
    <div className="absolute inset-0 pointer-events-none font-['Share_Tech_Mono'] text-white">
      {/* Elements removed per user request (Clock, Stab Ready, Day/IT) */}
    </div>
  );
};
