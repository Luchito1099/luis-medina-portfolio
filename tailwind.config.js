/** @type {import('tailwindcss').Config} */
const tokens = ['bg', 'paper', 'soft', 'ink', 'navy2', 'deep', 'deep2', 'muted', 'ghost', 'accent', 'gold-soft', 'line', 'rule', 'on-navy', 'on-navy-muted'];

export default {
  darkMode: 'class',
  // Hover styles only on devices that can hover, so taps on phones don't leave buttons stuck highlighted.
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: { xs: '560px', nav: '860px' },
      // Each color is a CSS variable (RGB channels) so light and dark themes swap in src/index.css.
      colors: Object.fromEntries(tokens.map((c) => [c, `rgb(var(--c-${c}) / <alpha-value>)`])),
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '1220px' },
      borderRadius: { card: 'clamp(20px, 3vw, 34px)', pane: 'clamp(14px, 2vw, 24px)' },
    },
  },
  plugins: [],
};
