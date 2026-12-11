// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [mdx()],
  // Anciennes adresses du guide du prêtre (avant le site multi-classes du 11/12/2026) : favoris conservés.
  redirects: Object.fromEntries(
    [
      'leveling',
      'donjons',
      'competences',
      'soins',
      'stuff',
      'raid',
      'metiers',
      'en-jeu',
      'addons',
    ].map((p) => [`/${p}`, `/pretre/${p}/`]),
  ),
});
