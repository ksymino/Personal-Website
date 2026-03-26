'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const up = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y:  0, transition: { duration: 0.65, ease: [0.23, 1, 0.32, 1] } },
};

export default function HeroSection() {
  const t = useTranslations('hero');

  return (
    <section
      id="who"
      className="relative min-h-screen flex items-center px-6 pt-28 pb-20"
      style={{ zIndex: 1 }}
    >
      <div className="max-w-5xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-center">

          {/* ── Avatar ────────────────────────────── */}
          <motion.div
            className="flex justify-center lg:justify-start order-1"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src="/images/avatar.png"
                alt="Ruby"
                style={{
                  width: 320,
                  height: 360,
                  objectFit: 'cover',
                  display: 'block',
                }}
                onError={(e) => {
                  const el = e.currentTarget;
                  el.outerHTML = `<div style="width:240px;height:260px;background:linear-gradient(145deg,#f9e8d8,#f0d4bc);display:flex;align-items:center;justify-content:center;"><span style="font-size:72px">👩‍💻</span></div>`;
                }}
              />
            </motion.div>
          </motion.div>

          {/* ── Text ──────────────────────────────── */}
          <motion.div
            className="order-2"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            {/* Greeting */}
            <motion.p
              variants={up}
              className="text-ink-2 text-xl mb-1"
              style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}
            >
              {t('greeting')}
            </motion.p>

            {/* Name */}
            <motion.h1 variants={up} className="display text-7xl md:text-8xl text-ink mb-5">
              {t('name')}
              <span style={{ color: '#C96A4E' }}>.</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={up}
              className="text-2xl md:text-3xl text-ink-2 mb-6"
              style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', lineHeight: 1.35 }}
            >
              {t('tagline')}
            </motion.p>

            {/* Description */}
            <motion.p
              variants={up}
              className="text-ink-2 text-base leading-[1.85] mb-10 max-w-md"
            >
              {t('description')}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={up} className="flex flex-wrap gap-3">
              <motion.button
                onClick={() => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3.5 rounded-2xl text-sm font-semibold text-white"
                style={{ background: '#C96A4E' }}
                whileHover={{ scale: 1.04, boxShadow: '0 8px 28px rgba(201,106,78,0.35)' }}
                whileTap={{ scale: 0.97 }}
              >
                {t('cta')} →
              </motion.button>
              <motion.button
                onClick={() => document.querySelector('#connect')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3.5 rounded-2xl text-sm font-semibold text-ink"
                style={{ background: 'rgba(28,24,20,0.06)' }}
                whileHover={{ scale: 1.04, background: 'rgba(28,24,20,0.1)' }}
                whileTap={{ scale: 0.97 }}
              >
                say hello 👋
              </motion.button>
            </motion.div>

            {/* Footnote */}
            <motion.p
              variants={up}
              className="mt-8 text-[11px] text-ink-3"
              style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}
            >
              ← built with Next.js · Tailwind · Framer Motion · ☕
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
