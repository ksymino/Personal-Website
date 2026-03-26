'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { Github, Linkedin, BarChart2, Users, Eye, Globe, X } from 'lucide-react';

// ── Analytics mini-panel ──────────────────────────────────────────────────────
const FLAG: Record<string, string> = {
  CN:'🇨🇳', US:'🇺🇸', JP:'🇯🇵', GB:'🇬🇧',
  SG:'🇸🇬', DE:'🇩🇪', CA:'🇨🇦', KR:'🇰🇷',
  AU:'🇦🇺', FR:'🇫🇷', IN:'🇮🇳', BR:'🇧🇷',
};

const FALLBACK = {
  uniqueVisitors: { today: 47,  total: 2841 },
  pageviews:      { today: 124, total: 7293 },
  countries: [
    { code:'CN', name:'China',          visitors: 820 },
    { code:'US', name:'United States',  visitors: 612 },
    { code:'JP', name:'Japan',          visitors: 287 },
    { code:'GB', name:'United Kingdom', visitors: 203 },
    { code:'SG', name:'Singapore',      visitors: 189 },
  ],
};

const BAR_COLORS = ['#C96A4E','#6E9E7E','#6D8FB8','#A07898','#C4893A'];

function AnalyticsPanel({ onClose }: { onClose: () => void }) {
  const t   = useTranslations('analytics');
  const [data, setData] = useState(FALLBACK);

  useEffect(() => {
    fetch('/api/analytics')
      .then((r) => r.ok ? r.json() : null)
      .then((d) => { if (d) setData(d); })
      .catch(() => {});
  }, []);

  const max = Math.max(...data.countries.map(c => c.visitors));

  return (
    <motion.div
      className="absolute bottom-full right-0 mb-3 w-[340px] bg-white rounded-2xl shadow-xl border"
      style={{ border: '1px solid rgba(28,24,20,0.08)', zIndex: 200 }}
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 280, damping: 26 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3"
           style={{ borderBottom: '1px solid rgba(28,24,20,0.06)' }}>
        <div className="flex items-center gap-2">
          <BarChart2 size={14} style={{ color: '#C96A4E' }} />
          <span className="text-sm font-bold text-ink" style={{ fontFamily: 'var(--font-serif)' }}>
            {t('title')}
          </span>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ml-1"
               style={{ background: 'rgba(110,158,126,0.1)', color: '#4A8A5E' }}>
            <motion.span className="w-1.5 h-1.5 rounded-full" style={{ background: '#6E9E7E' }}
              animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
            Live
          </div>
        </div>
        <button onClick={onClose} className="p-1 rounded-lg text-ink-3 hover:text-ink transition-colors">
          <X size={13} />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-4">
        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: <Users size={12}/>, label: t('visitors'), value: data.uniqueVisitors.total, today: data.uniqueVisitors.today, color: '#C96A4E' },
            { icon: <Eye   size={12}/>, label: t('pageviews'), value: data.pageviews.total,     today: data.pageviews.today,     color: '#6D8FB8' },
          ].map((s) => (
            <div key={s.label} className="p-3 rounded-xl" style={{ background: 'rgba(28,24,20,0.03)' }}>
              <div className="flex items-center gap-1.5 mb-1.5" style={{ color: s.color }}>
                {s.icon}
                <span className="text-[10px] text-ink-2">{s.label}</span>
              </div>
              <div className="text-2xl font-black tabular-nums"
                   style={{ fontFamily: 'var(--font-serif)', color: s.color }}>
                {s.value.toLocaleString()}
              </div>
              <div className="text-[10px] text-ink-3">+{s.today} {t('today')}</div>
            </div>
          ))}
        </div>

        {/* Countries */}
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <Globe size={11} style={{ color: '#A07898' }} />
            <span className="label text-[10px]">{t('countries')}</span>
          </div>
          <div className="flex flex-col gap-2">
            {data.countries.map((c, i) => (
              <div key={c.code} className="flex items-center gap-2">
                <span className="text-sm w-5 text-center">{FLAG[c.code] || '🌐'}</span>
                <span className="text-[11px] text-ink-2 w-24 truncate">{c.name}</span>
                <div className="flex-1 h-1 rounded-full" style={{ background: 'rgba(28,24,20,0.06)' }}>
                  <motion.div className="h-full rounded-full"
                    style={{ background: BAR_COLORS[i % BAR_COLORS.length], width: `${(c.visitors / max) * 100}%`, transformOrigin: 'left' }}
                    initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: i * 0.05, ease: 'easeOut' }}
                  />
                </div>
                <span className="text-[10px] tabular-nums text-ink-3 w-8 text-right">
                  {c.visitors.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 text-center" style={{ borderTop: '1px solid rgba(28,24,20,0.05)' }}>
        <p className="text-[10px] text-ink-3" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
          {t('powered')}
        </p>
      </div>
    </motion.div>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
export default function FooterSection() {
  const t        = useTranslations('footer');
  const tConnect = useTranslations('connect');
  const locale   = useLocale();
  const router   = useRouter();
  const pathname = usePathname();
  const [showAnalytics, setShowAnalytics] = useState(false);

  const links: { github: string; linkedin: string } = tConnect.raw('links');

  const toggleLocale = () => {
    const next = locale === 'en' ? 'zh' : 'en';
    router.push(pathname.replace(`/${locale}`, `/${next}`));
  };

  return (
    <footer className="relative px-6 pb-10 pt-4" style={{ zIndex: 1 }}>
      <div className="max-w-5xl mx-auto">
        <div className="h-px mb-8"
             style={{ background: 'linear-gradient(90deg,transparent,rgba(28,24,20,0.1),transparent)' }} />

        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <motion.div className="flex flex-col items-center md:items-start gap-1"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <p className="text-ink-2 text-sm">
              {t('made')} · © {new Date().getFullYear()} {t('rights')}
            </p>
            <p className="text-[11px] text-ink-3"
               style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
              Next.js · Tailwind · Framer Motion
            </p>
          </motion.div>

          <div className="flex items-center gap-3">
            {[
              { href: links.github,   icon: <Github size={16} />,   label: 'GitHub'   },
              { href: links.linkedin, icon: <Linkedin size={16} />, label: 'LinkedIn' },
            ].map((s) => (
              <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-ink-3 hover:text-ink transition-colors"
                style={{ background: 'rgba(28,24,20,0.05)' }}
                whileHover={{ scale: 1.1, y: -1, background: 'rgba(201,106,78,0.08)', color: '#C96A4E' }}
                whileTap={{ scale: 0.9 }}
                title={s.label}
              >
                {s.icon}
              </motion.a>
            ))}

            <div className="w-px h-5" style={{ background: 'rgba(28,24,20,0.1)' }} />

            {/* Analytics tag */}
            <div className="relative">
              <motion.button
                onClick={() => setShowAnalytics((v) => !v)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl text-ink-3 transition-all"
                style={{ background: showAnalytics ? 'rgba(201,106,78,0.08)' : 'rgba(28,24,20,0.05)' }}
                whileHover={{ background: 'rgba(201,106,78,0.08)', color: '#C96A4E', scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <BarChart2 size={13} />
                <span style={{ color: showAnalytics ? '#C96A4E' : undefined }}>Visitor Vibes</span>
              </motion.button>

              <AnimatePresence>
                {showAnalytics && <AnalyticsPanel onClose={() => setShowAnalytics(false)} />}
              </AnimatePresence>
            </div>

            <div className="w-px h-5" style={{ background: 'rgba(28,24,20,0.1)' }} />

            <motion.button
              onClick={toggleLocale}
              className="px-4 py-2 text-xs font-semibold rounded-xl text-ink-2 transition-all"
              style={{ background: 'rgba(28,24,20,0.05)' }}
              whileHover={{ background: 'rgba(201,106,78,0.08)', color: '#C96A4E', scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('switchLang')}
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
