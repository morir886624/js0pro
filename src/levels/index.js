// Réassemblage des niveaux : importe chaque monde (un fichier par monde)
// et réexporte EXACTEMENT l'API publique historique de src/levels.js.
import { compterLignes, THEME_DEFAUT } from '../engine.js';
import js1 from './js/monde-1.js';
import js2 from './js/monde-2.js';
import js3 from './js/monde-3.js';
import js4 from './js/monde-4.js';
import js5 from './js/monde-5.js';
import js6 from './js/monde-6.js';
import js7 from './js/monde-7.js';
import js8 from './js/monde-8.js';
import algo1 from './algo/monde-1.js';
import algo2 from './algo/monde-2.js';
import algo3 from './algo/monde-3.js';
import algo4 from './algo/monde-4.js';
import algo5 from './algo/monde-5.js';
import algo6 from './algo/monde-6.js';

export const PISTES = [
  { id: 'js', nom: 'JavaScript' },
  { id: 'algo', nom: 'Algo' },
];

// L'ordre de MONDES est celui de la progression : mondes JS 1-8 puis Algo 1-6.
export const MONDES = [
  js1,
  js2,
  js3,
  js4,
  js5,
  js6,
  js7,
  js8,
  algo1,
  algo2,
  algo3,
  algo4,
  algo5,
  algo6,
];

// ---------- Mode défi ⚡ : seuil de lignes par niveau ----------
// Sur un niveau déjà réussi, on propose de le refaire en un nombre de
// lignes « utiles » (ni vides, ni commentaires) ≤ defiLignes. Le seuil
// dérive de la solution officielle : réussir aussi concis que la
// référence, mais SANS avoir vu la solution (cf. Level.jsx). On ne pose
// un défi que là où la concision est un vrai choix — solutions d'au
// moins 3 lignes ; en dessous, tout code correct le remplirait, ce ne
// serait pas un défi. Un defiLignes déjà présent à la main est respecté.
MONDES.forEach(m =>
  m.niveaux.forEach(niv => {
    if (niv.defiLignes == null && typeof niv.solution === 'string') {
      const n = compterLignes(niv.solution);
      if (n >= 3) niv.defiLignes = n;
    }
  }),
);

// Thème complet d'un monde : sa mascotte par-dessus le thème par défaut
// du moteur (messages de chute, serpent, hors-limites…).
export function themeDuMonde(monde) {
  return { ...THEME_DEFAUT, ...(monde.mascotte || {}) };
}

// ---------- Aides de navigation / progression ----------

export const TOTAL_NIVEAUX = MONDES.reduce((n, m) => n + m.niveaux.length, 0);

export function cleNiveau(mondeIdx, niveauIdx) {
  return MONDES[mondeIdx].id + '-' + (niveauIdx + 1);
}

export function mondesDePiste(piste) {
  return MONDES.filter(m => m.piste === piste);
}

// Numéro du monde à l'intérieur de sa piste (affiché à l'écran).
export function numeroDuMonde(monde) {
  return mondesDePiste(monde.piste).indexOf(monde) + 1;
}

export function nomPiste(id) {
  const p = PISTES.find(p => p.id === id);
  return p ? p.nom : id;
}

// Liste plate des niveaux jouables, dans l'ordre de progression.
// Avec `piste`, seule cette piste est listée (la progression de chaque
// piste est indépendante de l'autre).
export function listeNiveaux(piste) {
  const liste = [];
  MONDES.forEach((m, mondeIdx) => {
    if (m.verrouille) return;
    if (piste && m.piste !== piste) return;
    m.niveaux.forEach((_, niveauIdx) =>
      liste.push({ mondeIdx, niveauIdx, cle: cleNiveau(mondeIdx, niveauIdx) }),
    );
  });
  return liste;
}

export function premierNiveauDePiste(piste) {
  return listeNiveaux(piste)[0] || null;
}

// Un niveau est jouable s'il est le premier de son monde (chaque monde
// s'ouvre d'emblée), déjà réussi, ou si le niveau précédent du même monde
// a été réussi. La progression reste linéaire À L'INTÉRIEUR d'un monde.
export function estDebloque(mondeIdx, niveauIdx, faits) {
  const monde = MONDES[mondeIdx];
  if (!monde || monde.verrouille) return false;
  if (niveauIdx < 0 || niveauIdx >= monde.niveaux.length) return false;
  if (niveauIdx === 0) return true;
  if (faits.has(cleNiveau(mondeIdx, niveauIdx))) return true;
  return faits.has(cleNiveau(mondeIdx, niveauIdx - 1));
}

// Badge 🎯 « entraînement parfait » : gagné quand TOUS les micro-exercices
// d'un niveau enrichi ont été réussis du premier coup. `exosNiveau` est le
// sous-objet de sauvegarde exos[cle] ({ [index]: { premierCoup } }).
// Récompense additive : n'affecte pas la formule d'étoiles du puzzle.
export function badgeExos(niveau, exosNiveau) {
  if (!Array.isArray(niveau.exos) || niveau.exos.length === 0) return false;
  const faits = exosNiveau || {};
  return niveau.exos.every((_, i) => faits[i] && faits[i].premierCoup);
}

// Niveau suivant à l'intérieur de la même piste (null en fin de piste).
export function prochainNiveau(mondeIdx, niveauIdx) {
  const liste = listeNiveaux(MONDES[mondeIdx].piste);
  const idx = liste.findIndex(e => e.mondeIdx === mondeIdx && e.niveauIdx === niveauIdx);
  return idx >= 0 ? liste[idx + 1] || null : null;
}

// Vrai quand TOUS les niveaux d'une piste sont réussis (clés dans `faits`).
// Sert à déclencher l'écran de victoire finale de la piste JS.
export function pisteTerminee(piste, faits) {
  const liste = listeNiveaux(piste);
  return liste.length > 0 && liste.every(n => faits.has(n.cle));
}
