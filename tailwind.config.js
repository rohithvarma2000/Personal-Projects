/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0a0e1f',
        panel: '#111738',
        line: '#222a55',
        matrix: { DEFAULT: '#8b5cf6', dim: '#6d3df0', deep: '#2a2178', soft: '#c4b5fd' },
        mute: '#a4abd0',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: { neon: '0 10px 30px -10px rgba(109,61,240,.7)' },
    },
  },
  plugins: [],
}
