'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// ── Meteor particle ──────────────────────────────────────────────────────────
interface Meteor {
  id: number;
  x: number;
  y: number;
  angle: number;
  length: number;
  speed: number;
  delay: number;
  opacity: number;
}

function useMeteors(count = 8) {
  const meteors: Meteor[] = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 120 - 10,          // % of viewport width
    y: Math.random() * 40 - 20,           // % offset from top
    angle: 30 + Math.random() * 20,       // degrees
    length: 80 + Math.random() * 100,     // px
    speed: 1.2 + Math.random() * 1.2,     // s duration
    delay: Math.random() * 5,             // s stagger
    opacity: 0.35 + Math.random() * 0.45,
  }));
  return meteors;
}

function MeteorShower() {
  const meteors = useMeteors(9);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {meteors.map((m) => {
        const rad = (m.angle * Math.PI) / 180;
        const dx = Math.cos(rad) * m.length * 0.7;
        const dy = Math.sin(rad) * m.length * 0.7;
        return (
          <motion.div
            key={m.id}
            className="absolute"
            style={{
              left: `${m.x}%`,
              top: `${m.y}%`,
              width: m.length,
              height: 2.5,
              background: `linear-gradient(90deg, rgba(201,106,78,${m.opacity + 0.2}), rgba(196,137,58,${m.opacity * 0.5}), transparent)`,
              transformOrigin: '0 50%',
              rotate: m.angle,
              borderRadius: 9999,
              boxShadow: `0 0 6px 1px rgba(201,106,78,${m.opacity * 0.4})`,
            }}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, m.opacity, 0],
              x: [0, dx],
              y: [0, dy],
            }}
            transition={{
              duration: m.speed * 1.6,
              delay: m.delay,
              repeat: Infinity,
              repeatDelay: 2 + Math.random() * 3,
              ease: 'easeIn',
            }}
          />
        );
      })}
    </div>
  );
}

export default function IntroSection({ onDismiss }: { onDismiss: () => void }) {
  useEffect(() => {
    const onWheel  = () => onDismiss();
    const onKey    = (e: KeyboardEvent) => {
      if (['ArrowDown', 'Space', 'Enter'].includes(e.code)) onDismiss();
    };
    window.addEventListener('wheel',   onWheel, { passive: true, once: true });
    window.addEventListener('keydown', onKey,   { once: true });
    return () => {
      window.removeEventListener('wheel',   onWheel);
      window.removeEventListener('keydown', onKey);
    };
  }, [onDismiss]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: '#FCF8F2', cursor: 'pointer' }}
      onClick={onDismiss}
      exit={{ opacity: 0, y: -28, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* Meteor shower */}
      <MeteorShower />

      {/* Subtle radial glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 700, height: 700,
          top: '50%', left: '50%',
          transform: 'translate(-50%, -52%)',
          background: 'radial-gradient(circle, rgba(201,106,78,0.07) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative text-center px-8 select-none">
        {/* Label */}
        <motion.p
          className="label mb-8 text-ink-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Personal Website · 2026
        </motion.p>

        {/* Headline */}
        <motion.h1
          className="display text-[clamp(3.8rem,11vw,9rem)] text-ink"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
        >
          It&apos;s Ruby.
        </motion.h1>

        {/* Italic tagline */}
        <motion.p
          className="text-[clamp(1rem,2.5vw,1.6rem)] text-ink-2 mt-3 mb-20"
          style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.65 }}
        >
          AI Passionator · Marketer · Investor
        </motion.p>

        {/* ── Artistic scroll indicator ───────────── */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.6 }}
        >
          {/* Thin animated line growing down */}
          <motion.div
            style={{ width: 1, background: 'rgba(201,106,78,0.4)' }}
            initial={{ height: 0 }}
            animate={{ height: 52 }}
            transition={{ delay: 1.3, duration: 0.7, ease: 'easeOut' }}
          />

          {/* Diamond dot */}
          <motion.div
            style={{
              width: 7, height: 7,
              background: '#C96A4E',
              rotate: 45,
              marginTop: 6,
              marginBottom: 6,
            }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* "open" label flanked by thin rules */}
          <div className="flex items-center gap-5 mt-1">
            <motion.div
              style={{ height: 1, background: 'rgba(201,106,78,0.25)' }}
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              transition={{ delay: 1.6, duration: 0.5 }}
            />
            <span
              className="text-[10px] font-semibold tracking-[0.28em] uppercase"
              style={{ color: '#C96A4E' }}
            >
              scroll to open
            </span>
            <motion.div
              style={{ height: 1, background: 'rgba(201,106,78,0.25)' }}
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              transition={{ delay: 1.6, duration: 0.5 }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
