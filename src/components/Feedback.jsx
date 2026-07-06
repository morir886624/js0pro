export default function Feedback({ feedback, onSuivant, onCopierSolution }){
  return (
    <div className={'feedback ' + feedback.type}>
      <div dangerouslySetInnerHTML={{ __html: feedback.html }} />
      {feedback.solution && (
        <>
          <pre>{feedback.solution}</pre>
          <button className="btn btn-sec" onClick={onCopierSolution}>
            📋 Recopier dans l'éditeur
          </button>
        </>
      )}
      {feedback.suivant && (
        <button className="btn btn-suivant" onClick={onSuivant}>
          Niveau suivant →
        </button>
      )}
    </div>
  );
}
