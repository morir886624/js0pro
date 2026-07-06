// Navigation entre les sections d'un niveau enrichi (onglets).
// Le puzzle reste verrouillé (🔒) tant que l'entraînement n'est pas terminé,
// sauf si le joueur a cliqué « passer au puzzle » ou a déjà réussi le niveau.
export default function Sections({ sections, courant, onChoisir, puzzleDebloque }){
  return (
    <div className="sections-nav" role="tablist" aria-label="Étapes du niveau">
      {sections.map((s, i) => {
        const verrou = s.id === 'puzzle' && !puzzleDebloque;
        const actif = s.id === courant;
        return (
          <button
            key={s.id}
            role="tab"
            aria-selected={actif}
            disabled={verrou}
            title={verrou ? "Termine l'entraînement pour débloquer le puzzle" : s.label}
            className={'section-onglet' + (actif ? ' actif' : '') + (verrou ? ' verrou' : '')}
            onClick={() => onChoisir(s.id)}
          >
            <span className="section-numero">{i + 1}</span>
            <span className="section-emoji" aria-hidden="true">{verrou ? '🔒' : s.emoji}</span>
            <span className="section-label">{s.label}</span>
          </button>
        );
      })}
    </div>
  );
}
