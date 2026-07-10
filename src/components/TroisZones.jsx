import { useRef, useState } from 'react';

// Mise en page du puzzle en trois zones côte à côte sur grand écran :
// leçon | éditeur | étang + console. Les deux poignées entre les zones
// permettent de les redimensionner (souris, tactile, ou flèches du
// clavier — role="separator"). Les proportions sont conservées dans
// localStorage. Sous 1100 px, le CSS repasse en une colonne et masque
// les poignées (voir styles.css).

const CLE_COLONNES = 'js-froggy-colonnes-v1';
const DEFAUT = [30, 38, 32]; // poids relatifs (fr) des trois zones
const MIN = 16; // poids plancher : aucune zone ne peut disparaître

function chargerColonnes() {
  try {
    const brut = JSON.parse(localStorage.getItem(CLE_COLONNES));
    if (
      Array.isArray(brut) &&
      brut.length === 3 &&
      brut.every(n => typeof n === 'number' && n >= MIN && n <= 100)
    )
      return brut;
  } catch {
    /* stockage indisponible ou valeur corrompue : proportions par défaut */
  }
  return DEFAUT;
}

function sauverColonnes(cols) {
  try {
    localStorage.setItem(CLE_COLONNES, JSON.stringify(cols));
  } catch {
    /* stockage indisponible : les proportions vivront le temps de la session */
  }
}

export default function TroisZones({ lecon, editeur, etang }) {
  const [cols, setCols] = useState(chargerColonnes);
  const conteneurRef = useRef(null);

  // Déplace la frontière entre les zones i et i+1 de `deltaPoids`
  // (déjà exprimé en poids), en respectant le plancher des deux côtés.
  function bouger(i, deltaPoids) {
    setCols(prec => {
      const suiv = [...prec];
      const d = Math.max(MIN - prec[i], Math.min(prec[i + 1] - MIN, deltaPoids));
      suiv[i] = prec[i] + d;
      suiv[i + 1] = prec[i + 1] - d;
      sauverColonnes(suiv);
      return suiv;
    });
  }

  function surPointeur(i, e) {
    e.preventDefault();
    const conteneur = conteneurRef.current;
    if (!conteneur) return;
    // Conversion pixels → poids : la somme des poids correspond à la
    // largeur totale du conteneur (moins les poignées, négligeable).
    const totalPoids = cols[0] + cols[1] + cols[2];
    const ratio = totalPoids / conteneur.getBoundingClientRect().width;
    const origineX = e.clientX;
    const base = [...cols];
    const surMouvement = ev => {
      const deltaPoids = (ev.clientX - origineX) * ratio;
      setCols(() => {
        const suiv = [...base];
        const d = Math.max(MIN - base[i], Math.min(base[i + 1] - MIN, deltaPoids));
        suiv[i] = base[i] + d;
        suiv[i + 1] = base[i + 1] - d;
        return suiv;
      });
    };
    const surFin = () => {
      window.removeEventListener('pointermove', surMouvement);
      window.removeEventListener('pointerup', surFin);
      setCols(prec => {
        sauverColonnes(prec);
        return prec;
      });
    };
    window.addEventListener('pointermove', surMouvement);
    window.addEventListener('pointerup', surFin);
  }

  function surTouche(i, e) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      bouger(i, -2);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      bouger(i, 2);
    }
  }

  function poignee(i, label) {
    return (
      <div
        className="poignee-zone"
        role="separator"
        aria-orientation="vertical"
        aria-label={label}
        tabIndex={0}
        onPointerDown={e => surPointeur(i, e)}
        onKeyDown={e => surTouche(i, e)}
      >
        <span className="poignee-trait" aria-hidden="true" />
      </div>
    );
  }

  return (
    <main
      className="niveau puzzle-zones"
      ref={conteneurRef}
      style={{
        gridTemplateColumns:
          `minmax(0, ${cols[0]}fr) auto minmax(0, ${cols[1]}fr) ` + `auto minmax(0, ${cols[2]}fr)`,
      }}
    >
      <section className="zone zone-lecon">{lecon}</section>
      {poignee(0, "Redimensionner la leçon et l'éditeur (flèches gauche/droite)")}
      <section className="zone zone-editeur">{editeur}</section>
      {poignee(1, "Redimensionner l'éditeur et l'étang (flèches gauche/droite)")}
      <section className="zone zone-etang">{etang}</section>
    </main>
  );
}
