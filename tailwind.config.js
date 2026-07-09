/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bgp: 'var(--bg-primary)',
        bgs: 'var(--bg-secondary)',
        card: 'var(--bg-card)',
        tp: 'var(--text-primary)',
        ts: 'var(--text-secondary)',
        accent: 'var(--accent)',
        accenth: 'var(--accent-hover)',
        onaccent: 'var(--on-accent)',
        sand: 'var(--sand)',
        silver: 'var(--silver)',
        bd: 'var(--border)',
        bds: 'var(--border-subtle)',
      },
      fontFamily: {
        // Didone serif for headlines/numbers → Dior/Vogue luxury
        display: ['"Bodoni Moda"', 'Georgia', 'serif'],
        didone: ['"Bodoni Moda"', 'Georgia', 'serif'],
        // Helvetica grotesque for UI/labels → Off-White / Yeezy
        sans: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
        // Signature script for the wordmark
        script: ['"Allura"', 'cursive'],
      },
      maxWidth: {
        container: '1400px',
      },
      letterSpacing: {
        brand: '0.3em',
        wide2: '0.2em',
      },
    },
  },
  plugins: [],
}
