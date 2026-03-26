'use client';

import { useEffect } from 'react';

// Warm candy tones that pop on cream background
const CHARS  = ['✦', '✧', '⋆', '·', '∗', '✺', '★', '✼'];
const COLORS = ['#C96A4E', '#6E9E7E', '#6D8FB8', '#A07898', '#C4893A', '#7A9EC4'];

export default function ClickSparks() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.tagName === 'INPUT') return;

      const count = 8;
      for (let i = 0; i < count; i++) {
        const star   = document.createElement('span');
        star.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];

        const angle  = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.6;
        const dist   = 28 + Math.random() * 50;
        const dx     = Math.cos(angle) * dist;
        const dy     = Math.sin(angle) * dist;
        const size   = 9 + Math.random() * 8;
        const color  = COLORS[Math.floor(Math.random() * COLORS.length)];
        const dur    = 480 + Math.random() * 240;

        Object.assign(star.style, {
          position:      'fixed',
          left:          `${e.clientX}px`,
          top:           `${e.clientY}px`,
          fontSize:      `${size}px`,
          color,
          fontWeight:    '700',
          pointerEvents: 'none',
          zIndex:        '99999',
          userSelect:    'none',
          transform:     'translate(-50%, -50%) scale(1)',
          transition:    `transform ${dur}ms cubic-bezier(0.2,0.8,0.4,1), opacity ${dur}ms ease`,
          opacity:       '1',
          lineHeight:    '1',
        });

        document.body.appendChild(star);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            star.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2)`;
            star.style.opacity   = '0';
          });
        });

        setTimeout(() => star.remove(), dur + 50);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
