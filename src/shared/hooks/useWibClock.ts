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

export function useWibClock(): string {
  // Stable placeholder so server HTML and the first client render match.
  const [clock, setClock] = useState<string>('--:--:-- WIB, GMT+7');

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
