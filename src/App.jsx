import { useEffect, useReducer, useState } from 'react';
import { z } from 'zod';
import { MONDES, TOTAL_NIVEAUX, cleNiveau, pisteTerminee } from './levels.js';
import WorldMap from './components/WorldMap.jsx';
import Level from './components/Level.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import IntroMonde from './components/IntroMonde.jsx';
import VictoireFinale from './components/VictoireFinale.jsx';
import Progression from './components/Progression.jsx';
import Memo from './components/Memo.jsx';

const etatInitial = {
  mondeIdx: 0,
  niveauIdx: 0,
  faits: new Set(), // clés des niveaux réussis
  echecs: {}, // clé -> nombre d'essais ratés (débloque la solution à 3)
  brouillons: {}, // clé -> code en cours d'écriture
  carteOuverte: false,
  progressionOuverte: false,
  mondesVus: new Set(), // mondes dont l'écran de présentation a été vu
  victoireVue: false, // l'écran de victoire finale JS a déjà été montré
  etoiles: {}, // clé -> meilleur score (1..3) : sans aide=3, indice=2, solution=1
  stats: {}, // clé -> { tentatives, tempsMs, lignes, codeReussi }
  defis: {}, // clé -> true : défi « moins de N lignes » réussi (badge ⚡)
  exos: {}, // clé -> { [index]: { premierCoup } } micro-exercices réussis
};

// ---------- Persistance de la progression (localStorage) ----------
// Tout sauf `carteOuverte` est sauvegardé à chaque changement d'état et
// rechargé au démarrage. Clé versionnée : en cas de refonte incompatible
// des niveaux, passer à -v2 repart proprement de zéro. Les clés de
// niveaux (`faits`, `echecs`, `brouillons`) et les mondes vus sont basés
// sur les `id` des mondes, stables même si l'ordre des mondes change.
// v2 : ajout des niveaux « objets imbriqués » (monde 6) et « closures »
// (monde 8) — les index des niveaux suivants ont bougé, on repart propre.
// Les champs `etoiles`/`stats`/`defis`/`exos` (ajoutés ensuite) sont
// OPTIONNELS : une sauvegarde v2 plus ancienne se recharge sans souci
// (défauts à {}), donc pas de nouveau numéro de version — une partie en
// cours est préservée. `exos` est un SOUS-OBJET par niveau
// (exos[cle][index]), jamais des clés à plat, pour ne pas percuter faits/echecs.
const CLE_STOCKAGE = 'js-froggy-v2';

// Schéma Zod de la sauvegarde persistée (forme produite par sauvegarderEtat).
// Volontairement PERMISSIF : tous les champs sont optionnels (une sauvegarde
// plus ancienne n'a pas etoiles/stats/defis/exos) et les sous-objets riches
// (stats, exos) ne sont validés qu'en surface — « objet de clés vers objets »,
// sans contraindre leur contenu. Le but est de rejeter une sauvegarde
// corrompue ou d'une forme inattendue, jamais d'effacer une partie légitime.
const objetQuelconque = z.record(z.string(), z.unknown());
const enregistrement = valeur => z.record(z.string(), valeur).optional();
export const SchemaSauvegarde = z.object({
  mondeIdx: z.number().int().optional(),
  niveauIdx: z.number().int().optional(),
  faits: z.array(z.string()).optional(),
  echecs: enregistrement(z.number()),
  brouillons: enregistrement(z.string()),
  mondesVus: z.array(z.number()).optional(),
  victoireVue: z.boolean().optional(),
  etoiles: enregistrement(z.number()),
  stats: enregistrement(objetQuelconque),
  defis: enregistrement(z.boolean()),
  exos: enregistrement(z.record(z.string(), objetQuelconque)),
});

function chargerEtat() {
  try {
    const brut = localStorage.getItem(CLE_STOCKAGE);
    if (!brut) return etatInitial;
    const valide = SchemaSauvegarde.safeParse(JSON.parse(brut));
    // Sauvegarde corrompue ou d'une forme inattendue : on repart proprement.
    if (!valide.success) return etatInitial;
    const s = valide.data;
    const mondeIdx = Number.isInteger(s.mondeIdx) && MONDES[s.mondeIdx] ? s.mondeIdx : 0;
    const niveauIdx =
      Number.isInteger(s.niveauIdx) && MONDES[mondeIdx].niveaux[s.niveauIdx] ? s.niveauIdx : 0;
    return {
      ...etatInitial,
      mondeIdx,
      niveauIdx,
      faits: new Set(s.faits ?? []),
      echecs: s.echecs ?? {},
      brouillons: s.brouillons ?? {},
      mondesVus: new Set(
        (s.mondesVus ?? []).map(id => MONDES.findIndex(m => m.id === id)).filter(idx => idx >= 0),
      ),
      victoireVue: s.victoireVue === true,
      etoiles: s.etoiles ?? {},
      stats: s.stats ?? {},
      defis: s.defis ?? {},
      exos: s.exos ?? {},
    };
  } catch {
    // JSON illisible ou stockage inaccessible : on repart de zéro.
    return etatInitial;
  }
}

