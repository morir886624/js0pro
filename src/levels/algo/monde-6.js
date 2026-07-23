// Monde 6 (piste algo). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, grenouille } from '../_helpers.js';

export default {
  id: 14,
  piste: 'algo',
  nom: 'Parcours de grille',
  emoji: '🗺️',
  description: 'boucles imbriquées, chemins, obstacles',
  mascotte: grenouille(
    "Le grand final : parcourir tout l'étang ligne par ligne, éviter les rochers et attraper toutes les mouches !",
  ),
  memo: `
    <h3>Deux boucles imbriquées</h3>
    <pre>for (let y = 0; y &lt; grille.length; y++) {
  for (let x = 0; x &lt; grille[y].length; x++) {
    visiter(x, y);
  }
}</pre>
    <h3>Lire une grille</h3>
    <pre>grille[y][x]   // d'abord la ligne, puis la colonne
if (grille[y][x] === "mouche") {
  // agir
}</pre>
    <h3>Éviter les rochers</h3>
    <p>On teste toujours la case avant d'agir. Dans une grille, l'ordre des index compte autant que la condition.</p>
    <h3>Pièges classiques</h3>
    <p>Inverser <code>x</code> et <code>y</code> change complètement la case visée. Une boucle seule ne suffit pas pour couvrir une grille.</p>`,
  niveaux: [
    {
      titre: 'Balayer toute la grille',
      lecon: `📖 Pour visiter <b>toutes les cases</b> d'une grille, on imbrique deux boucles :
      celle du dehors parcourt les <b>lignes</b> (y), celle du dedans les <b>colonnes</b> (x).
      <code>for (let y = 0; ...) { for (let x = 0; ...) { visiter(x, y); } }</code>
      La grille est balayée ligne par ligne, comme la lecture d'un livre. 📖`,
      objectif: `L'étang fait <b>3 × 3</b> cases, toutes couvertes de nénuphars — et de mouches !
      Avec deux boucles imbriquées et <code>sauteA(x, y)</code>, fais visiter toutes les cases à la grenouille.`,
      decortiquer: [
        {
          titre: 'Balayer ligne par ligne',
          code: `for (let y = 0; y < 3; y++) {     // lignes
  for (let x = 0; x < 3; x++) {   // colonnes
    // visiter(x, y)
  }
}
// 3 lignes × 3 colonnes = 9 cases`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Pour visiter toutes les cases d'une grille, on imbrique… ?`,
          options: ['une seule boucle', 'deux boucles'],
          bonne: 1,
          explication:
            'Une boucle pour les lignes, une pour les colonnes : deux boucles imbriquées.',
        },
        {
          type: 'predire',
          enonce: `Une grille <b>3 × 3</b> a combien de cases ?`,
          options: ['3', '6', '9'],
          bonne: 2,
          explication: '3 lignes × 3 colonnes = 9 cases.',
        },
        {
          type: 'completer',
          enonce: `Complète pour compter les cases balayées (→ 9).`,
          extract: ['visites'],
          codeInitial:
            'let visites = 0;\nfor (let y = 0; y < 3; y++) {\n  for (let x = 0; x < 3; x++) {\n    visites = visites ___ 1;\n  }\n}',
          solution:
            'let visites = 0;\nfor (let y = 0; y < 3; y++) {\n  for (let x = 0; x < 3; x++) {\n    visites = visites + 1;\n  }\n}',
          verifie: v => v.visites === 9 || '3 × 3 = 9 cases : visites = visites + 1.',
          indice: 'Ajoute 1 à chaque case : visites = visites + 1.',
        },
        {
          type: 'ecrire',
          enonce: `Balaye une grille <b>2 lignes × 4 colonnes</b> et compte les cases dans <code>visites</code> (→ 8).`,
          extract: ['visites'],
          codeInitial: 'let visites = 0;\n// deux boucles imbriquées : 2 lignes, 4 colonnes\n',
          solution:
            'let visites = 0;\nfor (let y = 0; y < 2; y++) {\n  for (let x = 0; x < 4; x++) {\n    visites = visites + 1;\n  }\n}',
          verifie: (v, code) =>
            (v.visites === 8 && /for[\s\S]*for/.test(code)) || '2 × 4 = 8 cases.',
          indice: 'Boucle y de 0 à 2, x de 0 à 4, et +1 par case.',
        },
      ],
      codeInitial:
        '// sauteA(x, y) saute sur la case (x, y).\n// Visite les 9 cases de la grille 3 x 3 !\n\nsauteA(1, 0);\n',
      indice: 'for (let y = 0; y < 3; y++) { for (let x = 0; x < 3; x++) { sauteA(x, y); } }',
      solution:
        'for (let y = 0; y < 3; y++) {\n  for (let x = 0; x < 3; x++) {\n    sauteA(x, y);\n  }\n}',
      requis: [
        { re: /for[\s\S]+for/, msg: 'Il faut DEUX boucles imbriquées pour balayer une grille !' },
      ],
      etang: etang(3, 3, 0, 0, [
        [0, 0],
        [1, 0, 'mouche'],
        [2, 0, 'mouche'],
        [0, 1, 'mouche'],
        [1, 1, 'mouche'],
        [2, 1, 'mouche'],
        [0, 2, 'mouche'],
        [1, 2, 'mouche'],
        [2, 2, 'mouche'],
      ]),
      api(sim) {
        return { sauteA: (x, y) => allerA(sim, x, y) };
      },
      check(sim) {
        if (sim.mangees === 8) return true;
        return `${sim.mangees} mouche(s) sur 8 : certaines cases n'ont pas été visitées !`;
      },
    },
    {
      titre: 'Le chemin en L',
      lecon: `📖 Pour aller d'un point A à un point B sur une grille, le chemin le plus simple
      est <b>en L</b> : d'abord tout le déplacement horizontal, puis tout le vertical.
      Le nombre de pas est <code>cible.x</code> fois à droite, puis <code>cible.y</code> fois en bas —
      c'est la « distance de Manhattan », comme les taxis à New York ! 🚕`,
      objectif: `L'objet <code>cible</code> donne la position de la mouche — elle change selon la situation !
      Avec deux boucles, avance de <code>cible.x</code> pas à <b>droite</b>, puis <code>cible.y</code> pas en <b>bas</b>.
      (Les nénuphars ne couvrent que le chemin en L : pas de raccourci !)`,
      decortiquer: [
        {
          titre: "D'abord l'horizontal, puis le vertical",
          code: `for (let i = 0; i < cible.x; i++) { droite(); }  // tout l'horizontal
for (let i = 0; i < cible.y; i++) { bas(); }      // puis tout le vertical
// distance de Manhattan : cible.x + cible.y pas`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Le chemin en L fait d'abord… ?`,
          options: ["tout l'horizontal, puis le vertical", 'des diagonales'],
          bonne: 0,
          explication: "On avance à droite jusqu'à la bonne colonne, puis on descend : un « L ».",
        },
        {
          type: 'completer',
          enonce: `Complète pour compter aussi les pas <b>verticaux</b> (attendu : 5).`,
          extract: ['pas'],
          codeInitial:
            'let cible = { x: 3, y: 2 };\nlet pas = 0;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;\nfor (let i = 0; i < cible.___; i++) pas = pas + 1;',
          solution:
            'let cible = { x: 3, y: 2 };\nlet pas = 0;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;\nfor (let i = 0; i < cible.y; i++) pas = pas + 1;',
          verifie: v => v.pas === 5 || "Le vertical, c'est cible.y : 3 + 2 = 5 pas.",
          indice: "La deuxième boucle va jusqu'à cible.y.",
        },
        {
          type: 'bug',
          enonce: `Les deux boucles utilisent <code>cible.x</code> : le vertical est faux. Corrige.`,
          extract: ['pas'],
          codeInitial:
            'let cible = { x: 4, y: 2 };\nlet pas = 0;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;',
          solution:
            'let cible = { x: 4, y: 2 };\nlet pas = 0;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;\nfor (let i = 0; i < cible.y; i++) pas = pas + 1;',
          verifie: v => v.pas === 6 || "La 2e boucle doit aller jusqu'à cible.y : 4 + 2 = 6.",
          indice: 'Deuxième boucle : i < cible.y.',
        },
        {
          type: 'ecrire',
          enonce: `Compte les pas du chemin en L pour <code>cible = { x: 2, y: 3 }</code> dans <code>pas</code> (→ 5).`,
          extract: ['pas'],
          codeInitial:
            'let cible = { x: 2, y: 3 };\nlet pas = 0;\n// compte cible.x pas à droite, puis cible.y pas en bas\n',
          solution:
            'let cible = { x: 2, y: 3 };\nlet pas = 0;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;\nfor (let i = 0; i < cible.y; i++) pas = pas + 1;',
          verifie: (v, code) =>
            (v.pas === 5 && /cible\.x/.test(code) && /cible\.y/.test(code)) ||
            '2 (droite) + 3 (bas) = 5 pas.',
          indice: "Une boucle jusqu'à cible.x, une autre jusqu'à cible.y.",
        },
      ],
      codeInitial:
        "// droite() et bas() avancent d'une case.\n// Va jusqu'à cible : d'abord TOUT l'horizontal, puis le vertical.\n\ndroite();\nbas();\n",
      indice:
        'for (let i = 0; i < cible.x; i++) { droite(); } puis la même chose avec cible.y et bas();',
      solution:
        'for (let i = 0; i < cible.x; i++) {\n  droite();\n}\nfor (let i = 0; i < cible.y; i++) {\n  bas();\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Utilise des boucles : le nombre de pas dépend de la cible !' },
        { re: /cible\s*\.\s*x/, msg: 'Le nombre de pas à droite est cible.x !' },
        { re: /cible\s*\.\s*y/, msg: 'Le nombre de pas en bas est cible.y !' },
      ],
      scenarios: [
        {
          label: 'la cible est en (3, 2)',
          env: { cible: { x: 3, y: 2 } },
          etang: etang(5, 4, 0, 0, [
            [0, 0],
            [1, 0],
            [2, 0],
            [3, 0],
            [3, 1],
            [3, 2, 'mouche'],
          ]),
        },
        {
          label: 'la cible est en (2, 3)',
          env: { cible: { x: 2, y: 3 } },
          etang: etang(4, 5, 0, 0, [
            [0, 0],
            [1, 0],
            [2, 0],
            [2, 1],
            [2, 2],
            [2, 3, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        return {
          droite: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
          bas: () => allerA(sim, sim.frog.x, sim.frog.y + 1),
        };
      },
      check(sim, v, env) {
        if (sim.frog.x === env.cible.x && sim.frog.y === env.cible.y && sim.mangees > 0)
          return true;
        return `La grenouille est en (${sim.frog.x},${sim.frog.y}), mais la cible est en (${env.cible.x},${env.cible.y}).`;
      },
    },
    {
      titre: 'La collecte sélective',
      lecon: `📖 Parcourir, c'est bien ; <b>choisir où aller</b>, c'est mieux !
      On combine le parcours et la condition : à chaque case, on décide
      d'y aller <b>ou pas</b> selon ce qu'elle contient.
      Parcours + filtre = le cœur de la plupart des algorithmes de jeu. 🎮`,
      objectif: `Le tableau <code>cases</code> décrit la rangée : <code>"mouche"</code> ou <code>"serpent"</code> 🐍.
      Saute avec <code>sauteA(i)</code> <b>uniquement</b> sur les cases mouche — un serpent, et c'est fini !`,
      decortiquer: [
        {
          titre: 'Parcours + condition',
          code: `for (let i = 0; i < cases.length; i++) {
  if (cases[i] === "mouche") {   // on n'y va QUE si c'est une mouche
    sauteA(i);
  }
}`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `La collecte sélective, c'est un parcours + … ?`,
          options: ['une condition', 'une deuxième grille'],
          bonne: 0,
          explication:
            "On parcourt tout, mais on n'agit que sur les cases qui remplissent une condition.",
        },
        {
          type: 'completer',
          enonce: `Complète pour ne compter que les <b>"mouche"</b> (→ 3).`,
          extract: ['prises'],
          codeInitial:
            'let cases = ["mouche", "serpent", "mouche", "serpent", "mouche"];\nlet prises = 0;\nfor (let i = 0; i < cases.length; i++) {\n  if (cases[i] === ___) prises = prises + 1;\n}',
          solution:
            'let cases = ["mouche", "serpent", "mouche", "serpent", "mouche"];\nlet prises = 0;\nfor (let i = 0; i < cases.length; i++) {\n  if (cases[i] === "mouche") prises = prises + 1;\n}',
          verifie: v => v.prises === 3 || 'Ne compte que les "mouche" : il y en a 3.',
          indice: 'if (cases[i] === "mouche").',
        },
        {
          type: 'bug',
          enonce: `Sans condition, le code compte <b>tout</b>, serpents compris. Ajoute le filtre.`,
          extract: ['prises'],
          codeInitial:
            'let cases = ["mouche", "serpent", "mouche"];\nlet prises = 0;\nfor (let i = 0; i < cases.length; i++) {\n  prises = prises + 1;\n}',
          solution:
            'let cases = ["mouche", "serpent", "mouche"];\nlet prises = 0;\nfor (let i = 0; i < cases.length; i++) {\n  if (cases[i] === "mouche") prises = prises + 1;\n}',
          verifie: v =>
            v.prises === 2 || 'N\'incrémente que si cases[i] === "mouche" : il y en a 2.',
          indice: 'Entoure l\'incrément d\'un if (cases[i] === "mouche").',
        },
        {
          type: 'ecrire',
          enonce: `Compte seulement les <b>"or"</b> de <code>["or", "pierre", "or", "or"]</code> dans <code>prises</code> (→ 3).`,
          extract: ['prises'],
          codeInitial:
            'let cases = ["or", "pierre", "or", "or"];\nlet prises = 0;\n// compte seulement les "or"\n',
          solution:
            'let cases = ["or", "pierre", "or", "or"];\nlet prises = 0;\nfor (let i = 0; i < cases.length; i++) {\n  if (cases[i] === "or") prises = prises + 1;\n}',
          verifie: (v, code) => (v.prises === 3 && /\bif\b/.test(code)) || 'Il y a trois "or".',
          indice: 'Parcours le tableau et fais +1 quand cases[i] === "or".',
        },
      ],
      codeInitial:
        '// ⚠️ Ce code visite TOUTES les cases... même les serpents !\n// Ajoute la condition qui saute seulement sur les mouches.\n\nfor (let i = 1; i < cases.length; i++) {\n  sauteA(i);\n}\n',
      indice:
        'Dans la boucle : if (cases[i] === "mouche") { sauteA(i); }  — on ne saute que si c\'est une mouche.',
      solution:
        'for (let i = 1; i < cases.length; i++) {\n  if (cases[i] === "mouche") {\n    sauteA(i);\n  }\n}',
      requis: [{ re: /\bfor\b/, msg: 'Garde la boucle qui parcourt les cases !' }],
      scenarios: [
        {
          label: 'serpents en 2 et 4',
          env: { cases: ['depart', 'mouche', 'serpent', 'mouche', 'serpent', 'mouche'] },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
            [2, 0, 'serpent'],
            [3, 0, 'mouche'],
            [4, 0, 'serpent'],
            [5, 0, 'mouche'],
          ]),
        },
        {
          label: 'serpent en 1',
          env: { cases: ['depart', 'serpent', 'mouche', 'mouche'] },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'serpent'],
            [2, 0, 'mouche'],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        return { sauteA: x => allerA(sim, x, 0) };
      },
      check(sim, v, env) {
        const attendu = env.cases.filter(c => c === 'mouche').length;
        if (sim.mangees === attendu) return true;
        return `${sim.mangees} mouche(s) sur ${attendu} : visite toutes les cases mouche, et seulement elles !`;
      },
    },
    {
      titre: 'Le grand parcours final',
      lecon: `📖 Le boss final réunit TOUT : deux boucles pour balayer la grille,
      une condition pour éviter les obstacles, et la grille elle-même dans un
      tableau de tableaux : <code>grille[y][x]</code> donne le contenu de la case (x, y).
      C'est exactement ainsi que fonctionnent les vrais jeux vidéo ! 🕹️`,
      objectif: `La grille 3 × 3 contient des <code>"mouche"</code> et des <code>"rocher"</code> 🪨.
      Balaye-la avec deux boucles, lis <code>grille[y][x]</code>, et saute <b>seulement</b> sur les mouches.
      Attrape les 6 mouches sans te cogner !`,
      decortiquer: [
        {
          titre: 'Balayer une grille 2D avec condition',
          code: `for (let y = 0; y < grille.length; y++) {
  for (let x = 0; x < grille[y].length; x++) {
    if (grille[y][x] === "mouche") { /* sauteA(x, y) */ }
  }
}
// grille[y][x] = contenu de la case (x, y)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Dans une grille (tableau de tableaux), la case (x, y) se lit… ?`,
          options: ['grille[x][y]', 'grille[y][x]', 'grille[x + y]'],
          bonne: 1,
          explication: "On indexe d'abord la ligne (y), puis la colonne (x) : grille[y][x].",
        },
        {
          type: 'completer',
          enonce: `Complète pour compter les <b>"mouche"</b> de la grille (→ 3).`,
          extract: ['prises'],
          codeInitial:
            'let grille = [["mouche", "rocher"], ["mouche", "mouche"]];\nlet prises = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === "mouche") prises = prises ___ 1;\n  }\n}',
          solution:
            'let grille = [["mouche", "rocher"], ["mouche", "mouche"]];\nlet prises = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === "mouche") prises = prises + 1;\n  }\n}',
          verifie: v => v.prises === 3 || 'Il y a 3 mouches : prises = prises + 1.',
          indice: 'Ajoute 1 : prises = prises + 1.',
        },
        {
          type: 'bug',
          enonce: `Les index sont <b>inversés</b> (<code>grille[x][y]</code>) : ça sort de la grille. Corrige.`,
          extract: ['prises'],
          codeInitial:
            'let grille = [["mouche", "mouche", "mouche"], ["rocher", "mouche", "rocher"]];\nlet prises = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[x][y] === "mouche") prises = prises + 1;\n  }\n}',
          solution:
            'let grille = [["mouche", "mouche", "mouche"], ["rocher", "mouche", "rocher"]];\nlet prises = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === "mouche") prises = prises + 1;\n  }\n}',
          verifie: v => v.prises === 4 || "Lis grille[y][x] (ligne d'abord) : il y a 4 mouches.",
          indice: "Remets les index dans l'ordre : grille[y][x].",
        },
        {
          type: 'ecrire',
          enonce: `Balaye la grille et compte les <b>"mouche"</b> dans <code>prises</code> (→ 4).`,
          extract: ['prises'],
          codeInitial:
            'let grille = [["mouche", "rocher"], ["rocher", "mouche"], ["mouche", "mouche"]];\nlet prises = 0;\n// balaye la grille (grille[y][x]) et compte les "mouche"\n',
          solution:
            'let grille = [["mouche", "rocher"], ["rocher", "mouche"], ["mouche", "mouche"]];\nlet prises = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === "mouche") prises = prises + 1;\n  }\n}',
          verifie: (v, code) =>
            (v.prises === 4 && /for[\s\S]*for/.test(code) && /grille\[y\]\[x\]/.test(code)) ||
            'Il y a 4 mouches dans la grille.',
          indice: 'Deux boucles imbriquées, et if (grille[y][x] === "mouche").',
        },
      ],
      codeInitial:
        '// grille[y][x] contient "depart", "mouche" ou "rocher".\n// Balaye toute la grille et saute seulement sur les mouches !\n\nsauteA(1, 0);\n',
      indice:
        'Deux boucles (y puis x), et dans le cœur : if (grille[y][x] === "mouche") { sauteA(x, y); }',
      solution:
        'for (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === "mouche") {\n      sauteA(x, y);\n    }\n  }\n}',
      requis: [
        { re: /for[\s\S]+for/, msg: 'Il faut deux boucles imbriquées pour balayer la grille !' },
        { re: /grille\s*\[/, msg: 'Lis le contenu des cases avec grille[y][x] !' },
      ],
      scenarios: [
        {
          label: 'rochers en (2,0) et (1,1)',
          env: {
            grille: [
              ['depart', 'mouche', 'rocher'],
              ['mouche', 'rocher', 'mouche'],
              ['mouche', 'mouche', 'mouche'],
            ],
          },
          etang: etang(
            3,
            3,
            0,
            0,
            [
              [0, 0],
              [1, 0, 'mouche'],
              [0, 1, 'mouche'],
              [2, 1, 'mouche'],
              [0, 2, 'mouche'],
              [1, 2, 'mouche'],
              [2, 2, 'mouche'],
            ],
            [
              [2, 0, 'rocher'],
              [1, 1, 'rocher'],
            ],
          ),
        },
      ],
      api(sim) {
        return { sauteA: (x, y) => allerA(sim, x, y) };
      },
      check(sim, v, env) {
        const attendu = env.grille.flat().filter(c => c === 'mouche').length;
        if (sim.cogne)
          return 'Bonk ! La grenouille a foncé dans un rocher. Vérifie la condition avant de sauter !';
        if (sim.mangees === attendu) return true;
        return `${sim.mangees} mouche(s) sur ${attendu} : certaines mouches attendent encore !`;
      },
      bravo() {
        return '🏆 <b>Piste Algo terminée !</b> Séquences, accumulateurs, recherche, tri, récursivité, parcours… tu es officiellement un algorithmicien. Bravo, champion ! 🐸👑';
      },
    },
    {
      titre: 'PROJET — La carte complète',
      lecon: `📖 Le dernier réflexe d'un algorithme de grille, c'est de lire <b>ligne par ligne</b>,
      de tester la cellule avant d'agir, puis d'enchaîner les deux boucles jusqu'au bout.
      Ici, la grenouille doit compter les mouches d'une carte plus grande sans se faire piéger par les rochers.
      <br><br>💼 <b>Dans une vraie appli :</b> les jeux vidéo, les cartes interactives, les générateurs de terrain
      et les automatisations de robot suivent tous cette logique : une grille, deux indices, une condition.
      Ce projet rassemble <b>tout le monde 6</b> : boucles imbriquées, lecture de grille et condition.`,
      objectif: `Balaye la grille <code>grille</code> avec deux boucles imbriquées, lis <code>grille[y][x]</code>
      et compte les <b>"mouche"</b> dans <code>position</code>. La grenouille sautera ensuite sur la case de ce nombre.
      Ne saute jamais sur un <b>"rocher"</b>.`,
      decortiquer: [
        {
          titre: 'Lire ligne puis colonne',
          code: `for (let y = 0; y < grille.length; y++) {
  for (let x = 0; x < grille[y].length; x++) {
    if (grille[y][x] === "mouche") {
      position = position + 1;
    }
  }
}
// grille[y][x] : ligne d'abord, colonne ensuite`,
        },
        {
          titre: "Tester avant d'agir",
          code: `if (grille[y][x] === "mouche") {
  sauteA(x, y);
}
// les rochers restent tranquilles`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Dans une grille, la case <code>(x, y)</code> se lit… ?`,
          options: ['grille[x][y]', 'grille[y][x]', 'grille[x + y]'],
          bonne: 1,
          explication: "On lit d'abord la ligne (y), puis la colonne (x) : grille[y][x].",
        },
        {
          type: 'bug',
          enonce: `Les index sont inversés : <code>grille[x][y]</code>. Corrige pour compter correctement les mouches.`,
          env: {
            grille: [
              ['mouche', 'rocher', 'vide'],
              ['vide', 'mouche', 'mouche'],
            ],
          },
          extract: ['position'],
          codeInitial:
            'let position = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[x][y] === "mouche") position = position + 1;\n  }\n}',
          solution:
            'let position = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === "mouche") position = position + 1;\n  }\n}',
          verifie: v =>
            v.position === 3 ||
            'Lis grille[y][x] dans le bon ordre : il faut compter les 3 mouches visibles.',
          indice: "Remets les index dans l'ordre : grille[y][x].",
        },
        {
          type: 'lire',
          enonce: `Lis la carte <b>en entier</b>, puis complète les trois trous.`,
          env: {
            grille: [
              ['mouche', 'vide', 'rocher'],
              ['vide', 'mouche', 'mouche'],
            ],
          },
          extract: ['position'],
          codeInitial: `let position = 0;
for (let y = 0; y < grille.length; y++) {
  for (let x = 0; x < grille[y].length; x++) {
    if (grille[y][x] === "mouche") {
      position = position ___ 1;
    }
  }
}
`,
          solution: `let position = 0;
for (let y = 0; y < grille.length; y++) {
  for (let x = 0; x < grille[y].length; x++) {
    if (grille[y][x] === "mouche") {
      position = position + 1;
    }
  }
}
`,
          verifie: v => v.position === 3 || 'Compte chaque "mouche" avec + 1 pour obtenir 3.',
          indice: 'position = position + 1;',
        },
        {
          type: 'predire',
          enonce: `Pourquoi faut-il tester <code>grille[y][x] === "mouche"</code> avant de sauter ?`,
          options: ['pour éviter les rochers', 'pour aller plus vite sans regarder la grille'],
          bonne: 0,
          explication:
            "On teste avant d'agir pour ne sauter que sur les mouches et laisser les rochers tranquilles.",
        },
      ],
      codeInitial:
        '// Balaye la grille et compte les mouches dans position.\n\nlet position = 0;\n',
      indice:
        'Deux boucles, grille[y][x], if (grille[y][x] === "mouche") { position = position + 1; }',
      solution: `let position = 0;
for (let y = 0; y < grille.length; y++) {
  for (let x = 0; x < grille[y].length; x++) {
    if (grille[y][x] === "mouche") {
      position = position + 1;
    }
  }
}`,
      requis: [
        { re: /\bfor\b/, msg: 'Il faut deux boucles pour balayer toute la grille !' },
        { re: /grille\s*\[/, msg: 'Lis la grille avec grille[y][x] !' },
        { re: /position/, msg: 'Compte les mouches dans position !' },
      ],
      scenarios: [
        {
          label: 'grille avec 3 mouches',
          env: {
            grille: [
              ['mouche', 'rocher', 'vide'],
              ['vide', 'mouche', 'vide'],
              ['rocher', 'vide', 'mouche'],
            ],
          },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: 'grille avec 5 mouches',
          env: {
            grille: [
              ['mouche', 'mouche', 'rocher'],
              ['vide', 'mouche', 'mouche'],
              ['mouche', 'vide', 'vide'],
            ],
          },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [5, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['position'],
      after(v, sim, env) {
        const attendu = env.grille.flat().filter(c => c === 'mouche').length;
        if (v.position !== attendu)
          return `La grille contient ${attendu} mouches, mais position vaut ${v.position}.`;
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La carte n'a pas encore été entièrement parcourue.";
      },
      bravo() {
        return '🎉 Deux boucles, une grille, des conditions : tu sais maintenant parcourir une carte comme un pro ! 🗺️🐸';
      },
    },
  ],
};
