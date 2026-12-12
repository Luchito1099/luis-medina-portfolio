/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { bg: '#FFFFFF', soft: '#F4F6F8', ink: '#17191D', muted: '#5F6877', accent: '#2869E8', line: '#E7EAF0', rule: '#17191D' },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '1240px' },
    },
  },
  plugins: [],
};
