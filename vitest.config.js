import { defineConfig } from 'vitest/config';

// Configuration Vitest — moteur et niveaux sont sans DOM ni React,
// l'environnement Node par défaut suffit (pas de jsdom).
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.js'],
    // Couverture via le fournisseur v8 (le « c8 » de Vitest). Rapport texte
    // uniquement pour le résumé en console — aucun seuil bloquant pour l'instant.
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      // On ne mesure que ce que ces tests exercent réellement (moteur + données
      // pédagogiques), pour ne pas noyer le résumé sous les composants React à 0 %.
      include: ['src/engine.js', 'src/levels.js'],
    },
  },
});
