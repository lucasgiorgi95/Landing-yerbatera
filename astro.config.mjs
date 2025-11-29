import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind({
      config: {
        applyBaseStyles: true,
      },
    }),
  ],
  image: {
    service: {
      entrypoint: 'astro/assets/services/generic'
    }
  },
  site: 'https://selvamisionera.example.com',
  server: { port: 4321 }
});
