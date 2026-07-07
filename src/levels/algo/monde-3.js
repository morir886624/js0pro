// Monde 3 (piste algo). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, grenouille } from '../_helpers.js';

export default {
  id: 11,
  piste: 'algo',
  nom: 'La recherche',
  emoji: '🔍',
  description: 'recherche linéaire, drapeaux, recherche binaire',
  mascotte: grenouille(
    "Où est la mouche ? La grenouille scanne l'étang : recherche linéaire, drapeaux booléens et la redoutable recherche binaire.",
  ),
  niveaux: [
    {
      titre: 'La recherche linéaire',
      lecon: `📖 Comment trouver un élément dans une liste ? La <b>recherche linéaire</b> :
      on examine les cases une par une, avec l'index <code>i</code>, jusqu'à trouver.
      <code>for (let i = 0; i &lt; t.length; i++) { if (t[i] === cherche) { ... } }</code>
      C'est l'algorithme de recherche le plus simple — et le plus utilisé !`,
      objectif: `Le tableau <code>cases</code> contient des <code>"vide"</code> et UNE <code>"mouche"</code>.
      Trouve <b>l'index</b> de la mouche et range-le dans <code>position</code>.`,
      decortiquer: [
        {
          titre: 'Examiner les cases une par une',
          code: `let cases = ["vide", "mouche", "vide"];
let position = -1;
for (let i = 0; i < cases.length; i++) {
  if (cases[i] === "mouche") position = i;   // on garde l'INDEX
}
// position vaut 1`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `La recherche linéaire examine les éléments… ?`,
          options: ['tous en même temps', 'un par un'],
          bonne: 1,
          explication:
            "On parcourt le tableau élément par élément jusqu'à trouver ce qu'on cherche.",
        },
        {
          type: 'completer',
          enonce: `Complète pour garder l'<b>index</b> de l'élément 30 (attendu : 2).`,
          extract: ['position'],
          codeInitial:
            'let t = [10, 20, 30, 40];\nlet position = -1;\nfor (let i = 0; i < t.length; i++) {\n  if (t[i] === 30) position = ___;\n}',
          solution:
            'let t = [10, 20, 30, 40];\nlet position = -1;\nfor (let i = 0; i < t.length; i++) {\n  if (t[i] === 30) position = i;\n}',
          verifie: v => v.position === 2 || "Range l'index i, pas la valeur : position = i.",
          indice: 'position = i;',
        },
        {
          type: 'bug',
          enonce: `Le joueur range la <b>valeur</b> au lieu de l'<b>index</b>. Corrige.`,
          extract: ['position'],
          codeInitial:
            'let t = ["a", "b", "c"];\nlet position = -1;\nfor (let i = 0; i < t.length; i++) {\n  if (t[i] === "b") position = t[i];\n}',
          solution:
            'let t = ["a", "b", "c"];\nlet position = -1;\nfor (let i = 0; i < t.length; i++) {\n  if (t[i] === "b") position = i;\n}',
          verifie: v =>
            v.position === 1 || 'On veut l\'index (1), pas la valeur "b" : position = i.',
          indice: 'Range i : position = i;',
        },
        {
          type: 'ecrire',
          enonce: `Trouve l'<b>index</b> de <b>7</b> dans <code>[3, 5, 7, 9]</code> (→ 2).`,
          extract: ['position'],
          codeInitial: "let t = [3, 5, 7, 9];\nlet position = -1;\n// trouve l'index de 7\n",
          solution:
            'let t = [3, 5, 7, 9];\nlet position = -1;\nfor (let i = 0; i < t.length; i++) {\n  if (t[i] === 7) position = i;\n}',
          verifie: (v, code) => (v.position === 2 && /\bfor\b/.test(code)) || "7 est à l'index 2.",
          indice: 'Boucle avec i, et si t[i] === 7, position = i.',
        },
      ],
      codeInitial: '// À quel index du tableau se cache la "mouche" ?\n\nlet position = -1;\n',
      indice: 'Boucle avec l\'index i, et si cases[i] === "mouche", range i dans position.',
      solution:
        'let position = -1;\nfor (let i = 0; i < cases.length; i++) {\n  if (cases[i] === "mouche") {\n    position = i;\n  }\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /cases\s*\[\s*i\s*\]/, msg: 'Examine chaque élément avec son index : cases[i]' },
      ],
      scenarios: [
        {
          label: "la mouche est à l'index 2",
          env: { cases: ['vide', 'vide', 'mouche', 'vide'] },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
          ]),
        },
        {
          label: "la mouche est à l'index 3",
          env: { cases: ['vide', 'vide', 'vide', 'mouche', 'vide'] },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['position'],
      after(v, sim, env) {
        const attendu = env.cases.indexOf('mouche');
        if (v.position !== attendu)
          return `La mouche est à l'index ${attendu}, mais position vaut ${v.position}.`;
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La recherche n'a pas trouvé la mouche !";
      },
    },
    {
      titre: 'Le drapeau booléen',
      lecon: `📖 Parfois on veut juste savoir si un élément <b>existe</b> : vrai ou faux.
      On utilise un <b>drapeau</b> (flag) : un booléen qui démarre à <code>false</code>
      et passe à <code>true</code> dès qu'on trouve — il ne redescend jamais :
      <code>let trouve = false;</code> … <code>if (condition) { trouve = true; }</code>`,
      objectif: `Le tableau <code>cases</code> cache peut-être un <code>"serpent"</code> 🐍…
      Mets <code>danger</code> à <code>true</code> s'il y en a un, sinon laisse-le à <code>false</code>.
      Si ta réponse est juste, la grenouille saute vers la mouche du refuge !`,
      decortiquer: [
        {
          titre: 'Un drapeau vrai/faux',
          code: `let trouve = false;
for (const c of ["vide", "serpent", "vide"]) {
  if (c === "serpent") trouve = true;   // passe à true, ne redescend jamais
}
// trouve vaut true`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Un drapeau (flag) booléen démarre à… ?`,
          options: ['true', 'false'],
          bonne: 1,
          explication:
            "On part de false (« pas encore trouvé ») et on passe à true dès qu'on trouve.",
        },
        {
          type: 'completer',
          enonce: `Complète pour lever le drapeau quand on trouve <b>2</b> (attendu : true).`,
          extract: ['present'],
          codeInitial:
            'let present = false;\nfor (const n of [1, 2, 3]) {\n  if (n === 2) present = ___;\n}',
          solution:
            'let present = false;\nfor (const n of [1, 2, 3]) {\n  if (n === 2) present = true;\n}',
          verifie: v => v.present === true || 'Lève le drapeau : present = true.',
          indice: 'present = true;',
        },
        {
          type: 'bug',
          enonce: `Le drapeau <b>redescend</b> à false quand l'élément suivant ne correspond pas. Corrige.`,
          extract: ['trouve'],
          codeInitial:
            'let trouve = false;\nfor (const c of ["serpent", "vide"]) {\n  if (c === "serpent") {\n    trouve = true;\n  } else {\n    trouve = false;\n  }\n}',
          solution:
            'let trouve = false;\nfor (const c of ["serpent", "vide"]) {\n  if (c === "serpent") {\n    trouve = true;\n  }\n}',
          verifie: v =>
            v.trouve === true ||
            'Un drapeau ne redescend jamais : enlève le else qui le remet à false.',
          indice: 'Supprime le bloc else qui remet trouve à false.',
        },
        {
          type: 'ecrire',
          enonce: `Mets <code>aZero</code> à <b>true</b> si <code>[3, 0, 5]</code> contient un <b>0</b>.`,
          extract: ['aZero'],
          codeInitial:
            'let aZero = false;\n// lève le drapeau si un 0 est présent dans [3, 0, 5]\n',
          solution:
            'let aZero = false;\nfor (const n of [3, 0, 5]) {\n  if (n === 0) aZero = true;\n}',
          verifie: (v, code) =>
            (v.aZero === true && /\bfor\b/.test(code)) ||
            'Le tableau contient un 0 : aZero doit valoir true.',
          indice: 'Parcours le tableau et fais aZero = true si n === 0.',
        },
      ],
      codeInitial:
        '// Y a-t-il un "serpent" dans le tableau cases ?\n// danger doit valoir true ou false selon le cas.\n\nlet danger = false;\n',
      indice:
        'Parcours le tableau : si un élément vaut "serpent", mets danger à true. Ne le remets jamais à false !',
      solution:
        'let danger = false;\nfor (const c of cases) {\n  if (c === "serpent") {\n    danger = true;\n  }\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /\bif\b/, msg: 'Teste chaque élément avec un if !' },
      ],
      scenarios: [
        {
          label: 'un serpent se cache dans le tableau',
          env: { cases: ['vide', 'serpent', 'vide'], refuge: 1 },
          etang: etang(4, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'aucun serpent dans le tableau',
          env: { cases: ['vide', 'vide'], refuge: 3 },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['danger'],
      after(v, sim, env) {
        const attendu = env.cases.includes('serpent');
        if (v.danger !== attendu)
          return attendu
            ? "Il y a un serpent dans le tableau, mais danger vaut false ! Le drapeau doit passer à true dès qu'on le trouve."
            : 'Pas de serpent ici, pourtant danger vaut true. Le drapeau ne doit passer à true QUE si on trouve un serpent.';
        allerA(sim, env.refuge, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le drapeau n'est pas encore correct.";
      },
    },
    {
      titre: "L'index du meilleur",
      lecon: `📖 Variante du maximum : trouver <b>l'index</b> (la position) du plus grand élément,
      pas sa valeur. On mémorise le meilleur index et on compare via le tableau :
      <code>let meilleur = 0;</code>
      <code>if (t[i] &gt; t[meilleur]) { meilleur = i; }</code>`,
      objectif: `Le tableau <code>mouches</code> donne la taille de la mouche posée sur chaque case.
      Trouve <b>l'index de la plus grosse</b> et range-le dans <code>position</code> : c'est là que la grenouille doit sauter !`,
      decortiquer: [
        {
          titre: 'Garder le meilleur index',
          code: `let t = [3, 9, 5];
let meilleur = 0;                          // on garde l'INDEX, pas la valeur
for (let i = 1; i < t.length; i++) {
  if (t[i] > t[meilleur]) meilleur = i;    // compare via le tableau
}
// meilleur vaut 1 (l'index de 9)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Ici, on cherche… ?`,
          options: ['la plus grande valeur', "l'index de la plus grande valeur"],
          bonne: 1,
          explication: 'On veut la POSITION du plus grand élément, pas sa valeur.',
        },
        {
          type: 'completer',
          enonce: `Complète pour comparer au meilleur via le tableau (attendu : 1).`,
          extract: ['meilleur'],
          codeInitial:
            'let t = [2, 8, 4, 8];\nlet meilleur = 0;\nfor (let i = 1; i < t.length; i++) {\n  if (t[i] > t[___]) meilleur = i;\n}',
          solution:
            'let t = [2, 8, 4, 8];\nlet meilleur = 0;\nfor (let i = 1; i < t.length; i++) {\n  if (t[i] > t[meilleur]) meilleur = i;\n}',
          verifie: v => v.meilleur === 1 || 'Compare t[i] au meilleur actuel : t[i] > t[meilleur].',
          indice: 'Utilise t[meilleur] dans la comparaison.',
        },
        {
          type: 'bug',
          enonce: `Le joueur range la <b>valeur</b> dans <code>meilleur</code> au lieu de l'<b>index</b>. Corrige.`,
          extract: ['meilleur'],
          codeInitial:
            'let t = [5, 2, 9, 4];\nlet meilleur = 0;\nfor (let i = 1; i < t.length; i++) {\n  if (t[i] > t[meilleur]) meilleur = t[i];\n}',
          solution:
            'let t = [5, 2, 9, 4];\nlet meilleur = 0;\nfor (let i = 1; i < t.length; i++) {\n  if (t[i] > t[meilleur]) meilleur = i;\n}',
          verifie: v =>
            v.meilleur === 2 || "Range l'index i, pas la valeur : meilleur = i. (Réponse : 2)",
          indice: 'meilleur = i;',
        },
        {
          type: 'ecrire',
          enonce: `Trouve l'<b>index du plus grand</b> dans <code>[4, 1, 7, 3]</code> (→ 2).`,
          extract: ['meilleur'],
          codeInitial:
            "let t = [4, 1, 7, 3];\nlet meilleur = 0;\n// trouve l'index du plus grand\n",
          solution:
            'let t = [4, 1, 7, 3];\nlet meilleur = 0;\nfor (let i = 1; i < t.length; i++) {\n  if (t[i] > t[meilleur]) meilleur = i;\n}',
          verifie: (v, code) =>
            (v.meilleur === 2 && /\bfor\b/.test(code)) || "Le plus grand (7) est à l'index 2.",
          indice: 'if (t[i] > t[meilleur]) meilleur = i;',
        },
      ],
      codeInitial:
        "// Quelle case porte la plus grosse mouche ?\n// Il faut l'INDEX de la plus grande valeur, pas la valeur !\n\nlet position = 0;\n",
      indice: 'Boucle avec i à partir de 1 : if (mouches[i] > mouches[position]) { position = i; }',
      solution:
        'let position = 0;\nfor (let i = 1; i < mouches.length; i++) {\n  if (mouches[i] > mouches[position]) {\n    position = i;\n  }\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /\bif\b/, msg: 'Compare les tailles avec un if !' },
        { re: />/, msg: 'Il faut comparer avec > pour trouver la plus grosse !' },
      ],
      scenarios: [
        {
          label: 'mouches vaut [3, 9, 5]',
          env: { mouches: [3, 9, 5] },
          etang: etang(4, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'mouches vaut [2, 4, 8, 1]',
          env: { mouches: [2, 4, 8, 1] },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['position'],
      after(v, sim, env) {
        let attendu = 0;
        env.mouches.forEach((m, i) => {
          if (m > env.mouches[attendu]) attendu = i;
        });
        if (v.position !== attendu)
          return `La plus grosse mouche (taille ${env.mouches[attendu]}) est à l'index ${attendu}, mais position vaut ${v.position}.`;
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Ce n'est pas la case de la plus grosse mouche !";
      },
    },
    {
      titre: 'La recherche binaire',
      lecon: `📖 Si le tableau est <b>trié</b>, on peut chercher bien plus vite !
      La <b>recherche binaire</b> regarde l'élément du <b>milieu</b> :
      trop petit ? on cherche à droite. Trop grand ? à gauche. On recommence
      sur la moitié restante. 1 000 000 d'éléments → 20 comparaisons seulement !`,
      objectif: `Le tableau trié <code>triee</code> et la valeur <code>valeur</code> te sont donnés.
      Trouve l'<b>index</b> de la valeur par recherche binaire (avec <code>while</code> et <code>Math.floor</code> pour le milieu).`,
      decortiquer: [
        {
          titre: 'Diviser pour trouver plus vite',
          code: `let debut = 0, fin = t.length - 1;
while (debut <= fin) {
  const milieu = Math.floor((debut + fin) / 2);  // index du centre
  if (t[milieu] < cible) debut = milieu + 1;      // trop petit → à droite
  else fin = milieu - 1;                          // trop grand → à gauche
}`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `La recherche binaire ne marche que si le tableau est… ?`,
          options: ['trié', 'vide', 'très court'],
          bonne: 0,
          explication:
            "Elle s'appuie sur l'ordre pour éliminer une moitié à chaque étape : le tableau doit être trié.",
        },
        {
          type: 'predire',
          enonce: `À chaque étape, elle regarde l'élément… ?`,
          options: ['du début', 'du milieu', 'de la fin'],
          bonne: 1,
          explication: "On compare la cible à l'élément du milieu, puis on garde la moitié utile.",
        },
        {
          type: 'completer',
          enonce: `Complète pour calculer l'index du <b>milieu</b> (attendu : 3).`,
          extract: ['milieu'],
          codeInitial: 'let debut = 0;\nlet fin = 6;\nlet milieu = Math.___((debut + fin) / 2);',
          solution: 'let debut = 0;\nlet fin = 6;\nlet milieu = Math.floor((debut + fin) / 2);',
          verifie: (v, code) =>
            (v.milieu === 3 && /Math\.floor/.test(code)) ||
            'Arrondis vers le bas avec Math.floor : (0 + 6) / 2 = 3.',
          indice: 'Math.floor((debut + fin) / 2).',
        },
        {
          type: 'ecrire',
          enonce: `Recherche binaire : trouve l'<b>index</b> de <b>9</b> dans <code>[1, 3, 5, 7, 9, 11]</code> (→ 4).`,
          extract: ['position'],
          codeInitial:
            'let triee = [1, 3, 5, 7, 9, 11];\nlet valeur = 9;\nlet debut = 0;\nlet fin = triee.length - 1;\nlet position = -1;\n// recherche binaire avec while (debut <= fin)\n',
          solution:
            'let triee = [1, 3, 5, 7, 9, 11];\nlet valeur = 9;\nlet debut = 0;\nlet fin = triee.length - 1;\nlet position = -1;\nwhile (debut <= fin) {\n  const milieu = Math.floor((debut + fin) / 2);\n  if (triee[milieu] === valeur) {\n    position = milieu;\n    break;\n  }\n  if (triee[milieu] < valeur) {\n    debut = milieu + 1;\n  } else {\n    fin = milieu - 1;\n  }\n}',
          verifie: (v, code) =>
            (v.position === 4 && /\bwhile\b/.test(code) && /Math\.floor/.test(code)) ||
            "9 est à l'index 4.",
          indice:
            'while (debut <= fin) { milieu = Math.floor((debut+fin)/2); compare triee[milieu] à valeur… }',
        },
      ],
      codeInitial:
        "// Recherche binaire : debut, fin, et on regarde le milieu !\n\nlet debut = 0;\nlet fin = triee.length - 1;\nlet position = -1;\n\n// Tant que debut <= fin :\n//   milieu = l'index au centre (Math.floor de la moyenne)\n//   trouvé ? => range milieu dans position et arrête (break)\n//   trop petit ? => debut = milieu + 1\n//   trop grand ? => fin = milieu - 1\n",
      indice:
        'const milieu = Math.floor((debut + fin) / 2); puis compare triee[milieu] à valeur pour resserrer debut ou fin.',
      solution:
        'let debut = 0;\nlet fin = triee.length - 1;\nlet position = -1;\n\nwhile (debut <= fin) {\n  const milieu = Math.floor((debut + fin) / 2);\n  if (triee[milieu] === valeur) {\n    position = milieu;\n    break;\n  }\n  if (triee[milieu] < valeur) {\n    debut = milieu + 1;\n  } else {\n    fin = milieu - 1;\n  }\n}',
      requis: [
        { re: /\bwhile\s*\(/, msg: "La recherche binaire s'écrit avec une boucle while !" },
        { re: /Math\.floor/, msg: "Calcule l'index du milieu avec Math.floor !" },
      ],
      scenarios: [
        {
          label: 'chercher 7 dans [1, 3, 5, 7, 9, 11]',
          env: { triee: [1, 3, 5, 7, 9, 11], valeur: 7 },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: 'chercher 4 dans [2, 4, 6, 8, 10, 12, 14]',
          env: { triee: [2, 4, 6, 8, 10, 12, 14], valeur: 4 },
          etang: etang(4, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['position'],
      after(v, sim, env) {
        const attendu = env.triee.indexOf(env.valeur);
        if (v.position !== attendu)
          return `${env.valeur} est à l'index ${attendu} du tableau trié, mais position vaut ${v.position}.`;
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La recherche binaire n'a pas trouvé la bonne case.";
      },
      bravo() {
        return "🏆 La recherche binaire, l'algorithme préféré des entretiens d'embauche… et tu l'as écrit toi-même ! 🔍🐸";
      },
    },
  ],
};
