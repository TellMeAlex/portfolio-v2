import csiPreset from '@codigosinsiesta/theme/tailwind.preset.js';

/** @type {import('tailwindcss').Config} */
export default {
  presets: [csiPreset],
  content: [
    './src/**/*.{astro,svelte,html,js,ts,md,mdx}',
    // Los componentes del theme también aportan clases utilitarias (csi-*) —
    // las incluimos en el content scan para que purgeCSS no las elimine.
    './node_modules/@codigosinsiesta/theme/src/**/*.{svelte,js,css}',
  ],
};
