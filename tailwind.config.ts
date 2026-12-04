import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,js,jsx,mdx}',
    './components/**/*.{ts,tsx,js,jsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        abyss: '#000000',
        ink: '#0A0A0A',
        grid: '#0F1411',
        retina: '#00FF41',
        electro: '#7024FF',
        cursorGreen: '#00FF66',
        bone: '#D7E3DB',
        obsidian: '#07090F',
        surface: '#0D121E',
        surfaceHi: '#131B2E',
        skyGlow: '#38BDF8',
        iris: '#818CF8',
        mint: '#34D399',
        pearl: '#F8FAFC',
        slateText: '#94A3B8',
      },
      fontFamily: {
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'Fira Code', 'ui-monospace', 'monospace'],
        sans: ['var(--font-plex)', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
        hans: ['var(--font-noto)', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        retina: '0 0 24px rgba(0, 255, 65, 0.35), 0 0 2px rgba(0, 255, 65, 0.9)',
        electro: '0 0 40px rgba(112, 36, 255, 0.45), 0 0 2px rgba(112, 36, 255, 0.9)',
        cloud: '0 0 40px rgba(56, 189, 248, 0.25), 0 0 2px rgba(129, 140, 248, 0.6)',
      },
      keyframes: {
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        pulseRing: 'pulseRing 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