function sauvegarderEtat(etat) {
  try {
    localStorage.setItem(
      CLE_STOCKAGE,
      JSON.stringify({
        mondeIdx: etat.mondeIdx,
        niveauIdx: etat.niveauIdx,
        faits: [...etat.faits],
        echecs: etat.echecs,
        brouillons: etat.brouillons,
        mondesVus: [...etat.mondesVus]
          .map(idx => MONDES[idx] && MONDES[idx].id)
          .filter(id => id !== undefined),
        victoireVue: etat.victoireVue,
        etoiles: etat.etoiles,
        stats: etat.stats,
        defis: etat.defis,
        exos: etat.exos,
      }),
    );
  } catch {
    // Stockage indisponible (navigation privée, quota) : le jeu reste
    // jouable, la progression vivra le temps de la session.
  }
}

function reducer(etat, action) {
  switch (action.type) {
    case 'OUVRIR_CARTE':
      return { ...etat, carteOuverte: true };
    case 'FERMER_CARTE':
      return { ...etat, carteOuverte: false };
    case 'OUVRIR_PROGRESSION':
      return { ...etat, progressionOuverte: true };
    case 'FERMER_PROGRESSION':
      return { ...etat, progressionOuverte: false };
    case 'CHOISIR':
      return {
        ...etat,
        mondeIdx: action.mondeIdx,
        niveauIdx: action.niveauIdx,
        carteOuverte: false,
        progressionOuverte: false,
      };
    case 'REUSSI': {
      const cle = cleNiveau(etat.mondeIdx, etat.niveauIdx);
      const faits = new Set(etat.faits);
      faits.add(cle);
      // Étoiles : on garde toujours le MEILLEUR score obtenu.
      const etoiles = {
        ...etat.etoiles,
        [cle]: Math.max(etat.etoiles[cle] || 0, action.etoiles || 1),
      };
      // Stats : tentatives cumulées, temps de la 1re réussite (jamais écrasé),
      // lignes et code de la dernière solution retenue.
      const st = etat.stats[cle] || {
        tentatives: 0,
        tempsMs: null,
        lignes: null,
        codeReussi: null,
      };
      const stats = {
        ...etat.stats,
        [cle]: {
          tentatives: st.tentatives + 1,
          tempsMs: st.tempsMs == null && action.tempsMs != null ? action.tempsMs : st.tempsMs,
          lignes: action.lignes != null ? action.lignes : st.lignes,
          codeReussi: action.code != null ? action.code : st.codeReussi,
        },
      };
      // Défi ⚡ : conservé une fois obtenu.
      const defis = action.defi ? { ...etat.defis, [cle]: true } : etat.defis;
      return { ...etat, faits, etoiles, stats, defis };
    }
    case 'ECHEC': {
      const cle = cleNiveau(etat.mondeIdx, etat.niveauIdx);
      const st = etat.stats[cle] || {
        tentatives: 0,
        tempsMs: null,
        lignes: null,
        codeReussi: null,
      };
      return {
        ...etat,
        echecs: { ...etat.echecs, [cle]: (etat.echecs[cle] || 0) + 1 },
        stats: { ...etat.stats, [cle]: { ...st, tentatives: st.tentatives + 1 } },
      };
    }
    case 'EXO_REUSSI': {
      // Un micro-exercice réussi. On mémorise s'il a été réussi du premier
      // coup (pour de futurs bonus), sans jamais rétrograder un exo déjà fait.
      const courant = etat.exos[action.cle] || {};
      if (courant[action.index]) return etat;
      return {
        ...etat,
        exos: {
          ...etat.exos,
          [action.cle]: { ...courant, [action.index]: { premierCoup: !!action.premierCoup } },
        },
      };
    }
    case 'BROUILLON':
      return { ...etat, brouillons: { ...etat.brouillons, [action.cle]: action.code } };
    case 'REINIT_BROUILLON': {
      const brouillons = { ...etat.brouillons };
      delete brouillons[action.cle];
      return { ...etat, brouillons };
    }
    case 'VU_MONDE': {
      const mondesVus = new Set(etat.mondesVus);
      mondesVus.add(etat.mondeIdx);
      return { ...etat, mondesVus };
    }
    case 'VU_VICTOIRE':
      return { ...etat, victoireVue: true };
    default:
      return etat;
  }
}

// ---------- Thème clair / sombre ----------
// Persisté à part de la progression : changer de thème ne doit pas
// toucher la sauvegarde du jeu, et inversement. Un script inline dans
// index.html applique la même logique avant le premier rendu (anti-flash).
const CLE_THEME = 'js-froggy-theme';

