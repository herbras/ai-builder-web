// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://sharing.sarbeh.com',
  output: 'server',
  adapter: cloudflare(),
  integrations: [react(), mdx()],

  // Speculative-prefetch internal links on hover/visible. Cuts perceived
  // navigation latency to near-zero — when user clicks, HTML is in cache.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },

  vite: {
    plugins: [tailwindcss()]
  },
});
