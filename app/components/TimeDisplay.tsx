'use client';

import { useState, useEffect } from 'react';

interface TimeDisplayProps {
  timestamp: string;
  locale: string;
}

export default function TimeDisplay({ timestamp, locale }: TimeDisplayProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const date = new Date(timestamp);
    const formatted = date.toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
    });
    setTime(formatted);
  }, [timestamp, locale]);

  return <span className="text-xs text-muted-foreground">{time}</span>;
}