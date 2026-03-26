'use client';

import { motion } from 'framer-motion';

// Very subtle warm blobs on cream background — barely there
const BLOBS = [
  { color: '#C96A4E', size: 700, top: '-20%', left: '-15%', delay: 0,  dur: 30 },
  { color: '#6E9E7E', size: 500, top: '50%',  right: '-10%', delay: 8,  dur: 38 },
  { color: '#6D8FB8', size: 400, top: '20%',  left: '60%',  delay: 4,  dur: 28 },
  { color: '#A07898', size: 350, top: '75%',  left: '10%',  delay: 12, dur: 35 },
];

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      <div className="absolute inset-0 bg-cream" />
      {BLOBS.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: b.size, height: b.size,
            top:   b.top,
            left:  'left'  in b ? (b as { left: string }).left   : undefined,
            right: 'right' in b ? (b as { right: string }).right : undefined,
            background: `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
            filter:  'blur(90px)',
            opacity: 0.035,       // extremely subtle on light bg
          }}
          animate={{ x: [0,30,-20,0], y: [0,-40,20,0] }}
          transition={{ duration: b.dur, repeat: Infinity, ease: 'easeInOut', delay: b.delay }}
        />
      ))}
    </div>
  );
}
