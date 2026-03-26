'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { TrendingUp, ExternalLink } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tech: string[];
  metric?: string;
  metricLabel?: string;
  contribution: string;
  color: 'purple' | 'cyan' | 'pink' | 'rose';
  link?: string;
  badge?: string;
}

const CARD_STYLES = [
  { bg:'#FFF5F1', accent:'#C96A4E', rot:-1.5, radii:'28px 28px 28px 16px', colSpan:2 },
  { bg:'#F2F7F4', accent:'#5C8A6A', rot: 2.0, radii:'18px 32px 18px 28px', colSpan:1 },
  { bg:'#F2F4FF', accent:'#5670A0', rot:-2.2, radii:'32px 18px 28px 18px', colSpan:1 },
  { bg:'#FFFCF0', accent:'#A07030', rot: 1.2, radii:'20px 28px 32px 20px', colSpan:2 },
  { bg:'#FDF0F8', accent:'#8C5A7E', rot:-0.8, radii:'24px 32px 24px 32px', colSpan:3 },
];

const SKILLS = [
  'Java', 'Python', 'SQL', 'C++', 'Figma', 'Claude Code', 'Next.js',
  'Dify', 'n8n', 'Vercel', 'Notion', 'Cursor',
];

function BentoCard({ project, idx }: { project: Project; idx: number }) {
  const s = CARD_STYLES[idx % CARD_STYLES.length];

  return (
    <motion.div
      className="sticker-card p-7 flex flex-col h-full cursor-default"
      style={{
        background:   s.bg,
        borderRadius: s.radii,
        transform:    `rotate(${s.rot}deg)`,
        gridColumn:   `span ${s.colSpan}`,
      }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: idx * 0.09 }}
    >
      {/* Washi tape */}
      <div
        style={{
          position: 'absolute', top: -7, left: idx % 2 === 0 ? 24 : undefined,
          right: idx % 2 !== 0 ? 24 : undefined,
          width: 44, height: 14,
          background: `${s.accent}28`, borderRadius: 3,
          transform: 'rotate(-1.5deg)',
        }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-4 mt-1">
        <div>
          <h3
            className="text-lg font-bold text-ink mb-2 leading-snug"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {project.title}
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="tag text-[10px]"
              style={{ background: `${s.accent}14`, color: s.accent }}
            >
              {project.contribution}
            </span>
            {project.badge && (
              <span
                className="tag text-[10px]"
                style={{ background: 'rgba(110,158,126,0.12)', color: '#4A8A5E' }}
              >
                ✦ {project.badge}
              </span>
            )}
          </div>
        </div>
      </div>

      <p className="text-ink-2 text-sm leading-relaxed flex-1 mb-5">
        {project.description}
      </p>

      {/* Metric — only show when available */}
      {project.metric && (
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp size={13} style={{ color: s.accent }} />
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: s.accent, opacity: 0.7 }}>
              key result
            </span>
          </div>
          <span
            className="text-4xl font-black leading-none"
            style={{ fontFamily: 'var(--font-serif)', color: s.accent }}
          >
            {project.metric}
          </span>
          <span className="text-ink-2 text-xs ml-2">{project.metricLabel}</span>
        </div>
      )}

      {/* Tech + link */}
      <div className="flex flex-wrap items-center gap-1.5">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="text-[11px] px-2.5 py-0.5 rounded-lg text-ink-2"
            style={{ background: 'rgba(28,24,20,0.06)' }}
          >
            {tech}
          </span>
        ))}
        {project.link && (
          <motion.a
            href={project.link} target="_blank" rel="noopener noreferrer"
            className="ml-auto flex items-center gap-1 text-[11px] font-semibold px-3 py-1 rounded-lg"
            style={{ background: `${s.accent}14`, color: s.accent }}
            whileHover={{ scale: 1.05, background: `${s.accent}28` }}
            whileTap={{ scale: 0.97 }}
          >
            Try it <ExternalLink size={10} />
          </motion.a>
        )}
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const t        = useTranslations('skills');
  const projects: Project[] = t.raw('projects');

  return (
    <section id="work" className="section">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-16">
          <motion.p
            className="label mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          >
            Projects
          </motion.p>
          <motion.h2
            className="display text-5xl md:text-6xl text-ink mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            {t('title')}
          </motion.h2>
          <motion.p
            className="text-ink-2 text-xl max-w-lg"
            style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
          >
            {t('subtitle')}
          </motion.p>
        </div>

        {/* Bento grid */}
        <div
          className="grid gap-5 mb-16"
          style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}
        >
          {projects.map((p, i) => (
            <BentoCard key={p.title} project={p} idx={i} />
          ))}
        </div>

        {/* Skills cloud */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className="label mb-6">also comfortable with</p>
          <div className="flex flex-wrap justify-center gap-2">
            {SKILLS.map((skill, i) => (
              <motion.span
                key={skill}
                className="px-4 py-2 rounded-xl text-xs font-medium text-ink-2 cursor-default transition-all"
                style={{ background: 'rgba(28,24,20,0.05)' }}
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{
                  background: 'rgba(201,106,78,0.08)',
                  color: '#C96A4E',
                  scale: 1.06,
                }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
