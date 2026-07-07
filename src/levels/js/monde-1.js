// Monde 1 (piste js). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, echapper, grenouille } from '../_helpers.js';

export default {
  id: 1,
  piste: 'js',
  nom: 'Les variables',
  emoji: '📦',
  description: 'variables, types, opérateurs, typeof, portée',
  mascotte: grenouille(
    'Elle saute de nénuphar en nénuphar et attrape des mouches 🪰. Tes variables lui disent exactement où sauter !',
  ),
  niveaux: [
    {
      titre: 'Ta première variable',
      lecon: `📖 Une <b>variable</b> est une boîte avec un nom, dans laquelle on range une valeur.
      On la crée avec le mot-clé <code>let</code> : <code>let age = 7;</code>
      Ensuite, on peut utiliser cette valeur partout grâce à son nom.
      Ici, la variable <code>position</code> dira à la grenouille sur quelle case sauter.
      🔍 <b>Astuce debug :</b> écris <code>parle(position)</code> pour afficher la valeur d'une variable
      dans la console du jeu (sous l'éditeur) — pratique pour vérifier ce que contient ton code.`,
      objectif: `Les cases de l'étang sont numérotées à partir de <b>0</b> (regarde les petites étiquettes).
      Donne à <code>position</code> la bonne valeur pour que la grenouille saute sur le nénuphar et attrape la mouche 🪰.`,
      decortiquer: [
        {
          titre: 'Créer et réaffecter une variable',
          code: `let sauts = 3;   // boîte "sauts", contient 3
let pas = 1;     // boîte "pas", contient 1
sauts = 5;       // on remplace : "sauts" contient maintenant 5`,
        },
      ],
      exos: [
        {
          type: 'completer',
          enonce: `Complète le trou pour que la grenouille attrape <b>4</b> mouches.`,
          codeInitial: 'let mouches = ___;',
          solution: 'let mouches = 4;',
          extract: ['mouches'],
          verifie: v => v.mouches === 4 || 'mouches doit valoir 4.',
          indice: 'Écris le nombre 4 juste après le signe =.',
        },
        {
          type: 'predire',
          enonce: `Après <code>let x = 2; x = 6;</code>, que vaut <code>x</code> ?`,
          options: ['2', '6', '8'],
          bonne: 1,
          explication: "La réaffectation remplace l'ancienne valeur : x vaut maintenant 6.",
        },
        {
          type: 'bug',
          enonce: `Cette ligne plante : <code>let sauts 3;</code>. Corrige-la !`,
          codeInitial: 'let sauts 3;',
          solution: 'let sauts = 3;',
          extract: ['sauts'],
          verifie: v => v.sauts === 3 || 'sauts doit valoir 3.',
          indice: 'Il manque le signe = entre le nom et la valeur : let sauts = 3;',
        },
        {
          type: 'ecrire',
          enonce: `Déclare toi-même une variable <code>energie</code> valant <b>10</b>.`,
          codeInitial: '',
          solution: 'let energie = 10;',
          extract: ['energie'],
          verifie: v => v.energie === 10 || 'energie doit valoir 10.',
          indice: 'Commence par let, puis le nom, puis = et la valeur : let energie = 10;',
        },
      ],
      codeInitial:
        "// L'étang est numéroté de 0 à 6.\n// La mouche est sur le nénuphar de la case 4.\n\nlet position = 0;\n",
      indice:
        'Écris le numéro de la case du nénuphar après le signe =. Les cases sont numérotées à partir de 0, donc la 5e case porte le numéro 4.',
      solution: 'let position = 4;',
      etang: etang(7, 1, 0, 0, [
        [0, 0],
        [4, 0, 'mouche'],
      ]),
      extract: ['position'],
      after(v, sim) {
        if (typeof v.position !== 'number')
          return 'La variable position doit contenir un nombre. As-tu bien écrit let position = ... avec un chiffre ?';
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.frog.x === 4 && sim.mangees > 0) return true;
        return `La grenouille est sur la case ${sim.frog.x}, mais la mouche est sur la case 4 !`;
      },
    },
    {
      titre: 'Les constantes',
      lecon: `📖 Quand une valeur ne doit <b>jamais changer</b>, on utilise <code>const</code> au lieu de <code>let</code> :
      <code>const vitesse = 10;</code>
      Essayer de modifier une constante provoque une erreur.
      On peut copier la valeur d'une variable dans une autre : <code>let b = a;</code>`,
      objectif: `La constante <code>cible</code> contient déjà la position du nénuphar.
      Donne sa valeur à <code>position</code> en utilisant <b>le nom de la constante</b>, pas le nombre directement !`,
      decortiquer: [
        {
          titre: 'Une valeur qui ne bouge jamais',
          code: `const distance = 2;  // fixe, ne changera jamais
saute(distance);     // bond de 2
// distance = 3;     // ❌ interdit : provoque une erreur !`,
        },
      ],
      exos: [
        {
          type: 'completer',
          enonce: `Complète pour un saut de <b>2</b> cases.`,
          codeInitial: 'const bond = ___;',
          solution: 'const bond = 2;',
          extract: ['bond'],
          verifie: v => v.bond === 2 || 'bond doit valoir 2.',
          indice: 'Écris 2 après le signe =.',
        },
        {
          type: 'predire',
          enonce: `Que fait <code>const n = 4; n = 5;</code> ?`,
          options: ['n vaut 5', 'erreur', 'n vaut 4'],
          bonne: 1,
          explication:
            'On ne peut pas réaffecter une const : JavaScript refuse et lève une erreur.',
        },
        {
          type: 'predire',
          enonce: `Pour une valeur qui ne bouge <b>jamais</b>, on choisit… ?`,
          options: ['let', 'const'],
          bonne: 1,
          explication: 'const sert justement aux valeurs fixes ; let est pour ce qui change.',
        },
        {
          type: 'ecrire',
          enonce: `Déclare une constante <code>nenuphars</code> valant <b>6</b>.`,
          codeInitial: '',
          solution: 'const nenuphars = 6;',
          extract: ['nenuphars'],
          verifie: v => v.nenuphars === 6 || 'nenuphars doit valoir 6.',
          indice: 'Utilise const : const nenuphars = 6;',
        },
      ],
      codeInitial:
        "// Cette valeur ne changera jamais : c'est une constante.\nconst cible = 6;\n\n// Utilise la variable cible (pas le nombre directement !)\nlet position = 0;\n",
      indice:
        "Remplace 0 par le nom de la constante : position = cible (sans guillemets, c'est un nom de variable).",
      solution: 'const cible = 6;\n\nlet position = cible;',
      etang: etang(8, 1, 0, 0, [
        [0, 0],
        [6, 0, 'mouche'],
      ]),
      extract: ['position'],
      requis: [
        {
          re: /position\s*=\s*cible\b/,
          msg: 'Utilise le nom de la constante : let position = cible;',
        },
      ],
      after(v, sim) {
        if (typeof v.position !== 'number')
          return 'position doit recevoir un nombre — copie la valeur de cible !';
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.frog.x === 6 && sim.mangees > 0) return true;
        return `La grenouille est sur la case ${sim.frog.x}, mais la mouche est sur la case 6 !`;
      },
    },
    {
      titre: 'Les opérateurs',
      lecon: `📖 JavaScript sait calculer ! Les <b>opérateurs</b> :
      <code>+</code> addition, <code>-</code> soustraction, <code>*</code> multiplication, <code>/</code> division.
      On peut ranger le résultat d'un calcul dans une variable :
      <code>let total = 3 + 2;</code> → total vaut 5.`,
      objectif: `La grenouille fait <b>2 bonds de 4 cases</b>.
      Calcule sa position finale avec une <b>multiplication</b> — n'écris pas 8 directement !`,
      decortiquer: [
        {
          titre: 'Les quatre opérateurs',
          code: `let a = 2 + 3;   // 5  (addition)
let b = 6 - 2;   // 4  (soustraction)
let c = 2 * 4;   // 8  (multiplication)
let d = 8 / 2;   // 4  (division)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>s</code> après <code>let s = 3 * 2;</code> ?`,
          options: ['5', '6', '8'],
          bonne: 1,
          explication: "3 × 2 = 6 : l'étoile * est le signe de la multiplication.",
        },
        {
          type: 'completer',
          enonce: `Complète le calcul pour obtenir <b>3</b>.`,
          codeInitial: 'let sauts = 6 ___ 2;',
          solution: 'let sauts = 6 / 2;',
          extract: ['sauts'],
          verifie: v => v.sauts === 3 || 'sauts doit valoir 3.',
          indice: "6 divisé par 2 donne 3. La division s'écrit avec /.",
        },
        {
          type: 'ecrire',
          enonce: `Écris <b>n'importe quel calcul</b> qui donne <b>4</b> (avec un opérateur).`,
          codeInitial: 'let n = ___;',
          solution: 'let n = 2 + 2;',
          extract: ['n'],
          verifie: (v, code) =>
            (v.n === 4 && /[-+*/]/.test(code)) ||
            'Il faut un CALCUL qui donne 4, par exemple 2 + 2.',
          indice: 'Choisis deux nombres et un opérateur : 2 + 2, 2 * 2, 8 / 2…',
        },
        {
          type: 'bug',
          enonce: `Le joueur voulait <b>4</b> avec une addition simple, mais a écrit <code>let x = 2 ** 2;</code>. Corrige-le.`,
          codeInitial: 'let x = 2 ** 2;',
          solution: 'let x = 2 + 2;',
          extract: ['x'],
          verifie: (v, code) =>
            (v.x === 4 && /\+/.test(code) && !/\*\*/.test(code)) ||
            'Remplace ** par une addition simple : 2 + 2.',
          indice: "L'addition s'écrit avec un seul + : let x = 2 + 2;",
        },
      ],
      codeInitial:
        '// La grenouille fait 2 bonds de 4 cases.\n// Calcule sa position finale avec une multiplication.\n\nlet position = 0;\n',
      indice:
        "2 bonds de 4 cases = 2 * 4. En JavaScript, la multiplication s'écrit avec une étoile *.",
      solution: 'let position = 2 * 4;',
      etang: etang(9, 1, 0, 0, [
        [0, 0],
        [8, 0, 'mouche'],
      ]),
      extract: ['position'],
      requis: [
        {
          re: /position\s*=[^;\n]*[*+/-]/,
          msg: "Utilise un calcul avec un opérateur (comme *) au lieu d'écrire le nombre directement !",
        },
      ],
      after(v, sim) {
        if (typeof v.position !== 'number')
          return "position doit contenir le résultat d'un calcul (un nombre).";
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.frog.x === 8 && sim.mangees > 0) return true;
        return `La grenouille est sur la case ${sim.frog.x} au lieu de la case 8. Vérifie ton calcul !`;
      },
    },
    {
      titre: 'Deux dimensions',
      lecon: `📖 On peut créer <b>plusieurs variables</b>, une par ligne.
      Pour se repérer dans un plan, on utilise deux nombres :
      <code>x</code> pour la colonne (de gauche à droite) et <code>y</code> pour la ligne (de haut en bas).
      Les deux commencent à 0, comme les cases de l'étang.`,
      objectif: `L'étang est maintenant en 2D ! Chaque case affiche ses coordonnées <code>x,y</code>.
      Règle <code>x</code> et <code>y</code> pour atterrir sur le nénuphar de la mouche 🪰.`,
      decortiquer: [
        {
          titre: 'Deux nombres pour se repérer',
          code: `let x = 2;   // colonne : de gauche à droite, à partir de 0
let y = 1;   // ligne   : de haut en bas, à partir de 0
// la grenouille vise la 3e colonne, 2e ligne`,
        },
      ],
      exos: [
        {
          type: 'completer',
          enonce: `Complète pour viser la <b>colonne 4</b>.`,
          codeInitial: 'let x = ___;',
          solution: 'let x = 4;',
          extract: ['x'],
          verifie: v => v.x === 4 || 'x doit valoir 4.',
          indice: "La colonne, c'est x. Écris 4 après le =.",
        },
        {
          type: 'predire',
          enonce: `La case tout en haut à gauche a les coordonnées… ?`,
          options: ['(1,1)', '(0,0)', '(0,1)'],
          bonne: 1,
          explication: 'Colonnes et lignes commencent à 0 : le coin haut-gauche est donc (0,0).',
        },
        {
          type: 'ecrire',
          enonce: `Place la grenouille à la <b>colonne 3</b>, <b>ligne 2</b>.`,
          codeInitial: '',
          solution: 'let x = 3;\nlet y = 2;',
          extract: ['x', 'y'],
          verifie: v => (v.x === 3 && v.y === 2) || 'Il faut x = 3 (colonne) et y = 2 (ligne).',
          indice: 'Deux variables : let x = 3; puis let y = 2;',
        },
        {
          type: 'bug',
          enonce: `Le joueur a tout écrit sur une ligne : <code>let x = 4 let y = 3</code>. Corrige-le.`,
          codeInitial: 'let x = 4 let y = 3',
          solution: 'let x = 4;\nlet y = 3;',
          extract: ['x', 'y'],
          verifie: v => (v.x === 4 && v.y === 3) || 'Il faut x = 4 et y = 3.',
          indice:
            'Sépare les deux déclarations : un point-virgule ; (ou un saut de ligne) après chaque valeur.',
        },
      ],
      codeInitial:
        '// x = la colonne (de gauche à droite, à partir de 0)\n// y = la ligne (de haut en bas, à partir de 0)\n\nlet x = 0;\nlet y = 0;\n',
      indice:
        'Regarde les petites étiquettes sur les cases : la mouche est à la colonne 4 et la ligne 3, donc x = 4 et y = 3.',
      solution: 'let x = 4;\nlet y = 3;',
      etang: etang(
        6,
        5,
        0,
        0,
        [
          [0, 0],
          [4, 3, 'mouche'],
        ],
        [[2, 2, 'rocher']],
      ),
      extract: ['x', 'y'],
      after(v, sim) {
        if (typeof v.x !== 'number' || typeof v.y !== 'number')
          return 'x et y doivent tous les deux contenir des nombres.';
        allerA(sim, v.x, v.y);
      },
      check(sim) {
        if (sim.frog.x === 4 && sim.frog.y === 3 && sim.mangees > 0) return true;
        return `La grenouille est en (${sim.frog.x},${sim.frog.y}), mais la mouche est en (4,3) !`;
      },
    },
    {
      titre: 'Les types de valeurs',
      lecon: `📖 Une variable peut contenir différents <b>types</b> de valeurs :
      un <b>nombre</b> (<code>42</code>), une <b>chaîne de caractères</b> — du texte entre guillemets (<code>"salut"</code>),
      ou un <b>booléen</b> — vrai ou faux (<code>true</code> / <code>false</code>).
      Le type détermine ce qu'on peut faire avec la valeur.`,
      objectif: `Trois variables à régler : <code>position</code> = la case de la mouche (un nombre),
      <code>nom</code> = un nom pour ta grenouille (un texte <b>entre guillemets</b>),
      et <code>pretASauter</code> = <code>true</code>, sinon la grenouille refuse de bouger !`,
      decortiquer: [
        {
          titre: 'Trois types de valeurs',
          code: `let n = 42;         // un nombre
let mot = "salut";  // une chaîne de caractères (guillemets obligatoires !)
let pret = true;    // un booléen : true ou false`,
        },
        {
          titre: 'Le piège des guillemets',
          code: `let mot = "gauche";   // texte : les guillemets sont obligatoires
let vide = "";        // chaîne vide, mais valide
// let faux = gauche; // ❌ sans guillemets = variable inconnue`,
        },
      ],
      exos: [
        {
          type: 'bug',
          enonce: `<code>let dir = droite;</code> plante. Corrige-le pour ranger le <b>texte</b> droite.`,
          codeInitial: 'let dir = droite;',
          solution: 'let dir = "droite";',
          extract: ['dir'],
          verifie: v =>
            v.dir === 'droite' || 'dir doit contenir le texte "droite" (avec les guillemets).',
          indice:
            'Sans guillemets, JavaScript croit que droite est une variable. Entoure-le : "droite".',
        },
        {
          type: 'predire',
          enonce: `<code>"3"</code> est-il un nombre ou du texte ?`,
          options: ['un nombre', 'du texte'],
          bonne: 1,
          explication:
            'Tout ce qui est entre guillemets est du texte (une chaîne), même si ça ressemble à un nombre.',
        },
        {
          type: 'completer',
          enonce: `Complète pour que <code>nom</code> contienne le mot <b>Kiki</b>.`,
          codeInitial: 'let nom = ___;',
          solution: 'let nom = "Kiki";',
          extract: ['nom'],
          verifie: v => v.nom === 'Kiki' || 'nom doit contenir le texte "Kiki".',
          indice: 'Du texte se met entre guillemets : "Kiki".',
        },
        {
          type: 'ecrire',
          enonce: `Déclare <code>pret</code> valant le <b>booléen</b> vrai.`,
          codeInitial: '',
          solution: 'let pret = true;',
          extract: ['pret'],
          verifie: v =>
            v.pret === true || "pret doit valoir true (sans guillemets, c'est un booléen).",
          indice: "true s'écrit sans guillemets : let pret = true;",
        },
      ],
      codeInitial:
        '// Trois types différents ici.\n// 1. position - un nombre (la case de la mouche)\n// 2. nom - un texte entre guillemets (le nom de ta grenouille)\n// 3. pretASauter - un booléen (true ou false)\n\nlet position = 0;\nlet nom = "";\nlet pretASauter = false;\n',
      indice:
        'Trois choses à modifier : position = 5, un nom entre guillemets comme "Kermit", et pretASauter = true (sans guillemets, c\'est un booléen).',
      solution: 'let position = 5;\nlet nom = "Kermit";\nlet pretASauter = true;',
      etang: etang(7, 1, 0, 0, [
        [0, 0],
        [5, 0, 'mouche'],
      ]),
      extract: ['position', 'nom', 'pretASauter'],
      after(v, sim) {
        if (typeof v.position !== 'number') return 'position doit être un nombre.';
        if (typeof v.nom !== 'string' || v.nom.length === 0)
          return 'nom doit être un texte non vide, entre guillemets. Exemple : "Kermit".';
        if (v.pretASauter !== true)
          return "La grenouille n'est pas prête ! pretASauter doit valoir true (sans guillemets).";
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.frog.x === 5 && sim.mangees > 0) return true;
        return `La grenouille est sur la case ${sim.frog.x}, mais la mouche est sur la case 5 !`;
      },
      bravo(v) {
        return `🎉 Bravo, <b>${echapper(v.nom)}</b> a attrapé la mouche ! Tu maîtrises les bases.`;
      },
    },
    {
      titre: "typeof et l'égalité stricte",
      lecon: `📖 <code>typeof x</code> révèle le <b>type</b> d'une valeur : <code>"number"</code>, <code>"string"</code>, <code>"boolean"</code>…
      Attention au piège de l'égalité : <code>===</code> compare la valeur <b>ET</b> le type,
      alors que <code>==</code> fait des conversions surprenantes :
      <code>"5" == 5</code> est <b>vrai</b>, mais <code>"5" === 5</code> est <b>faux</b> ! Utilise toujours <code>===</code>.`,
      objectif: `On donne à la grenouille une <code>valeur</code>. Parfois c'est un vrai <b>nombre</b> (une case),
      parfois c'est du <b>texte</b> déguisé (<code>"4"</code>). Range dans <code>position</code> la case seulement si
      <code>valeur</code> est <b>vraiment un nombre</b> — sinon laisse <code>position</code> à <code>-1</code> (la grenouille reste).`,
      decortiquer: [
        {
          titre: "Le type d'une valeur",
          code: `typeof 42;        // "number"
typeof "salut";   // "string"
typeof true;      // "boolean"
"5" === 5;        // false : types différents (texte vs nombre)
"5" == 5;         // true  : == convertit… mieux vaut l'éviter !`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>typeof "7"</code> ?`,
          options: ['"number"', '"string"'],
          bonne: 1,
          explication:
            'Entre guillemets, c\'est du texte : typeof donne "string", même si ça ressemble à un nombre.',
        },
        {
          type: 'predire',
          enonce: `Que vaut <code>"5" === 5</code> ?`,
          options: ['true', 'false'],
          bonne: 1,
          explication: '=== compare AUSSI le type : la chaîne "5" et le nombre 5 sont différents.',
        },
        {
          type: 'completer',
          enonce: `Mets <code>estNombre</code> à vrai <b>seulement si</b> <code>x</code> est un nombre.`,
          env: { x: 42 },
          extract: ['estNombre'],
          codeInitial: 'let estNombre = typeof x === ___;',
          solution: 'let estNombre = typeof x === "number";',
          verifie: (v, code) =>
            (v.estNombre === true && /typeof/.test(code)) ||
            'typeof x doit être comparé à "number".',
          indice: 'typeof renvoie du texte : compare-le à "number" (avec les guillemets).',
        },
        {
          type: 'bug',
          enonce: `Ce test devrait être <b>faux</b> (types différents). Corrige le <code>==</code> en égalité stricte.`,
          env: {},
          extract: ['pareil'],
          codeInitial: 'let pareil = "5" == 5;',
          solution: 'let pareil = "5" === 5;',
          verifie: (v, code) =>
            (v.pareil === false && /===/.test(code)) ||
            'Avec ===, "5" et 5 sont différents : pareil doit valoir false.',
          indice: 'Ajoute un signe = pour obtenir === : "5" === 5 vaut false.',
        },
      ],
      codeInitial:
        '// valeur est parfois un nombre, parfois du texte comme "4"\n// Ne saute que si c\'est un VRAI nombre.\n\nlet position = -1;\n',
      indice: 'Teste le type : if (typeof valeur === "number") { position = valeur; }',
      solution: 'let position = -1;\nif (typeof valeur === "number") {\n  position = valeur;\n}',
      requis: [{ re: /typeof/, msg: 'Vérifie le type de valeur avec typeof !' }],
      scenarios: [
        {
          label: 'valeur est un vrai nombre',
          env: { valeur: 4 },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [4, 0, 'mouche'],
          ]),
        },
        {
          label: 'valeur est du texte déguisé',
          env: { valeur: '4' },
          etang: etang(6, 1, 0, 0, [[0, 0]]),
        },
      ],
      extract: ['position'],
      after(v, sim) {
        if (typeof v.position !== 'number')
          return 'position doit être un nombre : la case où sauter, ou -1 pour rester.';
        if (v.position >= 0) allerA(sim, v.position, 0);
      },
      check(sim, v, env) {
        if (typeof env.valeur === 'number') {
          if (sim.frog.x === env.valeur && sim.mangees > 0) return true;
          return `valeur (${env.valeur}) est un nombre : la grenouille aurait dû sauter sur la case ${env.valeur} !`;
        }
        if (sim.frog.x === 0) return true;
        return 'valeur était du texte, pas un nombre : la grenouille ne devait pas bouger !';
      },
      bravo() {
        return '🎉 Tu déjoues les faux nombres ! typeof et === sont tes gardes du corps.';
      },
    },
    {
      titre: 'La portée des variables',
      lecon: `📖 Une variable créée avec <code>let</code> ou <code>const</code> n'existe qu'à l'<b>intérieur du bloc</b>
      <code>{ }</code> où elle est déclarée — c'est la <b>portée de bloc</b>. En dehors, elle est introuvable.
      Pour l'utiliser après un <code>if</code>, il faut la déclarer <b>avant</b> le bloc, puis l'affecter dedans.
      (L'ancien <code>var</code> n'a pas cette règle et cause des bugs : on préfère <code>let</code>/<code>const</code>.)`,
      objectif: `Le code veut sauter à la case 4, mais <code>position</code> est déclarée <b>dans</b> le <code>if</code> :
      dehors, elle n'existe plus ! Déclare <code>position</code> <b>avant</b> le <code>if</code> pour qu'elle survive.`,
      decortiquer: [
        {
          titre: 'Dedans / dehors du bloc',
          code: `let dehors = 1;
if (true) {
  let dedans = 2;   // n'existe QUE dans ces accolades
}
// ici : dehors vaut 1, mais dedans est introuvable !

let resultat;                // déclarée dehors…
if (true) { resultat = 2; }  // …affectée dedans → resultat vaut 2`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Une variable <code>let</code> déclarée dans un <code>{ }</code> est-elle visible en dehors ?`,
          options: ['oui', 'non'],
          bonne: 1,
          explication: 'Non : let a une portée de BLOC. Elle disparaît à la fin des accolades.',
        },
        {
          type: 'bug',
          enonce: `<code>n</code> est re-déclarée dans le <code>if</code> : dehors elle reste vide. Enlève le <code>let</code> intérieur.`,
          env: {},
          extract: ['n'],
          codeInitial: 'let n;\nif (true) {\n  let n = 5;\n}',
          solution: 'let n;\nif (true) {\n  n = 5;\n}',
          verifie: v =>
            v.n === 5 || 'Dans le if, écris n = 5 (sans let) pour modifier la variable du dehors.',
          indice: 'Le let intérieur crée une AUTRE variable. Écris juste n = 5;',
        },
        {
          type: 'completer',
          enonce: `Déclare <code>total</code> <b>avant</b> le bloc pour qu'il vaille 10 après.`,
          env: {},
          extract: ['total'],
          codeInitial: '___;\nif (true) {\n  total = 10;\n}',
          solution: 'let total;\nif (true) {\n  total = 10;\n}',
          verifie: v => v.total === 10 || 'Déclare total avant le if avec let total;',
          indice: 'Écris let total; sur la première ligne.',
        },
        {
          type: 'predire',
          enonce: `Pour une variable qui ne change jamais, on préfère…`,
          options: ['const', 'var'],
          bonne: 0,
          explication:
            "const empêche toute réaffectation et clarifie l'intention ; var est l'ancienne forme à éviter.",
        },
      ],
      codeInitial:
        "// Bug : position n'existe pas en dehors du if !\nif (true) {\n  let position = 4;\n}\n",
      indice:
        'Déclare position avant le if : let position; puis, dans le if, position = 4; (sans re-let).',
      solution: 'let position;\nif (true) {\n  position = 4;\n}',
      requis: [{ re: /\blet\b/, msg: 'Déclare la variable avec let !' }],
      etang: etang(6, 1, 0, 0, [
        [0, 0],
        [4, 0, 'mouche'],
      ]),
      extract: ['position'],
      after(v, sim) {
        if (typeof v.position !== 'number')
          return "position est introuvable ! Déclare-la AVANT le if pour qu'elle survive au bloc.";
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.frog.x === 4 && sim.mangees > 0) return true;
        return `La grenouille est sur la case ${sim.frog.x}, mais la mouche est sur la case 4 !`;
      },
      bravo() {
        return '🎉 Portée maîtrisée ! Tu sais où vivent tes variables. Fin du monde des variables 📦';
      },
    },
  ],
};
