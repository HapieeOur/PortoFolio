import { useEffect, useState } from 'react';

const WIB_TIME_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta',
  hour12: false,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

function formatWibClock(date: Date): string {
  return `${WIB_TIME_FORMATTER.format(date)} WIB, GMT+7`;
}

export function useWibClock(): string | null {
  // Null until mounted: callers reserve width instead of showing a fake time,
  // so server HTML and hydration match and nothing jumps.
  const [clock, setClock] = useState<string | null>(null);

  useEffect(() => {
    const updateClock = () => {
      setClock(formatWibClock(new Date()));
    };

    updateClock();
    const intervalId = window.setInterval(updateClock, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return clock;
}
