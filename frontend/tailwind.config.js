/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        surface: '#111118',
        elevated: '#1a1a24',
        border: '#2a2a3a',
        accent: {
          DEFAULT: '#00d4aa',
          dim: '#00d4aa20',
        },
        primary: '#e8e8f0',
        muted: '#8888a8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