function themeInitial() {
  try {
    const t = localStorage.getItem(CLE_THEME);
    if (t === 'sombre' || t === 'clair') return t;
  } catch {
    /* stockage indisponible */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair';
}

// Efface la sauvegarde et repart de zéro. Le rechargement de la page
// garantit un état entièrement frais (éditeur, animation, écran d'intro).
function reinitialiserProgression() {
  if (
    !window.confirm(
      'Tout recommencer à zéro ?\nTa progression, tes brouillons et tes niveaux réussis seront effacés.',
    )
  )
    return;
  try {
    localStorage.removeItem(CLE_STOCKAGE);
  } catch {
    /* stockage indisponible */
  }
  window.location.reload();
}

export default function App() {
  const [etat, dispatch] = useReducer(reducer, undefined, chargerEtat);
  const [theme, setTheme] = useState(themeInitial);
  // Fiche mémo du monde courant : état d'interface pur, jamais persisté.
  const [memoOuvert, setMemoOuvert] = useState(false);
  const cle = cleNiveau(etat.mondeIdx, etat.niveauIdx);
  const victoireJs = pisteTerminee('js', etat.faits) && !etat.victoireVue;

  useEffect(() => {
    sauvegarderEtat(etat);
  }, [etat]);

  // Changer de monde referme la fiche mémo (elle décrit le monde courant).
  useEffect(() => {
    setMemoOuvert(false);
  }, [etat.mondeIdx]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(CLE_THEME, theme);
    } catch {
      /* stockage indisponible */
    }
  }, [theme]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="marque">
          <span className="logo" aria-hidden="true">
            JS
          </span>
          <div>
            <h1>js0pro</h1>
            <span className="sous-titre">Apprends JavaScript par la pratique</span>
          </div>
        </div>
        <ProgressBar faits={etat.faits.size} total={TOTAL_NIVEAUX} />
        <button
          className="btn btn-sec btn-theme"
          onClick={() => setTheme(theme === 'sombre' ? 'clair' : 'sombre')}
          title={theme === 'sombre' ? 'Passer au thème clair' : 'Passer au thème sombre'}
          aria-label={theme === 'sombre' ? 'Passer au thème clair' : 'Passer au thème sombre'}
        >
          {theme === 'sombre' ? '☀️' : '🌙'}
        </button>
        <button
          className="btn btn-sec btn-theme"
          onClick={() => dispatch({ type: 'OUVRIR_PROGRESSION' })}
          title="Voir ma progression et mes étoiles"
          aria-label="Voir ma progression"
        >
          📊
        </button>
        {MONDES[etat.mondeIdx].memo && (
          <button
            className="btn btn-sec btn-theme"
            onClick={() => setMemoOuvert(true)}
            title="Mémo du monde : l'antisèche de syntaxe (jamais pénalisée)"
            aria-label="Ouvrir le mémo du monde"
          >
            📋
          </button>
        )}
        <button className="btn btn-sec" onClick={() => dispatch({ type: 'OUVRIR_CARTE' })}>
          Niveaux
        </button>
      </header>

      <Level
        key={cle}
        monde={MONDES[etat.mondeIdx]}
        mondeIdx={etat.mondeIdx}
        niveauIdx={etat.niveauIdx}
        brouillon={etat.brouillons[cle]}
        nbEchecs={etat.echecs[cle] || 0}
        etoile={etat.etoiles[cle] || 0}
        stat={etat.stats[cle]}
        defiFait={!!etat.defis[cle]}
        exosFaits={etat.exos[cle] || {}}
        niveauFait={etat.faits.has(cle)}
        dispatch={dispatch}
      />

      {etat.carteOuverte && (
        <WorldMap
          mondeIdx={etat.mondeIdx}
          niveauIdx={etat.niveauIdx}
          faits={etat.faits}
          etoiles={etat.etoiles}
          defis={etat.defis}
          exos={etat.exos}
          dispatch={dispatch}
          onReinitialiser={reinitialiserProgression}
        />
      )}

      {memoOuvert && MONDES[etat.mondeIdx].memo && (
        <Memo monde={MONDES[etat.mondeIdx]} onFermer={() => setMemoOuvert(false)} />
      )}

      {etat.progressionOuverte && (
        <Progression
          faits={etat.faits}
          etoiles={etat.etoiles}
          defis={etat.defis}
          dispatch={dispatch}
        />
      )}

      {!etat.carteOuverte && !victoireJs && !etat.mondesVus.has(etat.mondeIdx) && (
        <IntroMonde monde={MONDES[etat.mondeIdx]} onFermer={() => dispatch({ type: 'VU_MONDE' })} />
      )}

      {!etat.carteOuverte && victoireJs && (
        <VictoireFinale
          etoiles={etat.etoiles}
          defis={etat.defis}
          onFermer={() => dispatch({ type: 'VU_VICTOIRE' })}
        />
      )}
    </div>
  );
}
