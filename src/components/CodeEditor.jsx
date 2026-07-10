import EditeurCM from './EditeurCM.jsx';

// Éditeur principal du puzzle : le chrome (barre de fenêtre, nom de
// fichier) autour de CodeMirror 6 (coloration, numéros de ligne,
// indentation automatique, auto-fermeture des parenthèses/accolades).
export default function CodeEditor({
  code,
  onChange,
  onExecuter,
  fichier = 'grenouille.js',
  ligneErreur = null,
}) {
  return (
    <div className="editeur">
      <div className="barre-editeur">
        <span className="pastille" style={{ background: '#ff5f57' }} />
        <span className="pastille" style={{ background: '#febc2e' }} />
        <span className="pastille" style={{ background: '#28c840' }} />
        <span className="titre-fichier">{fichier}</span>
      </div>
      <div className="editeur-corps">
        <EditeurCM
          code={code}
          onChange={onChange}
          onExecuter={onExecuter}
          ligneErreur={ligneErreur}
        />
      </div>
    </div>
  );
}
