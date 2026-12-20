/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        violet: 'var(--violet)',
        lime: 'var(--lime)',
        orange: 'var(--orange)',
        night: 'var(--night)',
      },
      fontFamily: {
        sans: ['"Geist Variable"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'Menlo', 'monospace'],
        display: ['"Unbounded Variable"', '"Geist Variable"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
