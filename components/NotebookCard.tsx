'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

// ── Embedded avatar (Pixar-ish warm illustration style) ──────
function AvatarIllustration() {
  return (
    <svg width="130" height="145" viewBox="0 0 130 145" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="nb-face" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#fde8d4"/>
          <stop offset="100%" stopColor="#f0c8a0"/>
        </radialGradient>
        <radialGradient id="nb-hair" cx="50%" cy="25%" r="65%">
          <stop offset="0%" stopColor="#5c3d7a"/>
          <stop offset="100%" stopColor="#2a1540"/>
        </radialGradient>
        <radialGradient id="nb-iris-l" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#6b5df5"/>
          <stop offset="100%" stopColor="#3d2fa0"/>
        </radialGradient>
        <linearGradient id="nb-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2d1f4a"/>
          <stop offset="100%" stopColor="#1a1030"/>
        </linearGradient>
        <radialGradient id="nb-blush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f9a8d4" stopOpacity="0.55"/>
          <stop offset="100%" stopColor="#f9a8d4" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Body */}
      <ellipse cx="65" cy="145" rx="38" ry="22" fill="url(#nb-body)"/>
      <rect x="36" y="112" width="58" height="36" rx="7" fill="url(#nb-body)"/>
      {/* Collar detail */}
      <path d="M 52 112 L 65 125 L 78 112" stroke="#4a3068" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>

      {/* Neck */}
      <rect x="56" y="101" width="18" height="15" rx="5" fill="url(#nb-face)"/>

      {/* Hair back */}
      <ellipse cx="65" cy="58" rx="38" ry="42" fill="url(#nb-hair)"/>

      {/* Face */}
      <ellipse cx="65" cy="66" rx="33" ry="36" fill="url(#nb-face)"/>

      {/* Bangs */}
      <path d="M 33 52 Q 36 34 65 30 Q 94 34 97 52 Q 80 44 65 42 Q 50 44 33 52 Z" fill="url(#nb-hair)"/>

      {/* Side hair */}
      <path d="M 33 55 Q 27 65 29 82 Q 33 60 38 55 Z" fill="url(#nb-hair)"/>
      <path d="M 97 55 Q 103 65 101 82 Q 97 60 92 55 Z" fill="url(#nb-hair)"/>

      {/* Hair highlight */}
      <path d="M 52 32 Q 65 26 78 32 Q 70 36 58 36 Z" fill="#8b6dae" opacity="0.5"/>

      {/* Ears */}
      <ellipse cx="32" cy="68" rx="5.5" ry="7" fill="#f0c8a0"/>
      <ellipse cx="98" cy="68" rx="5.5" ry="7" fill="#f0c8a0"/>

      {/* Eye whites */}
      <ellipse cx="52" cy="67" rx="9.5" ry="8.5" fill="#fdfcfb"/>
      <ellipse cx="78" cy="67" rx="9.5" ry="8.5" fill="#fdfcfb"/>

      {/* Iris */}
      <ellipse cx="52" cy="67" rx="6.5" ry="6.5" fill="url(#nb-iris-l)"/>
      <ellipse cx="78" cy="67" rx="6.5" ry="6.5" fill="url(#nb-iris-l)"/>

      {/* Pupil */}
      <ellipse cx="52" cy="67" rx="3.8" ry="3.8" fill="#0f0824"/>
      <ellipse cx="78" cy="67" rx="3.8" ry="3.8" fill="#0f0824"/>

      {/* Catchlight */}
      <circle cx="54.5" cy="64.5" r="1.8" fill="white" opacity="0.95"/>
      <circle cx="80.5" cy="64.5" r="1.8" fill="white" opacity="0.95"/>
      <circle cx="51.2" cy="69"   r="0.9" fill="white" opacity="0.5"/>
      <circle cx="77.2" cy="69"   r="0.9" fill="white" opacity="0.5"/>

      {/* Eyebrows */}
      <path d="M 43 58 Q 52 53.5 61 57" stroke="#3a2355" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
      <path d="M 69 57 Q 78 53.5 87 58" stroke="#3a2355" strokeWidth="2.2" strokeLinecap="round" fill="none"/>

      {/* Blush */}
      <ellipse cx="38" cy="76" rx="9" ry="5.5" fill="url(#nb-blush)"/>
      <ellipse cx="92" cy="76" rx="9" ry="5.5" fill="url(#nb-blush)"/>

      {/* Nose */}
      <path d="M 62 78 Q 65 82.5 68 78" stroke="#d4a888" strokeWidth="1.2" strokeLinecap="round" fill="none"/>

      {/* Smile */}
      <path d="M 54 90 Q 65 99 76 90" stroke="#c07070" strokeWidth="2" strokeLinecap="round" fill="none"/>

      {/* Star earrings */}
      <text x="25.5" y="73" fontSize="8" fill="#fde68a" opacity="0.9">✦</text>
      <text x="98"   y="73" fontSize="8" fill="#fde68a" opacity="0.9">✦</text>
    </svg>
  );
}

