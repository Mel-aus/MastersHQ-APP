import React, { createContext, useContext, useState } from 'react';

export type TabKey = 'home' | 'season' | 'workouts' | 'standards' | 'profile';

interface NavigationContextValue {
  tab: TabKey;
  setTab: (tab: TabKey) => void;
}

const NavigationContext = createContext<NavigationContextValue | undefined>(undefined);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [tab, setTab] = useState<TabKey>('home');
  return <NavigationContext.Provider value={{ tab, setTab }}>{children}</NavigationContext.Provider>;
}

export function useNavigation(): NavigationContextValue {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNavigation must be used within a NavigationProvider');
  return ctx;
}
