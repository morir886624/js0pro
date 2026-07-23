import { numeroDuMonde, nomPiste } from '../levels.js';
import TexteRiche from './TexteRiche.jsx';

// Fiche MÉMO du monde : l'antisèche consultable à tout moment depuis
// l'en-tête. Résume la syntaxe et les idées clés du monde courant —
// consulter le mémo n'est jamais pénalisé (contrairement à la solution).
// `monde.memo` est du HTML de confiance rédigé par nous (comme `lecon`).
export default function Memo({ monde, onFermer }) {
  return (
    <div
      className="overlay"
      onClick={e => {
        if (e.target === e.currentTarget) onFermer();
      }}
    >
      <div
        className="panneau-memo"
        role="dialog"
        aria-label={`Mémo — ${nomPiste(monde.piste)}, monde ${numeroDuMonde(monde)}`}
      >
        <h2>
          📋 Mémo — {monde.nom} {monde.emoji}
        </h2>
        <TexteRiche className="memo-contenu" html={monde.memo} />
        <div className="actions-panneau">
          <button className="btn btn-executer" onClick={onFermer} autoFocus>
            OK, compris !
          </button>
        </div>
      </div>
    </div>
  );
}
