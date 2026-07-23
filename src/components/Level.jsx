import { useState, useCallback, useRef, useEffect } from 'react';
import { executerNiveau, etangAffiche, compterLignes } from '../engine.js';
import { cleNiveau, prochainNiveau, themeDuMonde } from '../levels.js';
import Lesson from './Lesson.jsx';
import CodeEditor from './CodeEditor.jsx';
import Pond from './Pond.jsx';
import Controls from './Controls.jsx';
import Feedback from './Feedback.jsx';
import Sections from './Sections.jsx';
import Decortiquer from './Decortiquer.jsx';
import Exercices from './Exercices.jsx';
import TroisZones from './TroisZones.jsx';
import Confettis from './Confettis.jsx';

// L'utilisateur a demandé des animations réduites : on ne monte alors
// même pas les décorations (confettis) — tout le reste est neutralisé
// par le bloc prefers-reduced-motion de styles.css.
const prefereReduit = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function Level({
  monde,
  mondeIdx,
  niveauIdx,
  brouillon,
  nbEchecs,
  etoile,
  stat,
  defiFait,
  exosFaits,
  niveauFait,
  dispatch,
}) {
  const niveau = monde.niveaux[niveauIdx];
  const cle = cleNiveau(mondeIdx, niveauIdx);
  const theme = themeDuMonde(monde);
  // "la grenouille" -> grenouille.js, "le dragon d'eau" -> dragon.js
  const fichier = theme.nom.replace(/^(la |le |l')/, '').split(' ')[0] + '.js';
  // Le mode défi n'existe que si le niveau fixe un seuil de lignes.
  const seuilDefi = niveau.defiLignes;

  // Un niveau est « enrichi » (module d'entraînement à 4 sections) dès qu'il
  // déclare des micro-exercices ; sinon il garde l'affichage classique.
  const enrichi = Array.isArray(niveau.exos) && niveau.exos.length > 0;

  // Niveau d'aide utilisé DANS cette session (remonté à chaque changement
  // de niveau car <Level> est recréé via key={cle}) : 0 aucune, 1 indice,
  // 2 solution → détermine les étoiles (3/2/1). On garde toujours le max.
  const aideRef = useRef(0);
  const debutRef = useRef(Date.now()); // pour le temps de la 1re réussite

  const [code, setCodeLocal] = useState(brouillon !== undefined ? brouillon : niveau.codeInitial);
  const [feedback, setFeedback] = useState({
    type: 'info',
    html: 'Lis la leçon, écris ton code, puis clique sur <b>▶ Exécuter</b> (ou Ctrl+Entrée).',
  });
  const [logs, setLogs] = useState([]);
  const [run, setRun] = useState(null); // { id, actions, resultat } → joué par <Pond>
  const [enAnimation, setEnAnimation] = useState(false);
  const [ligneErreur, setLigneErreur] = useState(null); // ligne surlignée dans l'éditeur
  const [confettis, setConfettis] = useState(false); // 🎉 première réussite du dernier niveau du monde
  const confettisTimer = useRef(null);
  useEffect(() => () => clearTimeout(confettisTimer.current), []);

  // Étape courante (niveau enrichi) et bouton « passer au puzzle ».
  // On démarre sur le puzzle si le niveau est déjà réussi (pas de re-gating).
  const [section, setSection] = useState(niveauFait ? 'puzzle' : 'comprendre');
  const [passer, setPasser] = useState(false);

  const setCode = useCallback(
    nouveau => {
      setCodeLocal(nouveau);
      dispatch({ type: 'BROUILLON', cle, code: nouveau });
    },
    [cle, dispatch],
  );

  async function executer() {
    if (enAnimation) return;
    setLigneErreur(null); // repart neutre : la même ligne peut refauter
    const resultat = await executerNiveau(niveau, code, theme);
    setLogs(resultat.logs);
    if (resultat.statut !== 'succes' && resultat.actions.length === 0) {
      // Le code n'a pas pu s'exécuter (erreur ou règle non respectée) : pas d'animation.
      dispatch({ type: 'ECHEC' });
      setFeedback({ type: 'erreur', html: resultat.message });
      if (resultat.statut === 'erreur') setLigneErreur(resultat.ligne || null);
      return;
    }
    setEnAnimation(true);
    const nom = theme.nom.charAt(0).toUpperCase() + theme.nom.slice(1);
    setFeedback({ type: 'info', html: `${theme.emoji} ${nom} exécute ton code…` });
    setRun({ id: Date.now(), actions: resultat.actions, resultat });
  }

  function finAnimation() {
    setEnAnimation(false);
    const { resultat } = run;
    if (resultat.statut === 'succes') {
      const etoiles = aideRef.current === 0 ? 3 : aideRef.current === 1 ? 2 : 1;
      const lignes = compterLignes(code);
      // Défi ⚡ : réussir aussi concis que la référence, MAIS en autonomie —
      // avoir consulté la solution (aide 2) ne compte pas ; un simple indice, si.
      const defi = seuilDefi != null && lignes <= seuilDefi && aideRef.current < 2;
      const tempsMs = Date.now() - debutRef.current;
      dispatch({ type: 'REUSSI', etoiles, lignes, code, tempsMs, defi });

      // Confettis discrets : première fois qu'on boucle le dernier niveau
      // du monde (décoration pure, jamais si animations réduites).
      if (niveauIdx === monde.niveaux.length - 1 && !niveauFait && !prefereReduit()) {
        setConfettis(true);
        confettisTimer.current = setTimeout(() => setConfettis(false), 2600);
      }

      const bravo = niveau.bravo ? niveau.bravo(resultat.vars) : '🎉 Bravo ! Niveau réussi !';
      const etoilesHtml =
        `<div class="feedback-etoiles" title="${etoiles} étoile${etoiles > 1 ? 's' : ''} sur 3">` +
        '⭐'.repeat(etoiles) +
        '<span class="etoile-vide">' +
        '☆'.repeat(3 - etoiles) +
        '</span></div>';
      const conseil =
        etoiles === 3
          ? ''
          : `<div class="feedback-conseil">${
              aideRef.current === 1
                ? 'Indice utilisé. Rejoue sans aide pour décrocher les ⭐⭐⭐ !'
                : "Solution consultée. Reviens plus tard et réussis en autonomie pour plus d'étoiles !"
            }</div>`;
      const defiHtml =
        defi && !defiFait
          ? `<div class="feedback-conseil">⚡ Défi éclair réussi : ${lignes} ligne${lignes > 1 ? 's' : ''} (≤ ${seuilDefi}) !</div>`
          : '';
      setFeedback({
        type: 'succes',
        html: etoilesHtml + bravo + conseil + defiHtml,
        suivant: true,
      });
    } else {
      dispatch({ type: 'ECHEC' });
      setFeedback({ type: 'erreur', html: resultat.message });
    }
  }

  function reinitialiser() {
    if (enAnimation) return;
    setCodeLocal(niveau.codeInitial);
    dispatch({ type: 'REINIT_BROUILLON', cle });
    setRun(null);
    setLogs([]);
    setFeedback({ type: 'info', html: 'Code réinitialisé. À toi de jouer !' });
  }

  function montrerIndice() {
    aideRef.current = Math.max(aideRef.current, 1); // au mieux ⭐⭐ désormais
    setFeedback({ type: 'indice', html: '💡 <b>Indice :</b> ' + niveau.indice });
  }

  function montrerSolution() {
    aideRef.current = Math.max(aideRef.current, 2); // au mieux ⭐ désormais
    setFeedback({
      type: 'indice',
      html: '🔑 Voici la solution — lis-la bien pour la comprendre :',
      solution: niveau.solution,
    });
  }

  function copierSolution() {
    aideRef.current = Math.max(aideRef.current, 2);
    setCode(niveau.solution);
    setFeedback({
      type: 'info',
      html: 'Solution copiée ! Clique sur ▶ Exécuter pour la voir en action.',
    });
  }

  function suivant() {
    const p = prochainNiveau(mondeIdx, niveauIdx);
    if (p) {
      dispatch({ type: 'CHOISIR', mondeIdx: p.mondeIdx, niveauIdx: p.niveauIdx });
    } else {
      setFeedback({
        type: 'succes',
        html:
          '🏆 <b>Félicitations !</b> Tu as terminé tous les niveaux de cette piste !<br>' +
          "Ouvre la carte des <b>Niveaux</b> pour explorer l'autre piste. 🐸✨",
      });
    }
  }

  // Zone éditeur (défi + éditeur + contrôles) et zone étang (rendu +
  // console + feedback) : réutilisées par le rendu classique ET le puzzle.
  const colonneEditeur = (
    <div className="carte carte-editeur">
      {etoile > 0 && seuilDefi != null && !defiFait && (
        <div className="defi-propose" role="note">
          ⚡ <b>Défi éclair :</b> refais ce niveau en{' '}
          <b>
            {seuilDefi} ligne{seuilDefi > 1 ? 's' : ''} ou moins
          </b>{' '}
          (sans regarder la solution) pour décrocher le badge éclair.
        </div>
      )}
      <CodeEditor
        code={code}
        onChange={setCode}
        onExecuter={executer}
        fichier={fichier}
        ligneErreur={ligneErreur}
      />
      <Controls
        onExecuter={executer}
        onReinitialiser={reinitialiser}
        onIndice={montrerIndice}
        onSolution={montrerSolution}
        solutionVisible={nbEchecs >= 3}
        desactive={enAnimation}
      />
      <p className="astuce-clavier">
        Astuce : <kbd>Ctrl</kbd> + <kbd>Entrée</kbd> exécute ton code directement.
      </p>
    </div>
  );

  const colonneEtang = (
    <div className="colonne-etang">
      <div className="carte">
        <h2>L'étang</h2>
        <Pond etang={etangAffiche(niveau)} run={run} onFin={finAnimation} theme={theme} />
        <div className="console console-etang" aria-label="Console" role="log">
          {logs.length === 0 ? (
            <span className="console-vide">Les console.log(...) de ton code s'affichent ici.</span>
          ) : (
            logs.join('\n')
          )}
        </div>
        <Feedback feedback={feedback} onSuivant={suivant} onCopierSolution={copierSolution} />
      </div>
      {confettis && <Confettis />}
    </div>
  );

  // Le puzzle : trois zones côte à côte (leçon | éditeur | étang + console),
  // redimensionnables sur grand écran. `vueLecon` vaut 'complete' (niveau
  // classique : leçon + objectif) ou 'objectif' (niveau enrichi : la leçon
  // a déjà sa propre section, seul l'objectif est rappelé).
  function vuePuzzle(vueLecon) {
    return (
      <TroisZones
        lecon={<Lesson monde={monde} niveau={niveau} numero={niveauIdx + 1} vue={vueLecon} />}
        editeur={colonneEditeur}
        etang={colonneEtang}
      />
    );
  }

  if (!enrichi) return vuePuzzle('complete');

  // ---------- Niveau enrichi : module d'entraînement à sections ----------
  const sections = [
    { id: 'comprendre', emoji: '📖', label: 'Comprendre' },
    ...(niveau.decortiquer ? [{ id: 'decortiquer', emoji: '🔬', label: 'Décortiquer' }] : []),
    { id: 'entrainer', emoji: '🎯', label: "S'entraîner" },
    { id: 'puzzle', emoji: '🏆', label: 'Puzzle' },
  ];
  const tousExosReussis = niveau.exos.every((_, i) => exosFaits[i]);
  const puzzleDebloque = niveauFait || tousExosReussis || passer;

  function allerPuzzle() {
    setPasser(true);
    setSection('puzzle');
  }

  return (
    <div className="niveau-enrichi">
      <div className="sections-barre">
        <Sections
          sections={sections}
          courant={section}
          onChoisir={setSection}
          puzzleDebloque={puzzleDebloque}
        />
        {!puzzleDebloque && section !== 'puzzle' && (
          <button
            className="btn btn-sec sauter-puzzle"
            title="Aller directement au puzzle (sans les bonus d'entraînement)"
            onClick={allerPuzzle}
          >
            Passer au puzzle →
          </button>
        )}
      </div>

      {section === 'comprendre' && (
        <main className="niveau niveau-section">
          <section className="section-large">
            <Lesson monde={monde} niveau={niveau} numero={niveauIdx + 1} vue="lecon" />
            <div className="section-suite">
              <button className="btn btn-executer" onClick={() => setSection(sections[1].id)}>
                {sections[1].emoji} Continuer vers « {sections[1].label} » →
              </button>
            </div>
          </section>
        </main>
      )}

      {section === 'decortiquer' && (
        <main className="niveau niveau-section">
          <section className="section-large">
            <Decortiquer blocs={niveau.decortiquer} />
            <div className="section-suite">
              <button className="btn btn-executer" onClick={() => setSection('entrainer')}>
                🎯 Passer à l'entraînement →
              </button>
            </div>
          </section>
        </main>
      )}

      {section === 'entrainer' && (
        <main className="niveau niveau-section">
          <section className="section-large">
            <Exercices
              exos={niveau.exos}
              exosFaits={exosFaits}
              cle={cle}
              dispatch={dispatch}
              onPuzzle={allerPuzzle}
              puzzleDebloque={puzzleDebloque}
            />
          </section>
        </main>
      )}

      {section === 'puzzle' && vuePuzzle('objectif')}
    </div>
  );
}
