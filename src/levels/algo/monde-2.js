// Monde 2 (piste algo). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, grenouille } from '../_helpers.js';

export default {
  id: 10,
  piste: 'algo',
  nom: 'Les accumulateurs',
  emoji: '➕',
  description: 'compteurs, sommes, moyenne, maximum',
  mascotte: grenouille(
    'Compter, additionner, trouver le plus grand… La grenouille accumule les résultats case après case dans une variable-tirelire.',
  ),
  niveaux: [
    {
      titre: 'Le compteur',
      lecon: `📖 Pour <b>compter</b>, on utilise un <b>accumulateur</b> : une variable qui démarre à 0
      et qu'on augmente à chaque fois qu'on rencontre ce qu'on cherche :
      <code>let compteur = 0;</code> … puis dans une boucle :
      <code>if (condition) { compteur = compteur + 1; }</code>`,
      objectif: `Le tableau <code>cases</code> décrit l'étang : chaque élément vaut <code>"mouche"</code> ou <code>"vide"</code>.
      Compte les mouches dans <code>compteur</code> — la vraie mouche attend sur la case de ce nombre !`,
      decortiquer: [
        {
          titre: 'Une variable-tirelire',
          code: `let compteur = 0;
for (const c of ["mouche", "vide", "mouche"]) {
  if (c === "mouche") compteur = compteur + 1;
}
// compteur vaut 2`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Un accumulateur qui <b>compte</b> démarre à… ?`,
          options: ['0', '1', 'le dernier élément'],
          bonne: 0,
          explication: 'On part de 0, puis on ajoute 1 à chaque élément trouvé.',
        },
        {
          type: 'completer',
          enonce: `Complète pour compter les nombres <b>&gt; 5</b> (attendu : 2).`,
          extract: ['compteur'],
          codeInitial:
            'let compteur = 0;\nfor (const n of [3, 8, 6, 2]) {\n  if (n > 5) compteur = compteur ___ 1;\n}',
          solution:
            'let compteur = 0;\nfor (const n of [3, 8, 6, 2]) {\n  if (n > 5) compteur = compteur + 1;\n}',
          verifie: v => v.compteur === 2 || 'Ajoute 1 au compteur : compteur = compteur + 1.',
          indice: 'compteur = compteur + 1;',
        },
        {
          type: 'bug',
          enonce: `Le <code>+ 1</code> est <b>hors</b> du if : tout est compté. Remets-le dans le if.`,
          extract: ['compteur'],
          codeInitial:
            'let compteur = 0;\nfor (const c of ["a", "b", "a"]) {\n  if (c === "a") {\n  }\n  compteur = compteur + 1;\n}',
          solution:
            'let compteur = 0;\nfor (const c of ["a", "b", "a"]) {\n  if (c === "a") {\n    compteur = compteur + 1;\n  }\n}',
          verifie: v => v.compteur === 2 || 'Ne compte que les "a" : mets l\'incrément DANS le if.',
          indice: "Déplace compteur = compteur + 1; à l'intérieur des accolades du if.",
        },
        {
          type: 'ecrire',
          enonce: `Compte combien de <b>0</b> il y a dans <code>[0, 3, 0, 0, 5]</code> (→ 3).`,
          extract: ['compteur'],
          codeInitial: 'let compteur = 0;\n// compte les 0 de [0, 3, 0, 0, 5]\n',
          solution:
            'let compteur = 0;\nfor (const n of [0, 3, 0, 0, 5]) {\n  if (n === 0) compteur = compteur + 1;\n}',
          verifie: (v, code) =>
            (v.compteur === 3 && /\bfor\b/.test(code)) || 'Il y a trois 0 dans le tableau.',
          indice: 'Parcours le tableau et fais +1 quand n === 0.',
        },
      ],
      codeInitial:
        '// Compte combien d\'éléments du tableau valent "mouche".\n\nlet compteur = 0;\n',
      indice:
        'Parcours le tableau avec for...of, et pour chaque élément égal à "mouche", fais compteur = compteur + 1.',
      solution:
        'let compteur = 0;\nfor (const c of cases) {\n  if (c === "mouche") {\n    compteur = compteur + 1;\n  }\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /\bif\b/, msg: 'Teste chaque élément avec un if !' },
      ],
      scenarios: [
        {
          label: '3 mouches dans le tableau',
          env: { cases: ['mouche', 'vide', 'mouche', 'mouche'] },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: '1 mouche dans le tableau',
          env: { cases: ['vide', 'mouche', 'vide'] },
          etang: etang(3, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['compteur'],
      after(v, sim, env) {
        const attendu = env.cases.filter(c => c === 'mouche').length;
        if (v.compteur !== attendu)
          return `Le tableau contient ${attendu} mouche(s), mais compteur vaut ${v.compteur}. N'oublie pas d'augmenter le compteur dans le if !`;
        allerA(sim, v.compteur, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le compte n'y est pas encore !";
      },
    },
    {
      titre: 'La somme',
      lecon: `📖 Même idée pour <b>additionner</b> : l'accumulateur démarre à 0
      et on lui <b>ajoute</b> chaque élément :
      <code>let somme = 0;</code>
      <code>for (const n of nombres) { somme += n; }</code>
      (<code>somme += n</code> est le raccourci de <code>somme = somme + n</code>.)`,
      objectif: `Le tableau <code>bonds</code> contient les longueurs des bonds prévus.
      Calcule leur <b>somme</b> : c'est la case exacte où la grenouille retombera — et où la mouche attend.`,
      decortiquer: [
        {
          titre: 'Accumuler une somme',
          code: `let somme = 0;
for (const n of [2, 3, 1]) {
  somme += n;   // raccourci de somme = somme + n
}
// somme vaut 6`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>somme += n</code> est le raccourci de… ?`,
          options: ['somme = n', 'somme = somme + n', 'somme + n'],
          bonne: 1,
          explication: '+= ajoute n à somme et range le résultat dans somme.',
        },
        {
          type: 'completer',
          enonce: `Complète le raccourci pour additionner (attendu : 15).`,
          extract: ['somme'],
          codeInitial: 'let somme = 0;\nfor (const n of [4, 5, 6]) {\n  somme ___ n;\n}',
          solution: 'let somme = 0;\nfor (const n of [4, 5, 6]) {\n  somme += n;\n}',
          verifie: v => v.somme === 15 || 'Ajoute chaque n : somme += n.',
          indice: 'Utilise += : somme += n;',
        },
        {
          type: 'bug',
          enonce: `La somme est <b>remise à zéro</b> à chaque tour : seul le dernier compte. Corrige.`,
          extract: ['somme'],
          codeInitial:
            'let somme = 0;\nfor (const n of [1, 2, 3]) {\n  somme = 0;\n  somme += n;\n}',
          solution: 'let somme = 0;\nfor (const n of [1, 2, 3]) {\n  somme += n;\n}',
          verifie: v =>
            v.somme === 6 || 'Enlève somme = 0; du corps : il efface le total à chaque tour.',
          indice: 'Supprime la ligne somme = 0; qui est DANS la boucle.',
        },
        {
          type: 'ecrire',
          enonce: `Additionne <code>[10, 20, 5]</code> dans <code>somme</code> (→ 35).`,
          extract: ['somme'],
          codeInitial: 'let somme = 0;\n// additionne [10, 20, 5]\n',
          solution: 'let somme = 0;\nfor (const n of [10, 20, 5]) {\n  somme += n;\n}',
          verifie: (v, code) => (v.somme === 35 && /\bfor\b/.test(code)) || '10 + 20 + 5 = 35.',
          indice: 'Parcours le tableau et fais somme += n.',
        },
      ],
      codeInitial: '// Additionne tous les éléments du tableau bonds.\n\nlet somme = 0;\n',
      indice: 'for (const b of bonds) { somme += b; }  — chaque élément est ajouté à la somme.',
      solution: 'let somme = 0;\nfor (const b of bonds) {\n  somme += b;\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /\+=|somme\s*=\s*somme\s*\+/, msg: 'Ajoute chaque élément à la somme : somme += b;' },
      ],
      scenarios: [
        {
          label: 'bonds vaut [2, 3, 1]',
          env: { bonds: [2, 3, 1] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
          ]),
        },
        {
          label: 'bonds vaut [1, 1]',
          env: { bonds: [1, 1] },
          etang: etang(4, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['somme'],
      after(v, sim, env) {
        const attendu = env.bonds.reduce((a, n) => a + n, 0);
        if (v.somme !== attendu)
          return `La somme des bonds vaut ${attendu}, mais somme vaut ${v.somme}.`;
        allerA(sim, v.somme, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La somme n'a pas mené la grenouille à la mouche.";
      },
    },
    {
      titre: 'La moyenne',
      lecon: `📖 La <b>moyenne</b> combine deux outils que tu connais :
      la <b>somme</b> de tous les éléments, divisée par leur <b>nombre</b> :
      <code>moyenne = somme / tableau.length</code>
      C'est l'algorithme derrière toutes les moyennes de notes ! 📝`,
      objectif: `Le tableau <code>notes</code> contient les notes de saut de la grenouille.
      Calcule la <b>moyenne</b> : la mouche du jury attend sur cette case.`,
      decortiquer: [
        {
          titre: 'Somme divisée par le nombre',
          code: `let notes = [4, 8, 6];
let somme = 0;
for (const n of notes) somme += n;   // 18
let moyenne = somme / notes.length;  // 18 / 3 = 6`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `La moyenne, c'est… ?`,
          options: ['la somme', "la somme divisée par le nombre d'éléments", 'le maximum'],
          bonne: 1,
          explication: "On additionne tout, puis on divise par combien il y a d'éléments.",
        },
        {
          type: 'completer',
          enonce: `Complète pour diviser par le <b>nombre d'éléments</b> (attendu : 4).`,
          extract: ['moyenne'],
          codeInitial: 'let t = [2, 4, 6];\nlet somme = 12;\nlet moyenne = somme / t.___;',
          solution: 'let t = [2, 4, 6];\nlet somme = 12;\nlet moyenne = somme / t.length;',
          verifie: v => v.moyenne === 4 || 'Divise par t.length (3) : 12 / 3 = 4.',
          indice: "Le nombre d'éléments, c'est t.length.",
        },
        {
          type: 'bug',
          enonce: `Le joueur divise par <b>3</b> en dur, mais le tableau a 4 éléments. Corrige.`,
          extract: ['moyenne'],
          codeInitial:
            'let notes = [3, 5, 4, 8];\nlet somme = 0;\nfor (const n of notes) somme += n;\nlet moyenne = somme / 3;',
          solution:
            'let notes = [3, 5, 4, 8];\nlet somme = 0;\nfor (const n of notes) somme += n;\nlet moyenne = somme / notes.length;',
          verifie: v => v.moyenne === 5 || 'Divise par notes.length (4), pas par 3 : 20 / 4 = 5.',
          indice: 'Remplace / 3 par / notes.length.',
        },
        {
          type: 'ecrire',
          enonce: `Calcule la <b>moyenne</b> de <code>[10, 20, 30]</code> dans <code>moyenne</code> (→ 20).`,
          extract: ['moyenne'],
          codeInitial: 'let notes = [10, 20, 30];\n// let moyenne = ...\n',
          solution:
            'let notes = [10, 20, 30];\nlet somme = 0;\nfor (const n of notes) somme += n;\nlet moyenne = somme / notes.length;',
          verifie: (v, code) =>
            (v.moyenne === 20 && /\.length/.test(code)) || '(10 + 20 + 30) / 3 = 20.',
          indice: 'Fais la somme, puis divise par notes.length.',
        },
      ],
      codeInitial:
        "// Calcule la moyenne : la somme divisée par le nombre d'éléments.\n\nlet moyenne = 0;\n",
      indice:
        "Fais d'abord la somme avec une boucle, puis divise : let moyenne = somme / notes.length;",
      solution:
        'let somme = 0;\nfor (const n of notes) {\n  somme += n;\n}\nlet moyenne = somme / notes.length;',
      requis: [
        { re: /\.length/, msg: "Divise par le nombre d'éléments : notes.length !" },
        { re: /\//, msg: 'La moyenne demande une division !' },
      ],
      scenarios: [
        {
          label: 'notes vaut [4, 8, 6]',
          env: { notes: [4, 8, 6] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
          ]),
        },
        {
          label: 'notes vaut [2, 4]',
          env: { notes: [2, 4] },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['moyenne'],
      after(v, sim, env) {
        const attendu = env.notes.reduce((a, n) => a + n, 0) / env.notes.length;
        if (v.moyenne !== attendu)
          return `La moyenne de [${env.notes.join(', ')}] vaut ${attendu}, mais moyenne vaut ${v.moyenne}.`;
        allerA(sim, v.moyenne, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La moyenne n'est pas encore la bonne !";
      },
    },
    {
      titre: 'Le maximum',
      lecon: `📖 Pour trouver le <b>plus grand élément</b>, l'accumulateur est un « record » :
      on part du premier élément, puis on compare chaque élément au record —
      s'il est plus grand, il devient le nouveau record :
      <code>let max = t[0];</code> … <code>if (n &gt; max) { max = n; }</code>`,
      objectif: `Le tableau <code>positions</code> contient des cases de l'étang.
      Trouve la <b>plus grande</b> avec une boucle et un if — sans <code>Math.max</code>, c'est toi l'algorithme !`,
      decortiquer: [
        {
          titre: 'Garder le record',
          code: `let t = [3, 7, 2];
let max = t[0];          // record de départ = 1er élément
for (const n of t) {
  if (n > max) max = n;  // bat le record
}
// max vaut 7`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Pour trouver le maximum, le « record » démarre à… ?`,
          options: ['0', 'le premier élément', 'le dernier élément'],
          bonne: 1,
          explication: 'Partir du 1er élément marche toujours, même avec des nombres négatifs.',
        },
        {
          type: 'completer',
          enonce: `Complète la comparaison pour garder le plus grand (attendu : 9).`,
          extract: ['max'],
          codeInitial:
            'let t = [4, 9, 1, 6];\nlet max = t[0];\nfor (const n of t) {\n  if (n ___ max) max = n;\n}',
          solution:
            'let t = [4, 9, 1, 6];\nlet max = t[0];\nfor (const n of t) {\n  if (n > max) max = n;\n}',
          verifie: v => v.max === 9 || "Garde n s'il est plus grand : if (n > max).",
          indice: 'Compare avec > : if (n > max).',
        },
        {
          type: 'bug',
          enonce: `Le record démarre à <b>0</b> : avec des nombres négatifs, ça échoue. Corrige.`,
          extract: ['max'],
          codeInitial:
            'let t = [-3, -7, -2];\nlet max = 0;\nfor (const n of t) {\n  if (n > max) max = n;\n}',
          solution:
            'let t = [-3, -7, -2];\nlet max = t[0];\nfor (const n of t) {\n  if (n > max) max = n;\n}',
          verifie: v =>
            v.max === -2 || 'Démarre le record à t[0] (pas 0) : le plus grand ici est -2.',
          indice: 'let max = t[0];',
        },
        {
          type: 'ecrire',
          enonce: `Trouve le <b>maximum</b> de <code>[5, 2, 9, 4]</code> dans <code>max</code> (→ 9).`,
          extract: ['max'],
          codeInitial: 'let t = [5, 2, 9, 4];\n// let max = ...\n',
          solution:
            'let t = [5, 2, 9, 4];\nlet max = t[0];\nfor (const n of t) {\n  if (n > max) max = n;\n}',
          verifie: (v, code) =>
            (v.max === 9 && /\bfor\b/.test(code) && /\bif\b/.test(code)) || 'Le plus grand est 9.',
          indice: 'Pars de t[0], puis if (n > max) max = n;',
        },
      ],
      codeInitial:
        '// Trouve la plus grande valeur du tableau positions,\n// avec une boucle et une comparaison.\n\nlet max = 0;\n',
      indice: 'let max = positions[0]; puis pour chaque p du tableau : if (p > max) { max = p; }',
      solution:
        'let max = positions[0];\nfor (const p of positions) {\n  if (p > max) {\n    max = p;\n  }\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /\bif\b/, msg: 'Compare chaque élément au record avec un if !' },
        { re: /[<>]/, msg: 'Il faut une comparaison avec < ou > !' },
      ],
      scenarios: [
        {
          label: 'positions vaut [3, 7, 2]',
          env: { positions: [3, 7, 2] },
          etang: etang(9, 1, 0, 0, [
            [0, 0],
            [7, 0, 'mouche'],
          ]),
        },
        {
          label: 'positions vaut [5, 1, 4]',
          env: { positions: [5, 1, 4] },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [5, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['max'],
      after(v, sim, env) {
        const attendu = Math.max(...env.positions);
        if (v.max !== attendu)
          return `Le plus grand élément est ${attendu}, mais max vaut ${v.max}.`;
        allerA(sim, v.max, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le record n'est pas encore battu !";
      },
      bravo() {
        return '🎉 Compteur, somme, moyenne, maximum : les accumulateurs sont la base de mille algorithmes ! ➕🐸';
      },
    },
  ],
};
