import { useEffect, useState } from 'react';

export interface Countdown {
  d: string;
  h: string;
  m: string;
  s: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

function compute(targetIso: string): Countdown {
  let ms = new Date(targetIso).getTime() - Date.now();
  if (ms < 0) ms = 0;
  return {
    d: pad(Math.floor(ms / 864e5)),
    h: pad(Math.floor(ms / 36e5) % 24),
    m: pad(Math.floor(ms / 6e4) % 60),
    s: pad(Math.floor(ms / 1e3) % 60),
  };
}

// Ticks a live countdown to a fixed target timestamp, clamped at zero.
export function useCountdown(targetIso: string): Countdown {
  const [cd, setCd] = useState<Countdown>(() => compute(targetIso));

  useEffect(() => {
    const iv = setInterval(() => setCd(compute(targetIso)), 1000);
    return () => clearInterval(iv);
  }, [targetIso]);

  return cd;
}
