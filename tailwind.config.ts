import type { Config } from 'tailwindcss';
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { navy: v('navy'), midnight: '#061B45', orange: v('orange'), sun: v('sun'), electric: '#0878D9', soft: '#EAF3FF', mist: '#F6F8FB' },
      fontFamily: { head: ['var(--font-sora)', 'sans-serif'], body: ['var(--font-inter)', 'sans-serif'] },
      boxShadow: { card: '0 1px 2px rgba(6,27,69,.06), 0 8px 24px -12px rgba(6,27,69,.18)' },
    },
  },
  plugins: [],
};
export default config;
