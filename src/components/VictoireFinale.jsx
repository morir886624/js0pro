import { MONDES, mondesDePiste, cleNiveau } from '../levels.js';

// Écran de victoire de la piste JavaScript : récap des 8 concepts
// maîtrisés (un par monde) + total d'étoiles + certificat rigolo.
// S'affiche une seule fois, quand tous les niveaux JS ont été réussis
// (voir App.jsx). `etoiles` et `defis` viennent de la sauvegarde.
export default function VictoireFinale({ etoiles = {}, defis = {}, onFermer }){
  const mondes = mondesDePiste('js');
  const mascottes = mondes.map(m => m.mascotte.emoji).join(' ');

  // Total d'étoiles de la piste JS (max = 3 par niveau) et badges défi ⚡.
  let etTotal = 0, etMax = 0, defiTotal = 0;
  mondes.forEach(m => {
    const mi = MONDES.indexOf(m);
    m.niveaux.forEach((_, ni) => {
      const c = cleNiveau(mi, ni);
      etTotal += etoiles[c] || 0;
      etMax += 3;
      if (defis[c]) defiTotal++;
    });
  });
  const parfait = etTotal === etMax;

  return (
    <div className="overlay" onClick={onFermer}>
      <div
        className="panneau-victoire"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-label="Victoire : piste JavaScript terminée"
      >
        <div className="victoire-trophee" aria-hidden="true">🏆</div>
        <h2>Maître de l'Étang JS</h2>
        <p className="victoire-soustitre">
          Tu as traversé les 8 mondes et dompté chaque mascotte. Bravo, champion !
        </p>

        <div className="victoire-score">
          <span className="victoire-etoiles">⭐ <b>{etTotal}</b> / {etMax}</span>
          {defiTotal > 0 && <span className="victoire-defis">⚡ <b>{defiTotal}</b></span>}
          {parfait && <span className="victoire-parfait">Sans-faute&nbsp;! 🌟</span>}
        </div>

        <div className="victoire-recap">
          {mondes.map((m, i) => (
            <div className="recap-item" key={m.id}>
              <span className="recap-emoji" aria-hidden="true">{m.emoji}</span>
              <div className="recap-texte">
                <b>{i + 1}. {m.nom}</b>
                <span>{m.description}</span>
              </div>
              <span className="recap-check" aria-hidden="true">✓</span>
            </div>
          ))}
        </div>

        <div className="certificat">
          <span className="certificat-sceau" aria-hidden="true">📜</span>
          <p>
            Ce certificat atteste que son porteur a appris le JavaScript par la
            pratique, des <b>variables</b> aux <b>classes</b> et à <b>async/await</b>,
            et règne désormais sans partage sur l'étang. {mascottes}
          </p>
        </div>

        <button className="btn btn-suivant" onClick={onFermer}>
          Continuer l'aventure →
        </button>
      </div>
    </div>
  );
}
