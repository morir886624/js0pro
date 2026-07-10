import { useEffect, useRef } from 'react';
import { EditorState, Compartment, StateEffect, StateField } from '@codemirror/state';
import {
  EditorView,
  keymap,
  lineNumbers,
  drawSelection,
  highlightActiveLine,
  highlightActiveLineGutter,
  Decoration,
} from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { indentOnInput, bracketMatching, syntaxHighlighting } from '@codemirror/language';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { javascript } from '@codemirror/lang-javascript';
import { classHighlighter } from '@lezer/highlight';

// Surlignage de la ligne en erreur (feedback d'exécution). Le surlignage
// disparaît dès que le joueur modifie son code : l'information de ligne
// ne serait plus fiable après la frappe.
const poserLigneErreur = StateEffect.define();
const decoLigneErreur = Decoration.line({ class: 'cm-ligne-erreur' });
const champLigneErreur = StateField.define({
  create: () => Decoration.none,
  update(deco, tr) {
    if (tr.docChanged) deco = Decoration.none;
    for (const e of tr.effects) {
      if (e.is(poserLigneErreur)) {
        deco =
          e.value != null && e.value >= 1 && e.value <= tr.state.doc.lines
            ? Decoration.set([decoLigneErreur.range(tr.state.doc.line(e.value).from)])
            : Decoration.none;
      }
    }
    return deco;
  },
  provide: champ => EditorView.decorations.from(champ),
});

// Enveloppe React de CodeMirror 6, partagée par l'éditeur principal
// (CodeEditor) et les micro-exercices (Exercices). Toute l'apparence vient
// de styles.css (.cm-editor et classes tok-* de classHighlighter) : les
// couleurs suivent donc automatiquement le thème clair / sombre.
//
// Props :
//   code        : contenu (composant contrôlé)
//   onChange    : appelé à chaque frappe avec le nouveau contenu
//   onExecuter  : appelé sur Ctrl/Cmd+Entrée (facultatif)
//   lectureSeule: fige l'éditeur (exercice déjà réussi)
//   lignes      : affiche la gouttière des numéros de ligne (défaut true)
//   ligneErreur : numéro (1-based) de la ligne à surligner en rouge, ou null
//   ariaLabel   : label d'accessibilité du champ d'édition
export default function EditeurCM({
  code,
  onChange,
  onExecuter,
  lectureSeule = false,
  lignes = true,
  ligneErreur = null,
  ariaLabel = 'Éditeur de code JavaScript',
}) {
  const conteneurRef = useRef(null);
  const vueRef = useRef(null);
  // Rappels stockés dans des refs : les extensions CodeMirror sont créées
  // une seule fois, mais doivent toujours appeler la dernière version.
  const surChangeRef = useRef(onChange);
  const surExecuterRef = useRef(onExecuter);
  surChangeRef.current = onChange;
  surExecuterRef.current = onExecuter;
  const lectureRef = useRef(new Compartment());

  useEffect(() => {
    const executer = () => {
      if (surExecuterRef.current) surExecuterRef.current();
      return true;
    };
    const etat = EditorState.create({
      doc: code,
      extensions: [
        // Notre raccourci d'abord : il doit gagner sur le Mod-Enter
        // (ligne vide) du jeu de raccourcis par défaut.
        keymap.of([{ key: 'Mod-Enter', run: executer }]),
        lignes ? lineNumbers() : [],
        history(),
        drawSelection(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        highlightActiveLine(),
        lignes ? highlightActiveLineGutter() : [],
        javascript(),
        syntaxHighlighting(classHighlighter),
        champLigneErreur,
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
        EditorState.tabSize.of(2),
        EditorView.contentAttributes.of({ 'aria-label': ariaLabel }),
        EditorView.updateListener.of(maj => {
          if (maj.docChanged) surChangeRef.current(maj.state.doc.toString());
        }),
        lectureRef.current.of([
          EditorState.readOnly.of(lectureSeule),
          EditorView.editable.of(!lectureSeule),
        ]),
      ],
    });
    const vue = new EditorView({ state: etat, parent: conteneurRef.current });
    vueRef.current = vue;
    return () => {
      vue.destroy();
      vueRef.current = null;
    };
    // Création unique : code/lectureSeule sont synchronisés par les effets suivants.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Le parent a changé `code` de l'extérieur (réinitialisation, solution
  // recopiée, changement d'exercice) : on aligne le document de l'éditeur.
  useEffect(() => {
    const vue = vueRef.current;
    if (!vue) return;
    const courant = vue.state.doc.toString();
    if (code !== courant) {
      vue.dispatch({ changes: { from: 0, to: courant.length, insert: code } });
    }
  }, [code]);

  useEffect(() => {
    const vue = vueRef.current;
    if (!vue) return;
    vue.dispatch({
      effects: lectureRef.current.reconfigure([
        EditorState.readOnly.of(lectureSeule),
        EditorView.editable.of(!lectureSeule),
      ]),
    });
  }, [lectureSeule]);

  useEffect(() => {
    const vue = vueRef.current;
    if (!vue) return;
    vue.dispatch({ effects: poserLigneErreur.of(ligneErreur) });
  }, [ligneErreur]);

  return <div className="editeur-cm" ref={conteneurRef} />;
}
