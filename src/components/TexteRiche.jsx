import { forwardRef } from 'react';

// ⚠️ SEUL composant du projet autorisé à injecter du HTML brut
// (dangerouslySetInnerHTML). Toute autre injection est interdite : centraliser
// ici garantit un unique point d'audit.
//
// RÈGLE DE SÉCURITÉ — la prop `html` ne doit contenir QUE du HTML de confiance :
//   • soit du contenu pédagogique rédigé par nous (leçons, objectifs, énoncés) ;
//   • soit du HTML dont TOUT fragment issu du joueur a été passé par echapper()
//     AVANT concaténation.
// En pratique le contenu joueur est échappé à la source, jamais ici :
//   - messages du moteur : executerNiveau enveloppe déjà tout dans echapper()
//     (voir engine.js) — c'est ce texte qui arrive via feedback.html ;
//   - bravo(v) : les valeurs du joueur passent par echapper() (voir levels) ;
//   - coloration syntaxique de l'éditeur : gérée par CodeMirror (EditeurCM),
//     qui ne passe pas par ce composant.
// Ne JAMAIS passer à `html` une chaîne contenant du texte joueur brut. Pour du
// texte simple, ne pas utiliser ce composant : un enfant React ({valeur}) est
// échappé automatiquement.
//
// `as` choisit la balise (div par défaut) ; la ref et les autres props (className,
// aria-*, événements…) sont transmises telles quelles à l'élément rendu.
const TexteRiche = forwardRef(function TexteRiche({ html, as: Balise = 'div', ...props }, ref) {
  return <Balise ref={ref} {...props} dangerouslySetInnerHTML={{ __html: html }} />;
});

export default TexteRiche;
