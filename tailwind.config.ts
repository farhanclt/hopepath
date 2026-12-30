import type { Config } from 'tailwindcss';
import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

// Reuse the Stitch design system tokens directly from ./tailwind.config.js
// eslint-disable-next-line @typescript-eslint/no-require-imports
const stitchConfig = require('./tailwind.config.js') as Config;

const config: Config = {
  ...stitchConfig,
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    ...stitchConfig.theme,
    extend: {
      ...stitchConfig.theme?.extend,
      fontFamily: {
        ...stitchConfig.theme?.extend?.fontFamily,
        display: ['var(--font-source-serif-4)', '"Source Serif 4"', 'serif'],
        headline: ['var(--font-source-serif-4)', '"Source Serif 4"', 'serif'],
        title: ['var(--font-inter)', '"Inter"', 'sans-serif'],
        body: ['var(--font-inter)', '"Inter"', 'sans-serif'],
        label: ['var(--font-inter)', '"Inter"', 'sans-serif'],
        mono: ['var(--font-source-code-pro)', '"Source Code Pro"', 'monospace'],
      },
    },
  },
  plugins: [forms, containerQueries],
};

export default config;
