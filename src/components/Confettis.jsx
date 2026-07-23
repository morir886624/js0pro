// Pluie de confettis discrète (fin de monde) : purement décorative,
// en CSS seul, masquée aux lecteurs d'écran. Le parent monte/démonte le
// composant ; chaque brin reçoit position, teinte et cadence variées
// (dérivées de son index : rendu stable, pas de Math.random).
const TEINTES = ['#059669', '#6d5bd0', '#f79009', '#3b82d6', '#f97066'];

export default function Confettis() {
  const brins = Array.from({ length: 18 }, (_, i) => ({
    left: `${(i + 0.5) * (100 / 18)}%`,
    background: TEINTES[i % TEINTES.length],
    animationDelay: `${(i % 5) * 0.12}s`,
    animationDuration: `${1.3 + (i % 4) * 0.25}s`,
  }));
  return (
    <div className="confettis" aria-hidden="true">
      {brins.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  );
}
