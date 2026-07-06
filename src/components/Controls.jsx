export default function Controls({ onExecuter, onReinitialiser, onIndice, onSolution, solutionVisible, desactive }){
  return (
    <div className="controls">
      <button className="btn btn-executer" onClick={onExecuter} disabled={desactive}>
        ▶ Exécuter
      </button>
      <button className="btn btn-sec" onClick={onReinitialiser} disabled={desactive}>
        ↺ Réinitialiser
      </button>
      <button className="btn btn-sec" onClick={onIndice}>
        💡 Indice
      </button>
      {solutionVisible && (
        <button className="btn btn-solution" onClick={onSolution}>
          🔑 Solution
        </button>
      )}
    </div>
  );
}
