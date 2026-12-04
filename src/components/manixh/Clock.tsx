'use client';

import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit',
});

export default function Clock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    const initial = setTimeout(update, 0);
    const interval = setInterval(update, 1000);
    return () => { clearTimeout(initial); clearInterval(interval); };
  }, []);
  return <span>{time} IST</span>;
}
