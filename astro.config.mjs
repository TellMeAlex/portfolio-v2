import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://tellmealex.dev',
  integrations: [
    svelte(),
    tailwind({
      // Inyectamos los estilos base de Tailwind manualmente vía src/styles/global.css
      // para tener control del orden de imports (theme tokens primero).
      applyBaseStyles: false,
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
