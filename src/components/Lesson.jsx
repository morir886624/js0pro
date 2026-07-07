import { numeroDuMonde, nomPiste } from '../levels.js';
import TexteRiche from './TexteRiche.jsx';

// `vue` : 'complete' (défaut) rend leçon + objectif ; 'lecon' rend la
// section « Comprendre » seule ; 'objectif' rend l'objectif seul (au-dessus
// de l'éditeur, dans un niveau enrichi où la leçon a sa propre section).
export default function Lesson({ monde, niveau, numero, vue = 'complete' }) {
  const multiScenarios = niveau.scenarios && niveau.scenarios.length > 1;
  const objectif = (
    <div className="objectif">
      <TexteRiche html={'🎯 <b>Objectif :</b> ' + niveau.objectif} />
      {multiScenarios && (
        <div className="test-note">
          🧪 Ton code sera testé dans {niveau.scenarios.length} situations différentes — il doit
          fonctionner dans toutes !
        </div>
      )}
    </div>
  );

  if (vue === 'objectif') return objectif;

  return (
    <div className="carte">
      <div className="fil">
        {monde.mascotte.emoji} {nomPiste(monde.piste)} · Monde {numeroDuMonde(monde)} · {monde.nom}{' '}
        — Niveau {numero} / {monde.niveaux.length}
      </div>
      <h2 className="titre-niveau">{niveau.titre}</h2>
      <TexteRiche className="lecon" html={niveau.lecon} />
      {vue === 'complete' && objectif}
    </div>
  );
}
