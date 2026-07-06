import { MONDES, PISTES, cleNiveau, numeroDuMonde } from '../levels.js';

// Vue d'ensemble de la progression : complétion globale, total d'étoiles,
// et le détail par monde (niveaux réussis, étoiles X/max, défis ⚡).
// Les maxima d'étoiles sont calculés (3 × nombre de niveaux du monde),
// car les mondes n'ont pas tous le même nombre de niveaux.
export default function Progression({ faits, etoiles = {}, defis = {}, dispatch }){
  let gTotal = 0, gFaits = 0, gEt = 0, gEtMax = 0, gDefis = 0;

  const donnees = MONDES.map((monde, mi) => {
    let done = 0, et = 0, def = 0;
    const n = monde.niveaux.length;
    monde.niveaux.forEach((_, ni) => {
      const c = cleNiveau(mi, ni);
      if (faits.has(c)) done++;
      et += etoiles[c] || 0;
      if (defis[c]) def++;
    });
    gTotal += n; gFaits += done; gEt += et; gEtMax += n * 3; gDefis += def;
    return { monde, mi, n, done, et, etMax: n * 3, def };
  });

  const pct = gTotal ? Math.round((gFaits / gTotal) * 100) : 0;

  return (
    <div className="overlay" onClick={e => { if (e.target === e.currentTarget) dispatch({ type: 'FERMER_PROGRESSION' }); }}>
      <div className="panneau-progression" role="dialog" aria-label="Ma progression">
        <h2>📊 Ma progression</h2>

        <div className="prog-resume">
          <div className="prog-jauge">
            <div className="prog-jauge-remplie" style={{ width: pct + '%' }} />
            <span className="prog-jauge-texte">{pct}% terminé</span>
          </div>
          <div className="prog-chiffres">
            <span><b>{gFaits}</b>/{gTotal} niveaux</span>
            <span>⭐ <b>{gEt}</b>/{gEtMax}</span>
            <span>⚡ <b>{gDefis}</b></span>
          </div>
        </div>

        {PISTES.map(piste => (
          <div key={piste.id} className="section-piste">
            <h3 className="titre-piste">Piste {piste.nom}</h3>
            {donnees.filter(d => d.monde.piste === piste.id).map(({ monde, n, done, et, etMax, def }) => {
              const complet = done === n;
              return (
                <div key={monde.id} className={'prog-monde' + (complet ? ' complet' : '')}>
                  <span className="prog-emoji" aria-hidden="true">{monde.mascotte.emoji}</span>
                  <div className="prog-monde-corps">
                    <div className="prog-monde-tete">
                      <b>Monde {numeroDuMonde(monde)} — {monde.nom} {monde.emoji}</b>
                      <span className="prog-monde-compte">{done}/{n}{complet ? ' ✓' : ''}</span>
                    </div>
                    <div className="prog-mini-jauge">
                      <div className="prog-mini-remplie" style={{ width: (done / n * 100) + '%' }} />
                    </div>
                    <div className="prog-monde-bas">
                      <span className="prog-etoiles">⭐ <b>{et}</b>/{etMax}</span>
                      {def > 0 && <span className="prog-defi">⚡ {def}</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        <div className="actions-panneau">
          <button className="btn btn-sec" onClick={() => dispatch({ type: 'FERMER_PROGRESSION' })}>
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
