import { useEffect, useMemo, useState } from 'react';

export interface SastClockState {
  time: string;
  date: string;
  euOverlap: boolean;
  usOverlap: boolean;
}

export function useLiveSastClock(): SastClockState {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return useMemo(() => {
    try {
      const time = new Intl.DateTimeFormat('en-ZA', {
        timeZone: 'Africa/Johannesburg',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
      const date = new Intl.DateTimeFormat('en-ZA', {
        timeZone: 'Africa/Johannesburg',
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(now);
      const hour = Number(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Johannesburg',
          hour: 'numeric',
          hour12: false,
        }).format(now)
      );
      const euOverlap = hour >= 9 && hour <= 18;
      const usOverlap = hour >= 14 && hour <= 22;
      return { time, date, euOverlap, usOverlap };
    } catch {
      return {
        time: now.toTimeString().slice(0, 8),
        date: now.toDateString(),
        euOverlap: true,
        usOverlap: false,
      };
    }
  }, [now]);
}
