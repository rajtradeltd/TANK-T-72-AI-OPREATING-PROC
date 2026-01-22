
export type SystemStatus = 'READY' | 'ACTIVE' | 'OFF' | 'ERROR' | 'STANDBY';

export interface MenuItem {
  id: string;
  label: string;
  status: SystemStatus;
}

export interface TacticalState {
  range: number;
  azimuth: number;
  elevation: number;
  isFiring: boolean;
  selectedAmmunition: string;
}
