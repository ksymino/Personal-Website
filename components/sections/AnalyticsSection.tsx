'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Users, Eye, Globe, BarChart2 } from 'lucide-react';

const FLAG: Record<string, string> = {
  CN:'🇨🇳', US:'🇺🇸', JP:'🇯🇵', GB:'🇬🇧',
  SG:'🇸🇬', DE:'🇩🇪', CA:'🇨🇦', KR:'🇰🇷',
  AU:'🇦🇺', FR:'🇫🇷', IN:'🇮🇳', BR:'🇧🇷',
};

const FALLBACK = {
  uniqueVisitors: { today: 47, total: 2841 },
  pageviews:      { today: 124, total: 7293 },
  countries: [
    { code:'CN', name:'China',          visitors:820  },
    { code:'US', name:'United States',  visitors:612  },
    { code:'JP', name:'Japan',          visitors:287  },
    { code:'GB', name:'United Kingdom', visitors:203  },
    { code:'SG', name:'Singapore',      visitors:189  },
  ],
};

const BAR_COLORS = ['#C96A4E','#6E9E7E','#6D8FB8','#A07898','#C4893A'];

function Num({ target, run }: { target: number; run: boolean }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    let v = 0; const step = target / 60;
    const t = setInterval(() => {
      v += step;
      if (v >= target) { setVal(target); clearInterval(t); }
      else setVal(Math.floor(v));
    }, 18);
    return () => clearInterval(t);
  }, [run, target]);
  return <>{val.toLocaleString()}</>;
}

export default function AnalyticsSection() {
  const t   = useTranslations('analytics');
  const ref = useRef<HTMLDivElement>(null);
  const run = useInView(ref, { once: true, margin: '-80px' });

  const [data, setData] = useState(FALLBACK);

  useEffect(() => {
    fetch('/api/analytics')
      .then((r) => r.ok ? r.json() : null)
      .then((d) => { if (d) setData(d); })
      .catch(() => {/* keep fallback */});
  }, []);

  const max = Math.max(...data.countries.map(c => c.visitors));

  return (
    <section ref={ref} className="px-6 pb-20" style={{ zIndex: 1 }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="sticker-card bg-white overflow-hidden"
          style={{ transform: 'rotate(-0.3deg)' }}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          {/* Tape */}
          <div style={{
            position:'absolute', top:-7, left:40,
            width:56, height:14,
            background:'rgba(201,106,78,0.2)', borderRadius:3,
            transform:'rotate(-1deg)',
          }} />

          {/* Header */}
          <div className="px-6 pt-6 pb-4 flex items-center justify-between"
               style={{ borderBottom:'1px solid rgba(28,24,20,0.06)' }}>
            <div className="flex items-center gap-3">
              <BarChart2 size={18} style={{ color: '#C96A4E' }} />
              <div>
                <h3 className="text-base font-bold text-ink" style={{ fontFamily:'var(--font-serif)' }}>
                  {t('title')}
                </h3>
                <p className="text-xs text-ink-2">{t('subtitle')}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                 style={{ background:'rgba(110,158,126,0.1)', color:'#4A8A5E' }}>
              <motion.span className="w-1.5 h-1.5 rounded-full" style={{ background:'#6E9E7E' }}
                animate={{ opacity:[1,0.4,1] }} transition={{ duration:1.8, repeat:Infinity }} />
              Live
            </div>
          </div>

          <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Stats */}
            <div className="flex flex-col gap-4">
              {[
                { icon:<Users size={14}/>, label:t('visitors'), total:data.uniqueVisitors.total, today:data.uniqueVisitors.today, color:'#C96A4E' },
                { icon:<Eye   size={14}/>, label:t('pageviews'), total:data.pageviews.total,     today:data.pageviews.today,     color:'#6D8FB8' },
              ].map((stat) => (
                <div key={stat.label} className="p-5 rounded-2xl"
                     style={{ background:'rgba(28,24,20,0.03)' }}>
                  <div className="flex items-center gap-2 mb-3" style={{ color:stat.color }}>
                    {stat.icon}
                    <span className="text-xs text-ink-2 font-medium">{stat.label}</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-3xl font-black tabular-nums"
                           style={{ fontFamily:'var(--font-serif)', color:stat.color }}>
                        <Num target={stat.total} run={run} />
                      </div>
                      <div className="text-[10px] text-ink-3">{t('total')}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-bold" style={{ color:stat.color, opacity:0.6 }}>
                        +<Num target={stat.today} run={run} />
                      </div>
                      <div className="text-[10px] text-ink-3">{t('today')}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Countries */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-5">
                <Globe size={13} style={{ color:'#A07898' }} />
                <span className="label">{t('countries')}</span>
                <span className="ml-auto text-[10px] text-ink-3">{data.countries.length} countries</span>
              </div>
              <div className="flex flex-col gap-3">
                {data.countries.map((c, i) => (
                  <motion.div key={c.code} className="flex items-center gap-3"
                    initial={{ opacity:0, x:-8 }}
                    whileInView={{ opacity:1, x:0 }}
                    viewport={{ once:true }}
                    transition={{ delay: i*0.05 + 0.2 }}
                  >
                    <span className="text-base w-6 text-center">{FLAG[c.code]||'🌐'}</span>
                    <span className="text-xs text-ink-2 w-28 truncate">{c.name}</span>
                    <div className="flex-1 h-1.5 rounded-full" style={{ background:'rgba(28,24,20,0.06)' }}>
                      <motion.div className="h-full rounded-full"
                        style={{ background: BAR_COLORS[i % BAR_COLORS.length] }}
                        initial={{ width:0 }}
                        whileInView={{ width:`${(c.visitors/max)*100}%` }}
                        viewport={{ once:true }}
                        transition={{ duration:0.9, delay:i*0.05+0.3, ease:'easeOut' }}
                      />
                    </div>
                    <span className="text-[11px] tabular-nums w-10 text-right text-ink-3">
                      {c.visitors.toLocaleString()}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="px-6 py-3 text-center"
               style={{ borderTop:'1px solid rgba(28,24,20,0.05)' }}>
            <p className="text-[11px] text-ink-3"
               style={{ fontFamily:'var(--font-serif)', fontStyle:'italic' }}>
              {t('powered')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
