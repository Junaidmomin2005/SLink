/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#0B1220',
          900: '#111C30',
          850: '#16233B',
        },
        trust: {
          emerald: '#059669',
          glow: '#10B981',
          cobalt: '#1D4ED8',
        },
        alabaster: '#F8FAFC',
        charcoal: '#0F172A',
        slateMuted: '#475569',
        hairline: '#E2E8F0',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 1px 3px 0 rgba(15, 23, 42, 0.06)',
        card: '0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04)',
        obsidian: '0 20px 50px -12px rgba(11, 18, 32, 0.45)',
      },
    },
  },
  plugins: [],
};
