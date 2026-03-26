'use client';

import { motion } from 'framer-motion';

export default function Avatar() {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 280, height: 280 }}>
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'conic-gradient(from 0deg, #a78bfa, #f0abfc, #67e8f9, #a78bfa)',
          padding: '2px',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        <div className="w-full h-full rounded-full bg-[#08080f]" />
      </motion.div>

      {/* Second ring */}
      <motion.div
        className="absolute rounded-full border border-violet-500/20"
        style={{ inset: 12 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />

      {/* Avatar SVG */}
      <motion.div
        className="relative z-10"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="180" height="200" viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="faceGrad" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#fde8d8" />
              <stop offset="100%" stopColor="#f5cdb4" />
            </radialGradient>
            <radialGradient id="hairGrad" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#6b3fa0" />
              <stop offset="100%" stopColor="#2d1657" />
            </radialGradient>
            <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e0a3c" />
              <stop offset="100%" stopColor="#0d0620" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Body / Collar */}
          <ellipse cx="90" cy="195" rx="55" ry="30" fill="url(#bodyGrad)" />
          <rect x="55" y="155" width="70" height="45" rx="8" fill="url(#bodyGrad)" />

          {/* Circuit patterns on body */}
          <g opacity="0.4" stroke="#a78bfa" strokeWidth="0.8">
            <line x1="65" y1="168" x2="75" y2="168" />
            <line x1="75" y1="168" x2="75" y2="175" />
            <line x1="75" y1="175" x2="90" y2="175" />
            <circle cx="90" cy="175" r="2" fill="#a78bfa" />
            <line x1="105" y1="168" x2="115" y2="168" />
            <line x1="115" y1="168" x2="115" y2="172" />
            <circle cx="115" cy="172" r="1.5" fill="#67e8f9" />
          </g>

          {/* Neck */}
          <rect x="78" y="138" width="24" height="22" rx="6" fill="url(#faceGrad)" />

          {/* Hair - back */}
          <ellipse cx="90" cy="82" rx="52" ry="56" fill="url(#hairGrad)" />

          {/* Face */}
          <ellipse cx="90" cy="95" rx="46" ry="50" fill="url(#faceGrad)" />

          {/* Hair - front / side pieces */}
          <path d="M 44 75 Q 38 90 40 110 Q 44 80 52 75 Z" fill="url(#hairGrad)" />
          <path d="M 136 75 Q 142 90 140 110 Q 136 80 128 75 Z" fill="url(#hairGrad)" />

          {/* Hair highlight */}
          <path d="M 75 45 Q 90 38 105 45 Q 95 50 80 50 Z" fill="#9b6dce" opacity="0.6" />

          {/* Bangs */}
          <path d="M 52 68 Q 55 52 90 48 Q 125 52 128 68 Q 110 60 90 58 Q 70 60 52 68 Z" fill="url(#hairGrad)" />

          {/* AR Glasses frame */}
          <g filter="url(#glow)">
            <rect x="56" y="88" width="28" height="16" rx="8" fill="url(#glassGrad)" stroke="#a78bfa" strokeWidth="1.2" opacity="0.85" />
            <rect x="96" y="88" width="28" height="16" rx="8" fill="url(#glassGrad)" stroke="#67e8f9" strokeWidth="1.2" opacity="0.85" />
            <line x1="84" y1="96" x2="96" y2="96" stroke="#c4b5fd" strokeWidth="1.2" />
            <line x1="46" y1="94" x2="56" y2="94" stroke="#a78bfa" strokeWidth="1.2" />
            <line x1="124" y1="94" x2="134" y2="94" stroke="#67e8f9" strokeWidth="1.2" />
          </g>

          {/* Eyes behind glasses */}
          <ellipse cx="70" cy="96" rx="9" ry="7" fill="#1a0a2e" />
          <ellipse cx="110" cy="96" rx="9" ry="7" fill="#1a0a2e" />
          {/* Iris */}
          <ellipse cx="70" cy="96" rx="6" ry="5" fill="#7c3aed" />
          <ellipse cx="110" cy="96" rx="6" ry="5" fill="#7c3aed" />
          {/* Pupil */}
          <ellipse cx="70" cy="96" rx="3.5" ry="3.5" fill="#0f0520" />
          <ellipse cx="110" cy="96" rx="3.5" ry="3.5" fill="#0f0520" />
          {/* Eye shine */}
          <circle cx="73" cy="93" r="1.8" fill="white" opacity="0.9" />
          <circle cx="113" cy="93" r="1.8" fill="white" opacity="0.9" />

          {/* Eyebrows */}
          <path d="M 60 84 Q 70 80 80 83" stroke="#4c1d95" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M 100 83 Q 110 80 120 84" stroke="#4c1d95" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Nose */}
          <path d="M 87 105 Q 90 110 93 105" stroke="#d4a088" strokeWidth="1.2" strokeLinecap="round" fill="none" />

          {/* Mouth - smile */}
          <path d="M 78 120 Q 90 128 102 120" stroke="#c06060" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Blush */}
          <ellipse cx="62" cy="112" rx="10" ry="6" fill="#ffb3a7" opacity="0.35" />
          <ellipse cx="118" cy="112" rx="10" ry="6" fill="#ffb3a7" opacity="0.35" />

          {/* Ear */}
          <ellipse cx="44" cy="98" rx="7" ry="9" fill="#f5cdb4" />
          <ellipse cx="136" cy="98" rx="7" ry="9" fill="#f5cdb4" />

          {/* Small star earring */}
          <text x="38" y="102" fontSize="8" fill="#fcd34d" opacity="0.9">✦</text>
        </svg>
      </motion.div>

      {/* Orbiting elements */}
      {[
        { color: '#a78bfa', delay: 0, icon: '✦', size: 24 },
        { color: '#67e8f9', delay: -4, icon: '◆', size: 20 },
        { color: '#f0abfc', delay: -8, icon: '★', size: 22 },
      ].map((item, i) => (
        <motion.div
          key={i}
          className="absolute flex items-center justify-center rounded-full text-xs font-bold"
          style={{
            width: item.size,
            height: item.size,
            color: item.color,
            filter: `drop-shadow(0 0 6px ${item.color})`,
            originX: '50%',
            originY: '50%',
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 12 + i * 3,
            repeat: Infinity,
            ease: 'linear',
            delay: item.delay,
          }}
          initial={{
            x: (i % 2 === 0 ? 1 : -1) * (100 + i * 15),
            y: i === 1 ? -90 : 80,
          }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Pulse ring */}
      <motion.div
        className="absolute inset-4 rounded-full"
        style={{ border: '1px solid rgba(167,139,250,0.15)' }}
        animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
