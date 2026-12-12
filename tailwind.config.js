/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Each color is a CSS variable (RGB channels) so light and dark themes swap in src/index.css.
      colors: Object.fromEntries(['bg', 'soft', 'ink', 'muted', 'accent', 'line', 'rule'].map((c) => [c, `rgb(var(--c-${c}) / <alpha-value>)`])),
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '1240px' },
    },
  },
  plugins: [],
};
