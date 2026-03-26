'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { X } from 'lucide-react';

const STAMP_COLORS = ['#C96A4E', '#6E9E7E', '#6D8FB8', '#A07898'];
const YEAR_ROTS    = [-4.5, 3.5, -2.8, 5.0, -3.2, 4.5, -2.0, 5.5];
const CARD_ROTS    = [-1.4, 1.2, -1.8, 1.6, -1.0, 1.4, -1.6, 1.8];

// ── Keyword cloud ──────────────────────────────────────────────────────────────
const KW_SIZES   = [19, 21, 18, 20, 19, 18];
const KW_ROTS    = [-3,  2, -2,  3, -2,  2];
const KW_WEIGHTS = [700, 700, 700, 700, 700, 700];
const KW_MT      = [  0, 10,  4, 14,  2,  8];

// ── Photo data ─────────────────────────────────────────────────────────────────
// large: true → scale 1.2×  |  false → scale 0.9×
const PHOTOS = [
  { src: '/images/lens-2.jpg',  alt: 'Moment 1', rot: -2.5, large: false },
  { src: '/images/lens-3.JPG',  alt: 'Moment 2', rot:  2.0, large: false },
  { src: '/images/lens-4.JPG',  alt: 'Moment 3', rot: -1.5, large: false },
  { src: '/images/lens-5.JPG',  alt: 'Moment 4', rot:  3.0, large: false },
  { src: '/images/lens-6.JPG',  alt: 'Moment 5', rot: -2.0, large: true  },
  { src: '/images/lens-9.JPG',  alt: 'Moment 6', rot: -3.0, large: true  },
  { src: '/images/lens-7.JPG',  alt: 'Moment 7', rot:  1.5, large: false },
  { src: '/images/lens-10.jpg', alt: 'Moment 8', rot:  2.5, large: true  },
  { src: '/images/lens-11.JPG', alt: 'Moment 9', rot: -1.0, large: true  },
];

// Polaroid: white mount with heavier bottom tab, thin border, layered paper shadow
const POLAROID: React.CSSProperties = {
  background: '#FFFFFF',
  padding: '8px 8px 32px 8px',
  border: '1px solid rgba(0,0,0,0.08)',
  boxShadow: '0 1px 2px rgba(0,0,0,0.06), 0 4px 10px rgba(0,0,0,0.07), 0 12px 28px rgba(0,0,0,0.07)',
};

