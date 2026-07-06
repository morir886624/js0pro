import { echapper } from '../engine.js';

// Section « 🔬 Décortiquer » : des mini-exemples annotés, en lecture seule.
// Chaque bloc montre la valeur de chaque variable en commentaire — plusieurs
// angles du même concept, sans rien à écrire.
export default function Decortiquer({ blocs }){
  return (
    <div className="carte section-carte">
      <h2 className="titre-niveau">🔬 Décortiquons ensemble</h2>
      <p className="section-intro">
        Lis ces exemples ligne par ligne. Rien à écrire ici : observe ce que
        contient chaque variable, puis passe à l'entraînement. 👀
      </p>
      {blocs.map((bloc, i) => (
        <div className="decortic-bloc" key={i}>
          {bloc.titre && <div className="decortic-titre">{bloc.titre}</div>}
          <pre className="decortic-code"><code
            dangerouslySetInnerHTML={{ __html: echapper(bloc.code) }} /></pre>
        </div>
      ))}
    </div>
  );
}
