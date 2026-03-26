'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

interface NavProps {
  onShowIntro?: () => void;
}

export default function Navigation({ onShowIntro }: NavProps) {
  const t       = useTranslations('nav');
  const tFooter = useTranslations('footer');
  const locale  = useLocale();
  const router  = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const toggleLocale = () => {
    const next = locale === 'en' ? 'zh' : 'en';
    router.push(pathname.replace(`/${locale}`, `/${next}`));
  };

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  const links = [
    { href: '#who',     label: t('who')     },
    { href: '#journey', label: t('journey') },
    { href: '#work',    label: t('work')    },
    { href: '#connect', label: t('connect') },
  ];

  return (
    <>
      {/* ── absolute so it scrolls away with the page ── */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-5 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          {/* Logo — click to re-show intro */}
          <motion.button
            onClick={onShowIntro}
            className="font-serif font-bold text-base tracking-tight text-ink hover:text-terra transition-colors"
            whileTap={{ scale: 0.96 }}
            title="Back to cover"
          >
            <span style={{ fontStyle: 'italic' }}>Ruby</span>
            <span className="text-ink-3 font-sans font-normal text-sm ml-0.5">&apos;s space</span>
          </motion.button>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-0.5">
            {links.map((l) => (
              <motion.button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="px-4 py-2 text-sm text-ink-2 hover:text-ink rounded-xl hover:bg-black/5 transition-all"
                whileTap={{ scale: 0.96 }}
              >
                {l.label}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              onClick={toggleLocale}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-xl text-ink-2 hover:text-ink transition-all"
              style={{ background: 'rgba(28,24,20,0.05)' }}
              whileHover={{ background: 'rgba(28,24,20,0.09)' }}
              whileTap={{ scale: 0.95 }}
            >
              {tFooter('switchLang')}
            </motion.button>
            <button
              className="md:hidden p-2 rounded-xl text-ink-2 hover:text-ink hover:bg-black/5 transition-all"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0"
              style={{ background: 'rgba(252,248,242,0.95)', backdropFilter: 'blur(20px)' }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute top-20 left-4 right-4 p-5 flex flex-col gap-1"
              style={{ background: '#fff', borderRadius: 20, boxShadow: '0 8px 40px rgba(28,24,20,0.1)' }}
              initial={{ y: -14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
            >
              {links.map((l, i) => (
                <motion.button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  className="text-left px-4 py-3 rounded-xl text-ink-2 hover:text-ink hover:bg-black/4 transition-all font-medium"
                  initial={{ x: -8, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                >
                  {l.label}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
