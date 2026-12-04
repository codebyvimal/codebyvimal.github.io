'use client';

import { useState, type PointerEvent, type ReactNode } from 'react';

export default function CalendarScroll({ children }: { children: ReactNode }) {
  const [tip, setTip] = useState<{ label: string; x: number; y: number } | null>(null);

  function showDay(event: PointerEvent<HTMLDivElement>) {
    const cell = event.target;
    if (!(cell instanceof SVGRectElement) || !cell.dataset.label) {
      setTip(null);
      return;
    }
    const bounds = cell.getBoundingClientRect();
    const center = bounds.left + bounds.width / 2;
    setTip({
      label: cell.dataset.label,
      x: Math.max(104, Math.min(window.innerWidth - 104, center)),
      y: bounds.top,
    });
  }

  return <div className="calendar-scroll" tabIndex={0} role="region" aria-label="Scroll GitHub contribution calendar"
    onPointerOver={showDay} onPointerLeave={() => setTip(null)} onScroll={() => setTip(null)}>
    {children}
    {tip && <span className="calendar-day-tip" style={{left: tip.x, top: tip.y}}>{tip.label}</span>}
  </div>;
}
