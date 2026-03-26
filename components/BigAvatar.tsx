'use client';

import { motion } from 'framer-motion';

/**
 * Editorial flat-illustration avatar — bold, minimal, personality-driven.
 * Think Matisse cut-outs meets modern brand illustration.
 */
export default function BigAvatar() {
  return (
    <motion.div
      className="relative"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg
        width="300"
        height="340"
        viewBox="0 0 300 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Skin gradient — warm paper-like */}
          <linearGradient id="skin" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#F7D5B0" />
            <stop offset="100%" stopColor="#EFC49A" />
          </linearGradient>
          {/* Hair */}
          <linearGradient id="hair" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#2E2228" />
            <stop offset="100%" stopColor="#1A1218" />
          </linearGradient>
          {/* Outfit top */}
          <linearGradient id="outfit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C96A4E" />
            <stop offset="100%" stopColor="#B85A40" />
          </linearGradient>
        </defs>

        {/* ── Body / outfit ──────────────────────────── */}
        <ellipse cx="150" cy="330" rx="80" ry="28" fill="#B85A40" opacity="0.4"/>
        {/* Torso */}
        <path d="M 92 220 Q 90 295 80 330 L 220 330 Q 210 295 208 220 Z"
              fill="url(#outfit)" />
        {/* Neckline detail */}
        <path d="M 125 218 Q 150 230 175 218" stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5" fill="none" strokeLinecap="round" />

        {/* ── Collar / neck ──────────────────────────── */}
        <rect x="134" y="200" width="32" height="24" rx="8" fill="url(#skin)" />

        {/* ── Hair (back layer) ──────────────────────── */}
        <ellipse cx="150" cy="118" rx="70" ry="76" fill="url(#hair)" />
        {/* Long hair sides */}
        <path d="M 82 130 Q 68 170 72 230 Q 78 175 90 155 Z" fill="#2E2228" />
        <path d="M 218 130 Q 232 170 228 230 Q 222 175 210 155 Z" fill="#2E2228" />

        {/* ── Face ───────────────────────────────────── */}
        <ellipse cx="150" cy="132" rx="58" ry="64" fill="url(#skin)" />

        {/* ── Bangs ──────────────────────────────────── */}
        <path
          d="M 93 100 Q 100 68 150 62 Q 200 68 207 100
             Q 190 86 168 82 Q 150 78 132 82 Q 112 86 93 100 Z"
          fill="url(#hair)"
        />
        {/* Hair highlight (colored streak) */}
        <path
          d="M 195 70 Q 200 80 196 92 Q 192 82 188 74 Z"
          fill="#C96A4E"
          opacity="0.8"
        />

        {/* ── Ears ───────────────────────────────────── */}
        <ellipse cx="92"  cy="136" rx="8"  ry="11" fill="url(#skin)" />
        <ellipse cx="208" cy="136" rx="8"  ry="11" fill="url(#skin)" />

        {/* ── Round glasses ──────────────────────────── */}
        {/* Left lens */}
        <circle cx="128" cy="130" r="20" fill="rgba(201,106,78,0.08)"
                stroke="#C96A4E" strokeWidth="2.5" />
        {/* Right lens */}
        <circle cx="172" cy="130" r="20" fill="rgba(201,106,78,0.08)"
                stroke="#C96A4E" strokeWidth="2.5" />
        {/* Bridge */}
        <line x1="148" y1="130" x2="152" y2="130"
              stroke="#C96A4E" strokeWidth="2.5" strokeLinecap="round" />
        {/* Temple arms */}
        <line x1="92"  y1="126" x2="108" y2="128"
              stroke="#C96A4E" strokeWidth="2" strokeLinecap="round" />
        <line x1="208" y1="126" x2="192" y2="128"
              stroke="#C96A4E" strokeWidth="2" strokeLinecap="round" />

        {/* ── Eyes ───────────────────────────────────── */}
        <ellipse cx="128" cy="130" rx="10" ry="9"  fill="#2A1A1A" />
        <ellipse cx="172" cy="130" rx="10" ry="9"  fill="#2A1A1A" />
        {/* Iris highlight */}
        <circle cx="131" cy="127" r="3"   fill="#6B4CC0" opacity="0.7" />
        <circle cx="175" cy="127" r="3"   fill="#6B4CC0" opacity="0.7" />
        {/* Catchlight */}
        <circle cx="132.5" cy="125.5" r="2.2" fill="white" opacity="0.9" />
        <circle cx="176.5" cy="125.5" r="2.2" fill="white" opacity="0.9" />

        {/* ── Eyebrows ───────────────────────────────── */}
        <path d="M 113 112 Q 126 106 139 111"
              stroke="#2A1A1A" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M 161 111 Q 174 106 187 112"
              stroke="#2A1A1A" strokeWidth="2.8" strokeLinecap="round" fill="none" />

        {/* ── Blush ──────────────────────────────────── */}
        <ellipse cx="108" cy="148" rx="13" ry="8"
                 fill="#E8A898" opacity="0.35" />
        <ellipse cx="192" cy="148" rx="13" ry="8"
                 fill="#E8A898" opacity="0.35" />

        {/* ── Nose ───────────────────────────────────── */}
        <path d="M 145 150 Q 150 158 155 150"
              stroke="#CDA080" strokeWidth="1.5" strokeLinecap="round" fill="none" />

        {/* ── Mouth ──────────────────────────────────── */}
        <path d="M 133 172 Q 150 182 167 172"
              stroke="#B06050" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        {/* Lip hint */}
        <path d="M 133 172 Q 141 167 150 169 Q 159 167 167 172"
              stroke="#B06050" strokeWidth="1" strokeLinecap="round" fill="none"
              opacity="0.5" />

        {/* ── Earring ────────────────────────────────── */}
        <circle cx="92"  cy="152" r="5" fill="#C96A4E" opacity="0.8" />
        <circle cx="92"  cy="160" r="3" fill="#D4A843" opacity="0.7" />
        <circle cx="208" cy="152" r="5" fill="#C96A4E" opacity="0.8" />

        {/* ── Small decorative stars ─────────────────── */}
        <text x="52"  y="88"  fontSize="13" fill="#C4893A" opacity="0.7">✦</text>
        <text x="240" y="100" fontSize="10" fill="#6E9E7E" opacity="0.6">✦</text>
        <text x="36"  y="200" fontSize="8"  fill="#A07898" opacity="0.5">✦</text>
      </svg>
    </motion.div>
  );
}