// ── The 3D Notebook Card ─────────────────────────────────────
export default function NotebookCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, { stiffness: 120, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    rotateY.set(dx *  8);
    rotateX.set(dy * -6);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: '900px' }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
        className="relative select-none cursor-default"
        initial={{ opacity: 0, y: 30, rotateY: -12 }}
        animate={{ opacity: 1, y: 0,  rotateY: 0 }}
        transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Stacked pages behind */}
        <div
          className="absolute inset-0 rounded-r-3xl"
          style={{
            background: '#252232',
            transform: 'rotate(3.5deg) translateX(10px) translateY(6px)',
            zIndex: -2,
            borderRadius: '0 22px 22px 0',
          }}
        />
        <div
          className="absolute inset-0 rounded-r-3xl"
          style={{
            background: '#1e1c2a',
            transform: 'rotate(1.8deg) translateX(5px) translateY(3px)',
            zIndex: -1,
            borderRadius: '0 22px 22px 0',
          }}
        />

        {/* Main cover */}
        <div
          className="relative flex"
          style={{
            width: 290,
            minHeight: 380,
            boxShadow: '-8px 0 0 #0e0c17, 8px 16px 50px rgba(0,0,0,0.6), 0 4px 16px rgba(0,0,0,0.4)',
            borderRadius: '4px 18px 18px 4px',
          }}
        >
          {/* Spine */}
          <div
            className="flex-shrink-0 flex flex-col items-center justify-center gap-3 py-4"
            style={{
              width: 22,
              background: 'linear-gradient(180deg, #100e1c 0%, #1a1728 50%, #100e1c 100%)',
              borderRadius: '4px 0 0 4px',
            }}
          >
            {/* Spine label */}
            <div
              className="text-[8px] font-semibold tracking-[0.22em] uppercase"
              style={{
                writingMode: 'vertical-rl',
                transform: 'rotate(180deg)',
                color: '#4a4460',
                letterSpacing: '0.2em',
              }}
            >
              Vol.01 · 2024
            </div>
            {/* Spine decorative dots */}
            {[0,1,2].map(i => (
              <div key={i} className="w-1 h-1 rounded-full" style={{ background: '#3a3450' }} />
            ))}
          </div>

          {/* Cover */}
          <div
            className="flex-1 flex flex-col items-center px-6 pt-7 pb-6 relative overflow-hidden"
            style={{
              background: 'linear-gradient(160deg, #1f1d2e 0%, #191728 60%, #1a1527 100%)',
              borderRadius: '0 18px 18px 0',
            }}
          >
            {/* Subtle dot pattern on cover */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            />

            {/* Washi tape – top-right corner */}
            <div
              className="tape"
              style={{
                top: -2,
                right: 40,
                width: 52,
                background: 'rgba(147,197,253,0.35)',
                transform: 'rotate(-2deg)',
                zIndex: 2,
              }}
            />

            {/* Avatar frame */}
            <div className="relative z-10 mb-5">
              {/* Photo-mount frame */}
              <div
                className="p-2 rounded-2xl"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                }}
              >
                <div
                  className="rounded-xl overflow-hidden flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(145deg, #2a2040 0%, #1e1830 100%)',
                    width: 130,
                    height: 145,
                  }}
                >
                  <AvatarIllustration />
                </div>
              </div>
              {/* Corner tape on photo */}
              <div
                className="absolute -top-1.5 -left-2 w-8 h-3 rounded-sm"
                style={{ background: 'rgba(253,186,116,0.4)', transform: 'rotate(-15deg)', opacity: 0.7 }}
              />
              <div
                className="absolute -bottom-1.5 -right-2 w-8 h-3 rounded-sm"
                style={{ background: 'rgba(216,180,254,0.4)', transform: 'rotate(12deg)', opacity: 0.7 }}
              />
            </div>

            {/* Title */}
            <div className="relative z-10 text-center">
              <h2
                className="text-xl mb-0.5 leading-tight"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontWeight: 600,
                  color: '#e8b84b',
                  textShadow: '0 0 20px rgba(232,184,75,0.3)',
                }}
              >
                Ruby&apos;s Notebook
              </h2>
              {/* Thin gold divider */}
              <div
                className="mx-auto my-2"
                style={{
                  height: 1,
                  width: 100,
                  background: 'linear-gradient(90deg, transparent, #e8b84b60, transparent)',
                }}
              />
              <p className="text-xs tracking-widest uppercase" style={{ color: '#6a6480', letterSpacing: '0.18em' }}>
                designer · builder
              </p>
            </div>

            {/* Bottom stickers */}
            <div className="relative z-10 mt-auto pt-5 flex items-center gap-2 flex-wrap justify-center">
              <span className="sticker" style={{ background: 'rgba(147,197,253,0.12)', color: '#93c5fd', border: '1px solid rgba(147,197,253,0.2)' }}>
                ✦ 2024
              </span>
              <span className="sticker" style={{ background: 'rgba(216,180,254,0.12)', color: '#d8b4fe', border: '1px solid rgba(216,180,254,0.2)' }}>
                📷 Vol.01
              </span>
              <span className="sticker" style={{ background: 'rgba(253,186,116,0.12)', color: '#fdba74', border: '1px solid rgba(253,186,116,0.2)' }}>
                🎸
              </span>
            </div>

            {/* Bottom right corner crease shadow */}
            <div
              className="absolute bottom-0 right-0 w-12 h-12 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 100% 100%, rgba(0,0,0,0.25) 0%, transparent 70%)',
                borderRadius: '0 0 18px 0',
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
