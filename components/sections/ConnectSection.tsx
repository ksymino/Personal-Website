'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Mail, Github, Linkedin, Copy, Check } from 'lucide-react';

export default function ConnectSection() {
  const t       = useTranslations('connect');
  const [copied, setCopied] = useState(false);

  const email = t('email');
  const links: { github: string; linkedin: string } = t.raw('links');

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    { icon: <Github   size={18} />, label: 'GitHub',   href: links.github   },
    { icon: <Linkedin size={18} />, label: 'LinkedIn', href: links.linkedin },
  ];

  return (
    <section id="connect" className="section">
      <div className="max-w-2xl mx-auto text-center">

        <motion.p
          className="label mb-4"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        >
          Let&apos;s Connect
        </motion.p>

        <motion.h2
          className="display text-5xl md:text-6xl text-ink mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
        >
          {t('title')}
        </motion.h2>

        <motion.p
          className="text-ink-2 text-xl mb-10 max-w-md mx-auto leading-relaxed"
          style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
        >
          {t('subtitle')}
        </motion.p>

        {/* Availability — pulse dot only, no pill box */}
        <motion.div
          className="inline-flex items-center gap-2 text-sm font-medium mb-10"
          style={{ color: '#4A8A5E' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <span className="relative flex items-center justify-center w-3 h-3">
            <motion.span
              className="absolute w-3 h-3 rounded-full"
              style={{ background: 'rgba(110,158,126,0.35)' }}
              animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            />
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#6E9E7E' }} />
          </span>
          {t('availability')}
        </motion.div>

        {/* Email card — no border, warm shadow */}
        <motion.div
          className="sticker-card bg-white p-8 mb-7 text-center"
          style={{ transform: 'rotate(-0.5deg)' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.24 }}
        >
          {/* Tape */}
          <div
            style={{
              position: 'absolute', top: -7,
              left: '50%', transform: 'translateX(-50%) rotate(-1.5deg)',
              width: 52, height: 14,
              background: 'rgba(201,106,78,0.2)', borderRadius: 3,
            }}
          />

          <Mail size={20} className="mx-auto mb-3 mt-2 text-ink-3" />
          <p className="label mb-3">{t('emailLabel')}</p>

          {/* Flexbox with explicit items-center so email and button stay on same baseline */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <a
              href={`mailto:${email}`}
              className="text-xl md:text-2xl font-bold text-ink hover:text-terra transition-colors leading-none"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {email}
            </a>
            <motion.button
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex-shrink-0 leading-none"
              style={{
                background: copied ? 'rgba(110,158,126,0.1)' : 'rgba(28,24,20,0.06)',
                color:      copied ? '#4A8A5E'                : '#6B6560',
              }}
              whileHover={{ background: 'rgba(201,106,78,0.08)', color: '#C96A4E', scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {copied ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
            </motion.button>
          </div>
        </motion.div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-medium text-ink-2 transition-all"
              style={{ background: 'rgba(28,24,20,0.05)' }}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.07 }}
              whileHover={{
                scale: 1.06,
                y: -3,
                background: 'rgba(201,106,78,0.08)',
                color: '#C96A4E',
                boxShadow: '0 6px 20px rgba(201,106,78,0.12)',
              }}
              whileTap={{ scale: 0.96 }}
            >
              {s.icon}
              {s.label}
            </motion.a>
          ))}
        </div>

        <motion.p
          className="mt-12 text-xs text-ink-3"
          style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          ✦ I reply to every message ✦
        </motion.p>
      </div>
    </section>
  );
}
