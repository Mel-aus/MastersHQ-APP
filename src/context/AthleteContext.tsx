import React, { createContext, useContext, useMemo } from 'react';
import type { Division } from '../data/content';

export interface Athlete {
  name: string;
  initials: string;
  division: Division;
  ageGroup: string;
  state: string;
  qualified: boolean;
}

// Athlete context is props in the design prototype; here it's the seam where
// auth + Competition Corner athlete data will plug in for production.
const defaultAthlete: Athlete = {
  name: 'Sam Mitchell',
  initials: 'SM',
  division: 'RX',
  ageGroup: '45–49',
  state: 'VIC',
  qualified: true,
};

export interface AthleteContextValue extends Athlete {
  checkinTime: string;
  compSession: string;
}

const AthleteContext = createContext<AthleteContextValue | undefined>(undefined);

export function AthleteProvider({ children }: { children: React.ReactNode }) {
  const value = useMemo<AthleteContextValue>(() => {
    const a = defaultAthlete;
    const checkinTime = a.division === 'RX' ? '5:45 – 6:30 PM' : '5:00 – 5:45 PM';
    const compSession =
      a.division === 'RX'
        ? 'RX athletes compete in the afternoon sessions, Sat & Sun 6:30 AM – 6:00 PM.'
        : 'Intermediate athletes compete in the morning sessions, Sat & Sun 6:30 AM – 6:00 PM.';
    return { ...a, checkinTime, compSession };
  }, []);

  return <AthleteContext.Provider value={value}>{children}</AthleteContext.Provider>;
}

export function useAthlete(): AthleteContextValue {
  const ctx = useContext(AthleteContext);
  if (!ctx) throw new Error('useAthlete must be used within an AthleteProvider');
  return ctx;
}
