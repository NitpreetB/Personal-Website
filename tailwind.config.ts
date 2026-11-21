import type { Config } from 'tailwindcss';

/**
 * Every value here points at a CSS variable defined in src/styles/global.css.
 * The defaults for colour, type size, spacing and radius are *replaced*
 * (not extended), so only design-system values are available in classes.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      background: 'var(--color-bg)',
      surface: 'var(--color-surface)',
      foreground: 'var(--color-text)',
      muted: 'var(--color-muted)',
      accent: 'var(--color-accent)',
    },
    fontFamily: {
      serif: 'var(--font-serif)',
      sans: 'var(--font-sans)',
      mono: 'var(--font-mono)',
    },
    fontSize: {
      xs: ['var(--text-xs)', { lineHeight: '1.4' }],
      sm: ['var(--text-sm)', { lineHeight: '1.5' }],
      base: ['var(--text-base)', { lineHeight: '1.6' }],
      lg: ['var(--text-lg)', { lineHeight: '1.5' }],
      xl: ['var(--text-xl)', { lineHeight: '1.25' }],
      '2xl': ['var(--text-2xl)', { lineHeight: '1.15' }],
      '3xl': ['var(--text-3xl)', { lineHeight: '1.05' }],
      display: ['var(--text-display)', { lineHeight: '0.92' }],
    },
    spacing: {
      0: '0',
      px: '1px',
      1: 'var(--space-1)',
      2: 'var(--space-2)',
      3: 'var(--space-3)',
      4: 'var(--space-4)',
      6: 'var(--space-6)',
      8: 'var(--space-8)',
      12: 'var(--space-12)',
      16: 'var(--space-16)',
      24: 'var(--space-24)',
      32: 'var(--space-32)',
    },
    borderRadius: {
      none: '0',
      sm: 'var(--radius-sm)',
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
      full: '9999px',
    },
    extend: {
      letterSpacing: {
        wide: '0.12em',
      },
      maxWidth: {
        site: '80rem',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
    },
  },
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [],
} satisfies Config;