// ── Masonry photo gallery with lightbox ───────────────────────────────────────
function PhotoGallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const handleClick = (i: number) => {
    if (selected === i) setLightbox(i);
    else setSelected(i);
  };

  return (
    <>
      {/* CSS masonry — columns layout, break-inside-avoid prevents splitting */}
      <div className="columns-2 md:columns-3 gap-5" style={{ overflow: 'hidden' }}>
        {PHOTOS.map((photo, i) => {
          const isSelected = selected === i;
          return (
            <div
              key={photo.src}
              className="break-inside-avoid mb-5"
              // large: full column width | small: 83% centered → ratio ≈ 1.2×
              style={photo.large
                ? {}
                : { width: '83%', margin: '0 auto 20px' }
              }
            >
              <motion.div
                className="relative cursor-pointer"
                style={{ zIndex: isSelected ? 20 : 1 }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onClick={() => handleClick(i)}
              >
                <motion.div
                  animate={{
                    rotate: isSelected ? 0 : photo.rot,
                    scale:  isSelected ? 1.05 : 1,
                    y:      isSelected ? -10 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                  whileHover={!isSelected ? {
                    y: -5, scale: 1.02,
                    transition: { type: 'spring', stiffness: 280, damping: 24 },
                  } : {}}
                  style={POLAROID}
                >
                  <img
                    src={photo.src} alt={photo.alt} draggable={false}
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                  {isSelected && (
                    <motion.div
                      className="absolute bottom-2 left-0 right-0 text-center"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <span
                        className="text-[9px] font-semibold tracking-widest uppercase px-2 py-1 rounded-full"
                        style={{ background: 'rgba(201,106,78,0.85)', color: '#fff' }}
                      >
                        tap to enlarge
                      </span>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[300] flex items-center justify-center"
            style={{ background: 'rgba(28,24,20,0.85)', backdropFilter: 'blur(8px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setLightbox(null); setSelected(null); }}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={PHOTOS[lightbox].src}
                alt={PHOTOS[lightbox].alt}
                style={{ maxWidth: '90vw', maxHeight: '88vh', objectFit: 'contain', display: 'block' }}
                draggable={false}
              />
            </motion.div>
            <button
              className="absolute top-5 right-5 p-2 rounded-full text-white/70 hover:text-white transition-colors"
              style={{ background: 'rgba(255,255,255,0.1)' }}
              onClick={() => { setLightbox(null); setSelected(null); }}
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ── Vine path ──────────────────────────────────────────────────────────────────
function VinePath({ animated }: { animated: boolean }) {
  return (
    <svg
      className="absolute pointer-events-none"
      style={{ left: '50%', top: 0, transform: 'translateX(-50%)', width: 200, height: '100%' }}
      viewBox="0 0 200 1080"
      preserveAspectRatio="none"
      fill="none"
    >
      <motion.path
        d="M 100 0 C 100 70, 38 100, 38 250 C 38 400, 168 430, 168 570 C 168 710, 38 740, 38 860 C 38 960, 168 990, 168 1080"
        stroke="#C96A4E"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.16"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: animated ? 1 : 0 }}
        transition={{ duration: 3.5, ease: 'easeInOut' }}
      />
      {[200, 430, 640, 860, 1040].map((y, i) => (
        <motion.ellipse
          key={i}
          cx={i % 2 === 0 ? 72 : 132}
          cy={y}
          rx="5" ry="8"
          fill={STAMP_COLORS[i % STAMP_COLORS.length]}
          opacity="0.2"
          transform={`rotate(${i % 2 === 0 ? -25 : 25} ${i % 2 === 0 ? 72 : 132} ${y})`}
          initial={{ scale: 0 }}
          animate={{ scale: animated ? 1 : 0 }}
          transition={{ delay: 0.5 + i * 0.3, type: 'spring', stiffness: 160 }}
        />
      ))}
    </svg>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function BackgroundSection() {
  const t        = useTranslations('background');
  const vineRef  = useRef<HTMLDivElement>(null);
  const vineView = useInView(vineRef, { once: true, margin: '-80px' });

  const timeline: Array<{
    year: string; title: string; desc: string; tag: string; sticky?: string
  }> = t.raw('timeline');
  const funFacts: { title: string; keywords: string[] } = t.raw('funFacts');
  const gallery:  { title: string; subtitle: string } = t.raw('gallery');

  return (
    <section id="journey" className="section">
      <div className="max-w-5xl mx-auto">

        {/* ── Heading ─────────────────────────────── */}
        <div className="mb-20">
          <motion.p className="label mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Background
          </motion.p>
          <motion.h2 className="display text-5xl md:text-6xl text-ink mb-4"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.08 }}>
            {t('title')}
          </motion.h2>
        </div>

        {/* ── Curvy vine timeline ──────────────────── */}
        <div ref={vineRef} className="relative mb-28" style={{ minHeight: 1080 }}>
          <VinePath animated={vineView} />

          <div className="flex flex-col gap-14">
            {timeline.map((entry, i) => {
              const color  = STAMP_COLORS[i % STAMP_COLORS.length];
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={entry.year}
                  className={`flex items-start gap-8 ${isLeft ? '' : 'flex-row-reverse'}`}
                  initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.07 }}
                >
                  {/* Card */}
                  <div
                    className="sticker-card flex-1 p-6 bg-white"
                    style={{ transform: `rotate(${CARD_ROTS[i]}deg)`, maxWidth: '44%', overflow: 'visible' }}
                  >
                    {/* Washi tape */}
                    <div style={{
                      position: 'absolute', top: -7,
                      left: isLeft ? 22 : undefined, right: !isLeft ? 22 : undefined,
                      width: 46, height: 13,
                      background: `${color}28`, borderRadius: 3,
                      transform: 'rotate(-1.5deg)',
                    }} />

                    <div className="flex items-baseline gap-3 mb-2 pt-1 flex-wrap">
                      <span
                        style={{
                          fontFamily: 'var(--font-handwrite)',
                          fontSize: '2.4rem',
                          fontWeight: 700,
                          color,
                          display: 'inline-block',
                          transform: `rotate(${YEAR_ROTS[i]}deg)`,
                          lineHeight: 1,
                        }}
                      >
                        {entry.year}
                      </span>
                      <span className="tag text-[10px]" style={{ background: `${color}12`, color }}>
                        {entry.tag}
                      </span>
                    </div>
                    <h3 className="font-semibold text-ink mb-2 text-base leading-snug">
                      {entry.title}
                    </h3>
                    <p className="text-ink-2 text-sm leading-relaxed">{entry.desc}</p>

                    {/* Sticky note internship tag */}
                    {entry.sticky && (
                      <div
                        style={{
                          position: 'absolute',
                          bottom: -22,
                          right: isLeft ? 16 : undefined,
                          left: !isLeft ? 16 : undefined,
                          background: '#FFFDE7',
                          boxShadow: '0 3px 10px rgba(28,24,20,0.14)',
                          padding: '5px 12px',
                          borderRadius: 4,
                          transform: `rotate(${isLeft ? 4 : -3}deg)`,
                          whiteSpace: 'nowrap',
                          zIndex: 20,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-handwrite)',
                            fontSize: 13,
                            fontWeight: 600,
                            color: '#8A6A2E',
                          }}
                        >
                          {entry.sticky}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Postmark stamp */}
                  <div className="flex-shrink-0 flex items-center justify-center">
                    <motion.div
                      className="stamp"
                      style={{
                        width: 58, height: 58, color,
                        transform: `rotate(${i % 2 === 0 ? -8 : 11}deg)`,
                      }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 + 0.3, type: 'spring', stiffness: 160 }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-handwrite)',
                          fontSize: 13, fontWeight: 700,
                          transform: `rotate(${i % 2 === 0 ? -8 : 11}deg)`,
                          display: 'inline-block',
                        }}
                      >
                        {entry.year}
                      </span>
                    </motion.div>
                  </div>

                  <div className="flex-1 hidden md:block" style={{ maxWidth: '44%' }} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Keyword cloud ─────────────────────────── */}
        <div className="mb-24">
          <motion.p className="label mb-3"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Fun Facts
          </motion.p>
          <motion.h3 className="display text-3xl text-ink mb-10"
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            {funFacts.title}
          </motion.h3>

          <div className="flex justify-between items-start py-4 w-full">
            {funFacts.keywords.map((word, i) => (
              <motion.span
                key={word}
                className="inline-block cursor-default"
                style={{
                  fontSize: KW_SIZES[i % KW_SIZES.length],
                  fontWeight: KW_WEIGHTS[i % KW_WEIGHTS.length],
                  color: '#1C1814',
                  fontFamily: 'var(--font-handwrite)',
                  transform: `rotate(${KW_ROTS[i % KW_ROTS.length]}deg)`,
                  marginTop: KW_MT[i % KW_MT.length],
                  opacity: 0.75,
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.75, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, type: 'spring', stiffness: 140 }}
                whileHover={{ opacity: 1, scale: 1.12, rotate: 0 }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>

        {/* ── Photo gallery ─────────────────────────── */}
        <div>
          <motion.p className="label mb-3"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Photography
          </motion.p>
          <motion.h3 className="display text-3xl text-ink mb-2"
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            {gallery.title}
          </motion.h3>
          <motion.p
            className="text-ink-2 text-base mb-10"
            style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.1 }}>
            {gallery.subtitle}
            <span className="ml-3 text-xs text-ink-3">(click once to select · again to enlarge ✦)</span>
          </motion.p>

          <PhotoGallery />
        </div>
      </div>
    </section>
  );
}
