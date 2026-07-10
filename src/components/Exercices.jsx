import { useMemo, useState } from 'react';
import { executerExtrait } from '../engine.js';
import TexteRiche from './TexteRiche.jsx';
import EditeurCM from './EditeurCM.jsx';

// Étiquette et icône par type d'exercice (habillage pédagogique).
// `refactoriser` : un code qui marche mais mal écrit → le réorganiser sans
// changer son comportement. `lire` : un code déjà écrit à lire en entier
// avant d'en compléter quelques lignes — comme sur un vrai projet.
const GENRE = {
  completer: { emoji: '✏️', nom: 'Complète le trou' },
  bug: { emoji: '🐛', nom: 'Repère le bug' },
  ecrire: { emoji: '⌨️', nom: 'Écris toi-même' },
  predire: { emoji: '🔮', nom: 'Prédis le résultat' },
  refactoriser: { emoji: '🧹', nom: 'Refactorise' },
  lire: { emoji: '📖', nom: 'Lis et complète' },
};

// Section « 🎯 S'entraîner » : 3 à 5 micro-exercices avant le puzzle,
// vérifiés par le moteur (executerExtrait) pour les exos de code, ou par
// simple comparaison pour les QCM (« Prédis »). Un exercice réussi du
// premier coup, sans indice, compte comme « premier coup » (bonus futur).
export default function Exercices({ exos, exosFaits, cle, dispatch, onPuzzle, puzzleDebloque }) {
  const total = exos.length;
  const nbFaits = useMemo(
    () => exos.reduce((n, _, i) => n + (exosFaits[i] ? 1 : 0), 0),
    [exos, exosFaits],
  );
  const premierNonFait = exos.findIndex((_, i) => !exosFaits[i]);
  const [pos, setPos] = useState(premierNonFait < 0 ? 0 : premierNonFait);

  // États transitoires de la session (repartent à zéro à chaque niveau).
  const [codes, setCodes] = useState({}); // index -> code saisi
  const [retours, setRetours] = useState({}); // index -> { type, msg }
  const [souilles, setSouilles] = useState(() => new Set()); // erreur ou indice = plus de « premier coup »

  const exo = exos[pos];
  const genre = GENRE[exo.type] || GENRE.completer;
  const retour = retours[pos];
  const reussi = !!exosFaits[pos];
  const code = codes[pos] !== undefined ? codes[pos] : exo.codeInitial || '';

  function setRetour(i, r) {
    setRetours(m => ({ ...m, [i]: r }));
  }
  function salir(i) {
    setSouilles(s => {
      const n = new Set(s);
      n.add(i);
      return n;
    });
  }

  function reussir(i, msg) {
    const premierCoup = !souilles.has(i) && !exosFaits[i];
    dispatch({ type: 'EXO_REUSSI', cle, index: i, premierCoup });
    setRetour(i, { type: 'succes', msg: msg || "Bravo, c'est exact ! 🎉" });
  }

  async function verifierCode() {
    if (reussi) return;
    const res = await executerExtrait(code, exo.extract, exo.env || {});
    if (res.erreur) {
      salir(pos);
      setRetour(pos, { type: 'erreur', msg: res.erreur });
      return;
    }
    // verifie peut exécuter le code du joueur (appel de fonction extraite) :
    // une récursion sans cas de base déborde la pile ICI, hors du sandbox.
    // On protège donc l'appel pour ne pas casser l'interface.
    let verdict;
    try {
      verdict = exo.verifie(res.vars, code);
    } catch {
      verdict = "Ton code a planté à l'exécution (récursion infinie ?). Vérifie ton cas d'arrêt.";
    }
    if (verdict === true) reussir(pos);
    else {
      salir(pos);
      setRetour(pos, { type: 'erreur', msg: verdict });
    }
  }

  function repondreQcm(choix) {
    if (reussi) return;
    if (choix === exo.bonne) reussir(pos, exo.explication);
    else {
      salir(pos);
      setRetour(pos, { type: 'erreur', msg: "Pas tout à fait… relis l'énoncé et réessaie ! 💪" });
    }
  }

  function montrerIndice() {
    salir(pos);
    setRetour(pos, { type: 'indice', msg: '💡 ' + exo.indice });
  }

  const tousReussis = nbFaits === total;
  const badgeGagne = tousReussis && exos.every((_, i) => exosFaits[i] && exosFaits[i].premierCoup);

  return (
    <div className="carte section-carte">
      <div className="exos-entete">
        <h2 className="titre-niveau">🎯 Entraînement</h2>
        <span className="exos-compteur">
          {nbFaits} / {total} réussis
        </span>
      </div>
      <div className="exos-jauge" aria-hidden="true">
        <span style={{ width: `${(nbFaits / total) * 100}%` }} />
      </div>

      <div className="exos-puces" role="tablist" aria-label="Exercices">
        {exos.map((_, i) => (
          <button
            key={i}
            className={'exo-puce' + (i === pos ? ' actif' : '') + (exosFaits[i] ? ' fait' : '')}
            aria-selected={i === pos}
            onClick={() => setPos(i)}
          >
            {exosFaits[i] ? '✓' : i + 1}
          </button>
        ))}
      </div>

      <div className="exo-carte">
        <div className="exo-genre">
          {genre.emoji} {genre.nom}
        </div>
        <TexteRiche className="exo-enonce" html={exo.enonce} />

        {exo.type === 'predire' ? (
          <div className="exo-options">
            {exo.options.map((opt, i) => (
              <button
                key={i}
                className={'exo-option' + (reussi && i === exo.bonne ? ' bonne' : '')}
                disabled={reussi}
                onClick={() => repondreQcm(i)}
              >
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <>
            <div className={'exo-editeur' + (reussi ? ' exo-editeur-fige' : '')}>
              {/* key={pos} : un éditeur neuf par exercice, l'historique
                  d'annulation ne fuit pas d'un exercice à l'autre. */}
              <EditeurCM
                key={pos}
                code={code}
                onChange={nouveau => setCodes(m => ({ ...m, [pos]: nouveau }))}
                onExecuter={verifierCode}
                lectureSeule={reussi}
                lignes={false}
                ariaLabel="Ton code pour cet exercice"
              />
            </div>
            {!reussi && (
              <div className="exo-actions">
                <button className="btn btn-executer" onClick={verifierCode}>
                  ✔ Vérifier
                </button>
                <button className="btn btn-sec" onClick={montrerIndice}>
                  💡 Indice
                </button>
              </div>
            )}
          </>
        )}

        {retour && <div className={'exo-retour exo-' + retour.type}>{retour.msg}</div>}
      </div>

      <div className="exos-pied">
        <button className="btn btn-sec" disabled={pos === 0} onClick={() => setPos(pos - 1)}>
          ← Précédent
        </button>
        {pos < total - 1 ? (
          <button className="btn btn-sec" disabled={!reussi} onClick={() => setPos(pos + 1)}>
            Suivant →
          </button>
        ) : (
          <button
            className="btn btn-executer"
            disabled={!tousReussis && !puzzleDebloque}
            onClick={onPuzzle}
          >
            🏆 Passer au puzzle
          </button>
        )}
      </div>

      {tousReussis && (
        <div className="exos-fini">
          🎉 Entraînement terminé ! Le puzzle est débloqué — à toi de jouer.
          {badgeGagne ? (
            <div className="exos-badge">
              🎯 Sans-faute : badge « entraînement parfait » décroché !
            </div>
          ) : (
            <div className="exos-badge exos-badge-rate">
              Astuce : réussis chaque exo <b>du premier coup</b> pour décrocher le badge 🎯.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
