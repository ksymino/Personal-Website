import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream:   '#FCF8F2',
        'cream-2': '#F5EFE5',
        'cream-3': '#EDE5D8',
        ink:     '#1C1814',
        'ink-2': '#6B6560',
        'ink-3': '#B0A89E',
        'ink-4': '#D8D0C8',
        // Candy/editorial accents
        terra:   '#C96A4E',  // terracotta
        sage:    '#6E9E7E',  // sage green
        denim:   '#6D8FB8',  // dusty blue
        mauve:   '#A07898',  // dusty mauve
        amber:   '#C4893A',  // warm amber
        blush:   '#E8A898',  // soft blush
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans:  ['var(--font-sans)',  'system-ui', 'sans-serif'],
        mono:  ['var(--font-mono)',  'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      boxShadow: {
        'sticker': '0 3px 12px rgba(28,24,20,0.07), 0 8px 30px rgba(28,24,20,0.05)',
        'sticker-hover': '0 8px 32px rgba(28,24,20,0.13), 0 24px 60px rgba(28,24,20,0.07)',
        'photo': '0 4px 16px rgba(28,24,20,0.12), 0 1px 4px rgba(28,24,20,0.06)',
        'photo-hover': '0 12px 40px rgba(28,24,20,0.18)',
        'soft': '0 2px 8px rgba(28,24,20,0.06)',
      },
      animation: {
        'float': 'float 7s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'draw': 'draw 2s ease forwards',
        'fade-up': 'fadeUp 0.6s ease forwards',
        'bounce-y': 'bounceY 1.8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '0.6' },
          '50%':     { opacity: '1' },
        },
        draw: {
          '0%':   { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceY: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(6px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
