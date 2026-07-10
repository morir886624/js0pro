import { themeDuMonde, numeroDuMonde, nomPiste } from '../levels.js';

// Écran de transition affiché à la première entrée dans un monde :
// il présente la mascotte et son pouvoir.
export default function IntroMonde({ monde, onFermer }) {
  const m = themeDuMonde(monde);
  const numero = numeroDuMonde(monde);
  return (
    <div className="overlay">
      <div
        className="panneau-intro"
        role="dialog"
        aria-label={nomPiste(monde.piste) + ' — Monde ' + numero}
      >
        <div className="intro-emoji" role="img" aria-label={m.nom}>
          {m.emoji}
        </div>
        <h2>
          Monde {numero} — {monde.nom} {monde.emoji}
        </h2>
        <p className="intro-perso">
          Ton nouveau compagnon : <b>{m.nom}</b>
          {m.verbe && (
            <>
              {' '}
              — sa commande : <code>{m.verbe}</code>
            </>
          )}
        </p>
        <p className="intro-pouvoir">{m.pouvoir}</p>
        <button className="btn btn-executer" onClick={onFermer} autoFocus>
          C'est parti !
        </button>
      </div>
    </div>
  );
}
