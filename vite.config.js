import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Isole les dépendances tierces (React, Zod…) dans un chunk `vendor`
        // séparé du code applicatif + des données de niveaux : elles changent
        // rarement, le navigateur les garde en cache entre deux déploiements,
        // et chaque chunk repasse sous le seuil d'avertissement de 500 kB.
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
        },
      },
    },
  },
});
