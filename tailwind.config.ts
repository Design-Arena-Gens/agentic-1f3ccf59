import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        vscodeBg: '#1e1e1e',
        vscodePanel: '#252526',
        vscodeBorder: '#3c3c3c',
        vscodeAccent: '#0e639c',
      }
    },
  },
  plugins: [],
} satisfies Config
