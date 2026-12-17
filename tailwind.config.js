/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#0B0D12',
        surface: '#12151E',
        'surface-elevated': '#171B26',
        'border-dark': '#1E2433',
      },
      boxShadow: {
        glow: '0 0 40px -12px rgba(99, 102, 241, 0.35)',
        'glow-cyan': '0 0 40px -12px rgba(34, 211, 238, 0.25)',
      },
    },
  },
  plugins: [],
};
