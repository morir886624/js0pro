// Outils partagés par les fichiers de niveaux (un par monde).
// Réexporte les aides du moteur et fournit les fabriques de mascotte /
// cible d'événements qui vivaient auparavant en tête de src/levels.js.
import {
  etang,
  allerA,
  attendre,
  echapper,
  traduireErreur,
  compterLignes,
  THEME_DEFAUT,
} from '../engine.js';

export { etang, allerA, attendre, echapper, traduireErreur, compterLignes, THEME_DEFAUT };

// La grenouille 🐸 : mascotte du monde 1 et de toute la piste Algo.
export function grenouille(pouvoir, verbe = 'saute()') {
  return { emoji: '🐸', nom: 'la grenouille', verbe, butin: '🪰', pouvoir };
}

// Cible d'événements façon DOM (bouton, clavier…) pour le monde du
// canard : le vrai DOM est masqué par le sandbox, tout est simulé.
// Le joueur branche ses écouteurs pendant l'exécution, puis le niveau
// déclenche les événements dans after() via _declencher().
export function cibleEvenements() {
  const ecouteurs = {};
  return {
    addEventListener(type, fn) {
      (ecouteurs[type] = ecouteurs[type] || []).push(fn);
    },
    removeEventListener(type, fn) {
      ecouteurs[type] = (ecouteurs[type] || []).filter(f => f !== fn);
    },
    _declencher(type, evenement) {
      (ecouteurs[type] || []).slice().forEach(fn => fn(evenement));
    },
  };
}
