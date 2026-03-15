'use client';
import { useEffect, useRef } from 'react';
import { COLORS } from '@/lib/data';

export function Toast({ message }: { message: string | null }) {
  return (
    <div className={`toast ${message ? 'show' : 'hide'}`}>
      {message}
    </div>
  );
}

export function Confetti({ trigger }: { trigger: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trigger || !containerRef.current) return;
    const container = containerRef.current;
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const p = document.createElement('div');
        const col = COLORS[Math.floor(Math.random() * COLORS.length)];
        const size = 5 + Math.random() * 9;
        p.style.cssText = `
          position:absolute;width:${size}px;height:${size}px;
          border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
          background:${col};left:${Math.random() * 100}%;top:-8px;
          animation:fall ${0.9 + Math.random() * 1.1}s ease forwards;
        `;
        container.appendChild(p);
        setTimeout(() => p.remove(), 2200);
      }, i * 35);
    }
  }, [trigger]);

  return <div className="confetti-wrap" ref={containerRef} />;
}
