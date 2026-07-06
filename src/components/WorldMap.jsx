import { MONDES, PISTES, cleNiveau, estDebloque, numeroDuMonde, badgeExos } from '../levels.js';

export default function WorldMap({ mondeIdx, niveauIdx, faits, etoiles = {}, defis = {}, exos = {}, dispatch, onReinitialiser }){
  return (
    <div className="overlay" onClick={e => { if (e.target === e.currentTarget) dispatch({ type: 'FERMER_CARTE' }); }}>
      <div className="panneau-niveaux" role="dialog" aria-label="Choix du niveau">
        <h2>🗺️ Choisis ton niveau</h2>
        {PISTES.map(piste => (
          <div key={piste.id} className="section-piste">
            <h3 className="titre-piste">Piste {piste.nom}</h3>
            {MONDES.map((monde, mi) => monde.piste === piste.id && (
              <div key={monde.id} className={'ligne-monde' + (monde.verrouille ? ' verrouille' : '')}>
                <div className="entete-monde">
                  <b>{monde.mascotte.emoji} Monde {numeroDuMonde(monde)} — {monde.nom} {monde.emoji}</b>
                  <span className="desc-monde">{monde.description}</span>
                </div>
                <div className="puces">
                  {monde.verrouille ? (
                    <span className="bientot">🔒 Bientôt — avec {monde.mascotte.nom} {monde.mascotte.emoji}</span>
                  ) : (
                    monde.niveaux.map((niveau, ni) => {
                      const cleN = cleNiveau(mi, ni);
                      const fait = faits.has(cleN);
                      const debloque = estDebloque(mi, ni, faits);
                      const et = etoiles[cleN] || 0;
                      const defi = !!defis[cleN];
                      const badge = badgeExos(niveau, exos[cleN]);
                      return (
                        <div className="puce-bloc" key={ni}>
                          <button
                            className={
                              'puce' + (fait ? ' fait' : '') +
                              (mi === mondeIdx && ni === niveauIdx ? ' courant' : '')
                            }
                            disabled={!debloque}
                            title={debloque ? niveau.titre : 'Termine le niveau précédent pour débloquer'}
                            onClick={() => dispatch({ type: 'CHOISIR', mondeIdx: mi, niveauIdx: ni })}
                          >
                            {fait ? '✓' : debloque ? ni + 1 : '🔒'}
                          </button>
                          <span className="puce-etoiles" aria-hidden="true">
                            {fait ? '⭐'.repeat(et) : ''}{defi ? '⚡' : ''}{badge ? '🎯' : ''}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
        <div className="actions-panneau">
          <button className="btn btn-sec" onClick={() => dispatch({ type: 'FERMER_CARTE' })}>
            Fermer
          </button>
          <button
            className="btn btn-sec btn-reinit"
            title="Efface la progression, les brouillons et les niveaux réussis"
            onClick={onReinitialiser}
          >
            🗑 Tout recommencer
          </button>
        </div>
      </div>
    </div>
  );
}
