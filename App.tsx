
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { HeaderMenu } from './components/HeaderMenu';
import { SideControls } from './components/SideControls';
import { Viewport } from './components/Viewport';
import { StatusOverlay } from './components/StatusOverlay';
import { AmnLoadScreen } from './components/AmnLoadScreen';
import { AmnUnloadScreen } from './components/AmnUnloadScreen';
import { StabScreen } from './components/StabScreen';
import { SystemStatus, MenuItem, TacticalState } from './types';

const INITIAL_MENU: MenuItem[] = [
  { id: 'amn-load', label: 'Amn Load', status: 'READY' },
  { id: 'amn-unload', label: 'Amn Unload', status: 'READY' },
  { id: 'stab', label: 'Stab', status: 'READY' },
  { id: 'auto-load', label: 'Auto Loading', status: 'READY' },
  { id: 'pwr-elev', label: 'Power Elev', status: 'READY' },
  { id: 'pwr-trav', label: 'Power Trav', status: 'READY' },
  { id: 'firing-gear', label: 'Firing Gear', status: 'READY' },
  { id: 'override', label: 'Over Ride', status: 'READY' },
];

type AppView = 'TACTICAL' | 'AMN_LOAD' | 'AMN_UNLOAD' | 'STAB';

const App: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU);
  const [currentView, setCurrentView] = useState<AppView>('TACTICAL');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [tacticalState, setTacticalState] = useState<TacticalState>({
    range: 1400,
    azimuth: 0,
    elevation: 0,
    isFiring: false,
    selectedAmmunition: 'MG',
  });
  const [systemTime, setSystemTime] = useState<string>('');

  const currentStepsCount = useMemo(() => {
    switch (currentView) {
      case 'AMN_LOAD': return 7;
      case 'AMN_UNLOAD': return 7;
      case 'STAB': return 10;
      default: return 0;
    }
  }, [currentView]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setSystemTime(now.toLocaleTimeString('en-GB', { hour12: false }));
      
      setTacticalState(prev => ({
        ...prev,
        azimuth: prev.azimuth + (Math.random() - 0.5) * 0.02,
        elevation: prev.elevation + (Math.random() - 0.5) * 0.01,
      }));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const handleMenuClick = useCallback((id: string) => {
    if (id === 'amn-load') {
      setCurrentView('AMN_LOAD');
      setSelectedIndex(0);
    } else if (id === 'amn-unload') {
      setCurrentView('AMN_UNLOAD');
      setSelectedIndex(0);
    } else if (id === 'stab') {
      setCurrentView('STAB');
      setSelectedIndex(0);
    } else {
      setCurrentView('TACTICAL');
    }
    
    setMenuItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: 'ACTIVE' };
      } else {
        return { ...item, status: 'READY' };
      }
    }));
  }, []);

  const handleAction = (action: 'ENTER' | 'BACK' | 'OK' | 'UP' | 'DOWN') => {
    if (action === 'BACK' && currentView !== 'TACTICAL') {
      setCurrentView('TACTICAL');
      setMenuItems(prev => prev.map(item => ({ ...item, status: 'READY' })));
      return;
    }

    if (currentView !== 'TACTICAL') {
      if (action === 'UP') {
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : 0));
      } else if (action === 'DOWN') {
        setSelectedIndex(prev => (prev < currentStepsCount - 1 ? prev + 1 : currentStepsCount - 1));
      } else if (action === 'OK' || action === 'ENTER') {
        setSelectedIndex(prev => (prev < currentStepsCount - 1 ? prev + 1 : prev));
      }
      return;
    }

    if (action === 'ENTER') {
       setTacticalState(prev => ({ ...prev, isFiring: true }));
       setTimeout(() => setTacticalState(prev => ({ ...prev, isFiring: false })), 500);
    }
  };

  return (
    <div className="relative h-screen w-screen bg-[#070707] flex flex-col overflow-hidden border border-[#1a1a1a]">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '100px 100px' }} />

      <HeaderMenu items={menuItems} onToggle={handleMenuClick} />

      <div className="flex flex-1 relative overflow-hidden">
        <div className="flex-1 relative bg-black flex items-center justify-center">
            {currentView === 'TACTICAL' && (
              <>
                <Viewport tacticalState={tacticalState} />
                <StatusOverlay time={systemTime} state={tacticalState} />
              </>
            )}
            {currentView === 'AMN_LOAD' && (
              <AmnLoadScreen selectedIndex={selectedIndex} />
            )}
            {currentView === 'AMN_UNLOAD' && (
              <AmnUnloadScreen selectedIndex={selectedIndex} />
            )}
            {currentView === 'STAB' && (
              <StabScreen selectedIndex={selectedIndex} />
            )}
        </div>

        <SideControls onAction={handleAction} />
      </div>
    </div>
  );
};

export default App;
