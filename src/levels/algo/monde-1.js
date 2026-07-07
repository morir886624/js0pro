// Monde 1 (piste algo). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, grenouille } from '../_helpers.js';

export default {
  id: 9,
  piste: 'algo',
  nom: 'Pas à pas',
  emoji: '👣',
  description: 'instructions, ordre, trace, échange',
  mascotte: grenouille(
    "Un algorithme, c'est une recette : des instructions précises, dans le bon ordre. La grenouille exécute exactement ce que tu écris — ni plus, ni moins !",
  ),
  niveaux: [
    {
      titre: "Une suite d'instructions",
      lecon: `📖 Un <b>algorithme</b> est une suite d'instructions <b>précises</b> exécutées
      dans l'ordre, de haut en bas — comme une recette de cuisine.
      L'ordinateur fait <b>exactement</b> ce qui est écrit : ni plus, ni moins.
      Ici, chaque <code>saute();</code> avance la grenouille d'une case.`,
      objectif: `La mouche est sur la case 3, la grenouille sur la case 0.
      Écris la suite d'instructions <code>saute();</code> nécessaire — ni trop, ni trop peu !`,
      decortiquer: [
        {
          titre: "Des instructions, dans l'ordre",
          code: `let pas = 0;
pas = pas + 1;   // 1
pas = pas + 1;   // 2
pas = pas + 1;   // 3
// l'ordinateur exécute EXACTEMENT ce qui est écrit`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Un algorithme exécute ses instructions… ?`,
          options: ['dans le désordre', "de haut en bas, dans l'ordre"],
          bonne: 1,
          explication:
            "L'ordinateur suit les instructions une par une, de haut en bas, exactement comme écrites.",
        },
        {
          type: 'completer',
          enonce: `Complète l'instruction manquante pour que <code>pas</code> vaille <b>3</b>.`,
          extract: ['pas'],
          codeInitial: 'let pas = 0;\npas = pas + 1;\n___;\npas = pas + 1;',
          solution: 'let pas = 0;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;',
          verifie: v => v.pas === 3 || 'Il faut trois fois pas = pas + 1 pour atteindre 3.',
          indice: "L'instruction manquante est pas = pas + 1;",
        },
        {
          type: 'bug',
          enonce: `Il y a <b>une instruction de trop</b> : pas atteint 4 au lieu de 3. Corrige.`,
          extract: ['pas'],
          codeInitial:
            'let pas = 0;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;',
          solution: 'let pas = 0;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;',
          verifie: v => v.pas === 3 || 'Enlève une instruction : pas doit valoir 3, pas 4.',
          indice: 'Supprime une ligne pas = pas + 1;',
        },
        {
          type: 'ecrire',
          enonce: `Écris juste ce qu'il faut pour que <code>pas</code> vaille <b>4</b> (pars de 0, +1 par instruction).`,
          extract: ['pas'],
          codeInitial: "let pas = 0;\n// ajoute des instructions jusqu'à 4\n",
          solution: 'let pas = 0;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;',
          verifie: v => v.pas === 4 || 'Il faut exactement quatre instructions pour atteindre 4.',
          indice: 'Répète pas = pas + 1; quatre fois.',
        },
      ],
      codeInitial:
        "// Chaque saute() avance d'UNE case.\n// La mouche est sur la case 3...\n\nsaute();\n",
      indice:
        "Il faut exactement 3 instructions saute(); l'une sous l'autre, pour passer de la case 0 à la case 3.",
      solution: 'saute();\nsaute();\nsaute();',
      etang: etang(5, 1, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0, 'mouche'],
      ]),
      api(sim) {
        return { saute: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
      },
      check(sim) {
        if (sim.frog.x === 3 && sim.mangees > 0) return true;
        if (sim.frog.x < 3)
          return `La grenouille s'est arrêtée sur la case ${sim.frog.x} : il manque des instructions !`;
        return 'Trop de sauts ! La grenouille a dépassé la mouche.';
      },
    },
    {
      titre: "L'ordre des instructions compte",
      lecon: `📖 Dans un algorithme, <b>l'ordre change tout</b> :
      « mets tes chaussettes puis tes chaussures » ne donne pas le même résultat
      que l'inverse ! Les mêmes instructions dans un ordre différent
      produisent un résultat différent — parfois une catastrophe. 💦`,
      objectif: `Pour atteindre la mouche en (2,1), il faut aller 2 fois à <b>droite</b> PUIS 1 fois en <b>bas</b>.
      Le code actuel fait l'inverse et la grenouille tombe à l'eau : remets les instructions dans le bon ordre !`,
      decortiquer: [
        {
          titre: "L'ordre change le résultat",
          code: `let x = 2;
x = x * 3;   // 6
x = x + 1;   // 7
// dans l'AUTRE ordre (+1 puis *3), on obtiendrait 9 !`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Avec <code>let x = 2; x = x * 3; x = x + 1;</code>, que vaut <code>x</code> ?`,
          options: ['7', '9', '6'],
          bonne: 0,
          explication: '2 × 3 = 6, puis 6 + 1 = 7.',
        },
        {
          type: 'predire',
          enonce: `Et avec <code>let x = 2; x = x + 1; x = x * 3;</code> ?`,
          options: ['7', '9', '6'],
          bonne: 1,
          explication: "2 + 1 = 3, puis 3 × 3 = 9 : l'ordre inversé donne un autre résultat !",
        },
        {
          type: 'bug',
          enonce: `Le joueur voulait <b>doubler puis ajouter 3</b> (résultat 13), mais l'ordre est inversé. Corrige.`,
          extract: ['x'],
          codeInitial: 'let x = 5;\nx = x + 3;\nx = x * 2;',
          solution: 'let x = 5;\nx = x * 2;\nx = x + 3;',
          verifie: v => v.x === 13 || "Double d'abord (5 × 2 = 10), puis ajoute 3 → 13.",
          indice: 'Mets x = x * 2; avant x = x + 3;',
        },
        {
          type: 'ecrire',
          enonce: `Pars de <code>x = 4</code> : écris deux instructions pour obtenir <b>10</b> (d'abord ×2, puis +2).`,
          extract: ['x'],
          codeInitial: 'let x = 4;\n// double x, puis ajoute 2\n',
          solution: 'let x = 4;\nx = x * 2;\nx = x + 2;',
          verifie: v => v.x === 10 || '4 × 2 = 8, puis 8 + 2 = 10.',
          indice: 'x = x * 2; puis x = x + 2;',
        },
      ],
      codeInitial:
        '// Ces instructions sont dans le MAUVAIS ordre : plouf garanti !\n\nbas();\ndroite();\ndroite();\n',
      indice:
        "Descendre en premier mène dans l'eau : il faut droite(); droite(); puis bas(); en dernier.",
      solution: 'droite();\ndroite();\nbas();',
      etang: etang(3, 2, 0, 0, [
        [0, 0],
        [1, 0],
        [2, 0],
        [2, 1, 'mouche'],
      ]),
      api(sim) {
        return {
          droite: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
          bas: () => allerA(sim, sim.frog.x, sim.frog.y + 1),
        };
      },
      check(sim) {
        if (sim.frog.x === 2 && sim.frog.y === 1 && sim.mangees > 0) return true;
        return "La grenouille n'est pas arrivée en (2,1). Vérifie l'ordre de tes instructions !";
      },
    },
    {
      titre: 'Suivre un programme à la trace',
      lecon: `📖 Pour comprendre un algorithme, on fait une <b>trace</b> : on joue
      l'ordinateur et on note la valeur des variables ligne après ligne.
      <code>let a = 1;</code> → a vaut 1
      <code>a = a + 2;</code> → a vaut maintenant 3 (l'ancienne valeur + 2)…`,
      objectif: `Fais la trace de ce programme <b>dans ta tête</b> :<br>
      <code>let a = 1;</code><br>
      <code>a = a + 2;</code><br>
      <code>let b = a * 2;</code><br>
      <code>a = b - 1;</code><br>
      Quelle est la valeur finale de <code>a</code> ? Donne-la à <code>position</code> !`,
      decortiquer: [
        {
          titre: 'Suivre les variables à la trace',
          code: `let a = 1;      // a vaut 1
a = a + 2;      // a vaut 3
let b = a * 2;  // b vaut 6
a = b - 1;      // a vaut 5`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Après <code>let a = 2; a = a + 3;</code>, que vaut <code>a</code> ?`,
          options: ['2', '5', '3'],
          bonne: 1,
          explication: 'a part de 2, puis a = a + 3 le fait passer à 5.',
        },
        {
          type: 'predire',
          enonce: `Trace : <code>let a = 4; a = a * 2; a = a - 3;</code> → <code>a</code> vaut… ?`,
          options: ['5', '8', '11'],
          bonne: 0,
          explication: '4 × 2 = 8, puis 8 − 3 = 5.',
        },
        {
          type: 'completer',
          enonce: `Complète avec la <b>valeur finale de a</b> tracée ci-dessous.`,
          extract: ['position'],
          codeInitial: 'let a = 10;\na = a - 4;\na = a / 2;\nlet position = ___;',
          solution: 'let a = 10;\na = a - 4;\na = a / 2;\nlet position = 3;',
          verifie: v => v.position === 3 || '10 − 4 = 6, puis 6 / 2 = 3.',
          indice: 'a passe à 6 (10 − 4), puis à 3 (6 / 2).',
        },
        {
          type: 'ecrire',
          enonce: `Trace ce programme et mets la valeur finale de <code>a</code> dans <code>r</code> : <code>a = 3; a = a + a; a = a - 1;</code>.`,
          extract: ['r'],
          codeInitial: '// valeur finale de : a = 3; a = a + a; a = a - 1;\n// let r = ...\n',
          solution: 'let r = 5;',
          verifie: v => v.r === 5 || 'a = 3, puis 6 (3 + 3), puis 5 (6 − 1).',
          indice: '3, puis 6, puis 5 : let r = 5;',
        },
      ],
      codeInitial:
        "// Trace le programme de l'objectif ligne par ligne,\n// puis écris la valeur finale de a.\n\nlet position = 0;\n",
      indice: 'a vaut 1, puis 3 (1+2). b vaut 6 (3*2). Enfin a devient b - 1…',
      solution: 'let position = 5;',
      etang: etang(7, 1, 0, 0, [
        [0, 0],
        [5, 0, 'mouche'],
      ]),
      extract: ['position'],
      after(v, sim) {
        if (typeof v.position !== 'number')
          return 'position doit contenir un nombre : la valeur finale de a.';
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return `La grenouille est sur la case ${sim.frog.x}… Refais la trace : a = 1, puis a = 3, puis b = 6, puis a = ?`;
      },
    },
    {
      titre: 'Échanger deux variables',
      lecon: `📖 Grand classique de l'algorithmique : <b>échanger</b> le contenu de deux variables.
      ⚠️ <code>a = b; b = a;</code> ne marche PAS : la valeur de a est écrasée avant d'être sauvée !
      La bonne méthode utilise une <b>troisième variable</b> :
      <code>let temp = a; a = b; b = temp;</code>`,
      objectif: `Les variables <code>a</code> et <code>b</code> contiennent deux cases.
      Échange leurs valeurs avec une variable temporaire — la grenouille sautera ensuite sur la <b>nouvelle</b> valeur de <code>a</code>.`,
      decortiquer: [
        {
          titre: 'Échanger avec une variable temporaire',
          code: `let a = 1, b = 2;
let temp = a;   // sauve a (1)
a = b;          // a vaut 2
b = temp;       // b vaut 1  → échangés !`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Pour échanger, <code>a = b; b = a;</code>… ?`,
          options: ['marche parfaitement', 'écrase la valeur de a'],
          bonne: 1,
          explication:
            "Dès a = b, l'ancienne valeur de a est perdue : b = a ne récupère alors que la valeur de b.",
        },
        {
          type: 'completer',
          enonce: `Complète pour terminer l'échange (a doit valoir 9, b doit valoir 5).`,
          extract: ['a', 'b'],
          codeInitial: 'let a = 5, b = 9;\nlet temp = a;\na = b;\nb = ___;',
          solution: 'let a = 5, b = 9;\nlet temp = a;\na = b;\nb = temp;',
          verifie: v =>
            (v.a === 9 && v.b === 5) ||
            "b doit récupérer l'ancienne valeur de a, sauvée dans temp.",
          indice: 'b = temp;',
        },
        {
          type: 'bug',
          enonce: `Cet échange sans variable temporaire perd une valeur. Corrige-le.`,
          extract: ['a', 'b'],
          codeInitial: 'let a = 3, b = 7;\na = b;\nb = a;',
          solution: 'let a = 3, b = 7;\nlet temp = a;\na = b;\nb = temp;',
          verifie: v =>
            (v.a === 7 && v.b === 3) || "Sauve d'abord a dans temp, sinon les deux finissent à 7.",
          indice: 'let temp = a; a = b; b = temp;',
        },
        {
          type: 'ecrire',
          enonce: `Échange <code>a</code> et <code>b</code> (attendu : a = 8, b = 2) avec une variable temporaire.`,
          extract: ['a', 'b'],
          codeInitial: 'let a = 2, b = 8;\n// échange a et b avec une variable temporaire\n',
          solution: 'let a = 2, b = 8;\nlet temp = a;\na = b;\nb = temp;',
          verifie: v => (v.a === 8 && v.b === 2) || "Après l'échange, a = 8 et b = 2.",
          indice: 'let temp = a; a = b; b = temp;',
        },
      ],
      codeInitial:
        '// ⚠️ Cet échange est FAUX : la valeur de a est perdue !\n// Corrige-le avec une variable temporaire.\n\na = b;\nb = a;\n',
      indice: 'let temp = a;  sauve la valeur de a. Ensuite a = b; puis b = temp;',
      solution: 'let temp = a;\na = b;\nb = temp;',
      requis: [
        {
          re: /(let|const)\s+\w+\s*=\s*a\s*;/,
          msg: 'Commence par sauver a dans une variable temporaire : let temp = a;',
        },
      ],
      scenarios: [
        {
          label: 'a vaut 2 et b vaut 5',
          env: { a: 2, b: 5 },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [5, 0, 'mouche'],
          ]),
        },
        {
          label: 'a vaut 6 et b vaut 1',
          env: { a: 6, b: 1 },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['a', 'b'],
      after(v, sim, env) {
        if (v.a !== env.b || v.b !== env.a)
          return `Après l'échange, a devrait valoir ${env.b} et b devrait valoir ${env.a} — mais a vaut ${v.a} et b vaut ${v.b}. Une valeur a été écrasée !`;
        allerA(sim, v.a, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "L'échange n'a pas mené la grenouille à la mouche.";
      },
      bravo() {
        return '🎉 Instructions, ordre, trace, échange : tu penses désormais comme un algorithme ! 👣🐸';
      },
    },
  ],
};
