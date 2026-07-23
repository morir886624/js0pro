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
  memo: `
    <h3>Déclarer</h3>
    <pre>let score = 0;      // variable : peut changer
const taille = 2;   // constante : ne change JAMAIS
score = 5;          // réaffectation (sans let !)</pre>
    <h3>Types de valeurs</h3>
    <pre>7  3.5            // nombre
"Bonjour"         // texte (guillemets)
true  false       // booléen
typeof x          // le type ("number", "string", "boolean"…)</pre>
    <h3>Opérateurs</h3>
    <pre>+  -  *  /   // calculs ("2" + 3 colle du texte : "23" !)
x === y      // égalité STRICTE (valeur ET type)
x !== y      // différent</pre>
    <h3>Portée</h3>
    <pre>let a = 1;          // visible partout après cette ligne
{ let b = 2; }      // b n'existe QUE dans ce bloc</pre>
    <h3>Pièges classiques</h3>
    <p><code>=</code> range, <code>===</code> compare. <code>const</code> par défaut,
    <code>let</code> seulement si la valeur doit changer. Une donnée qui vient de
    l'extérieur peut être du texte déguisé : vérifie avec <code>typeof</code>.</p>`,
  niveaux: [
    {
      titre: 'Ta première variable',
      lecon: `📖 Une <b>variable</b> est une boîte avec un nom, dans laquelle on range une valeur.
      On la crée avec le mot-clé <code>let</code> : <code>let age = 7;</code>
      Ensuite, on peut utiliser cette valeur partout grâce à son nom.
      Ici, la variable <code>position</code> dira à la grenouille sur quelle case sauter.
      <br><br>💼 <b>Dans une vraie appli :</b> tout ce que tu vois à l'écran vit dans des variables —
      le score d'un jeu, le contenu d'un panier, le nom de l'utilisateur connecté. Sans variables,
      un programme ne peut rien retenir entre deux instants.
      <br><br>🔍 <b>Astuce debug :</b> écris <code>parle(position)</code> pour afficher la valeur d'une variable
      dans la console du jeu (à côté de l'étang) — pratique pour vérifier ce que contient ton code.`,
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
      On peut copier la valeur d'une variable dans une autre : <code>let b = a;</code>
      <br><br>💼 <b>Dans une vraie appli :</b> les développeurs écrivent <code>const</code> par défaut,
      et <code>let</code> seulement quand la valeur doit vraiment changer. Une constante bien nommée
      remplace aussi les « nombres magiques » : <code>const TVA = 0.2;</code> se comprend, un
      <code>0.2</code> perdu au milieu de 500 lignes, non — et s'il change un jour, tu ne le modifies
      qu'à un seul endroit.`,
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
        {
          type: 'refactoriser',
          enonce: `Ce code <b>marche</b>, mais le nombre magique <code>2</code> (la taille d'un bond)
          est répété trois fois : s'il change un jour, il faudra le corriger partout…
          Range-le dans une constante <code>tailleBond</code> et utilise-la dans les trois calculs.
          <b>Le comportement doit rester identique.</b>`,
          codeInitial: 'let bondA = 3 * 2;\nlet bondB = 5 * 2;\nlet bondC = 7 * 2;',
          solution:
            'const tailleBond = 2;\nlet bondA = 3 * tailleBond;\nlet bondB = 5 * tailleBond;\nlet bondC = 7 * tailleBond;',
          extract: ['tailleBond', 'bondA', 'bondB', 'bondC'],
          verifie: (v, code) => {
            if (v.tailleBond !== 2) return 'Il faut une constante tailleBond valant 2.';
            if (v.bondA !== 6 || v.bondB !== 10 || v.bondC !== 14)
              return 'Le comportement a changé ! bondA, bondB et bondC doivent rester 6, 10 et 14.';
            if (!/const\s+tailleBond/.test(code))
              return 'Déclare tailleBond avec const : sa valeur ne change jamais.';
            if ((code.match(/\b2\b/g) || []).length > 1)
              return 'Le nombre 2 ne doit plus apparaître que dans la constante : utilise tailleBond dans les calculs.';
            return true;
          },
          indice:
            'Première ligne : const tailleBond = 2; puis remplace chaque 2 des calculs par tailleBond.',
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
      <code>let total = 3 + 2;</code> → total vaut 5.
      <br><br>💼 <b>Dans une vraie appli :</b> on écrit le <b>calcul</b>, jamais le résultat.
      <code>let total = prix * quantite;</code> reste juste quand le prix change ;
      <code>let total = 8;</code> devient faux à la première promo. Un programme qui recalcule
      tout seul, c'est exactement ce qui le rend plus fort qu'une feuille de papier.`,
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
      Les deux commencent à 0, comme les cases de l'étang.
      <br><br>💼 <b>Dans une vraie appli :</b> les coordonnées sont partout — la position d'un
      personnage dans un jeu, d'un pixel à l'écran, d'une cellule dans un tableur, d'un point
      sur une carte. Deux nombres bien nommés suffisent à situer n'importe quoi.`,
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
      Le type détermine ce qu'on peut faire avec la valeur.
      <br><br>💼 <b>Dans une vraie appli :</b> un champ de formulaire renvoie <b>toujours du texte</b> :
      si l'utilisateur tape 3, tu reçois <code>"3"</code>, pas <code>3</code>. Confondre les deux
      (<code>"3" + 1</code> donne <code>"31"</code> !) est l'une des sources de bugs les plus
      fréquentes chez les débutants — garde toujours en tête le type de ce que tu manipules.`,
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
      <code>"5" == 5</code> est <b>vrai</b>, mais <code>"5" === 5</code> est <b>faux</b> ! Utilise toujours <code>===</code>.
      <br><br>💼 <b>Dans une vraie appli :</b> toute donnée qui vient de l'extérieur (saisie
      utilisateur, fichier, réseau) est suspecte. Les pros la <b>valident</b> avant de s'en servir —
      vérifier son type avec <code>typeof</code> est la première barrière contre les plantages.
      C'est ce réflexe de « garde-barrière » que tu apprends ici.`,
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
        {
          type: 'lire',
          enonce: `Voici un <b>garde-barrière</b> : il ne laisse passer que les vrais nombres —
          exactement ce qu'on fait sur un vrai projet avant d'utiliser une donnée extérieure.
          Lis le programme <b>en entier</b>, puis remplace les deux <code>___</code>.`,
          codeInitial: `// donnee arrive de l'extérieur : un nombre… ou un texte déguisé.
let donnee = "12";

// Le garde : vrai seulement si donnee est un VRAI nombre
// (égalité stricte !)
let valide = typeof donnee ___ "number";

// Valeur finale : la donnée si elle est valide, sinon zéro
let valeur = 0;
if (valide) {
  valeur = donnee;
}

// Contrôle : le type de la valeur finale (celle du dessus !)
let controle = typeof ___;`,
          solution: `let donnee = "12";
let valide = typeof donnee === "number";
let valeur = 0;
if (valide) {
  valeur = donnee;
}
let controle = typeof valeur;`,
          extract: ['valide', 'valeur', 'controle'],
          verifie: (v, code) => {
            if (!/===/.test(code)) return "Le garde utilise l'égalité stricte : ===.";
            if (v.valide !== false)
              return '"12" est un texte, pas un nombre : valide doit valoir false.';
            if (v.valeur !== 0) return 'La donnée est invalide : valeur doit rester à 0.';
            if (v.controle !== 'number')
              return 'controle doit contenir le type de valeur, donc "number".';
            return true;
          },
          indice:
            'Premier trou : === (égalité stricte). Second trou : le nom de la variable finale, valeur.',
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
      (L'ancien <code>var</code> n'a pas cette règle et cause des bugs : on préfère <code>let</code>/<code>const</code>.)
      <br><br>💼 <b>Dans une vraie appli :</b> plus une variable est visible loin, plus elle peut être
      modifiée par erreur — dans un fichier de 500 lignes, c'est l'enfer à déboguer. La règle des
      pros : déclarer chaque variable <b>au plus près</b> de l'endroit où on s'en sert, avec la
      portée la plus petite possible.`,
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
        return '🎉 Portée maîtrisée ! Tu sais où vivent tes variables. Dernière étape du monde : ton premier vrai PROJET 🛫';
      },
    },
    {
      titre: 'PROJET — Le plan de vol',
      lecon: `🛫 Jusqu'ici tu as écrit une ou deux lignes à la fois. Un <b>vrai programme</b>,
      c'est une suite d'étapes qui se lisent de haut en bas :
      <b>1. configurer</b> (les constantes), <b>2. valider</b> (ne jamais faire confiance aux
      données reçues), <b>3. calculer</b> (des étapes intermédiaires bien nommées),
      <b>4. agir</b> (utiliser le résultat).
      <br><br>💼 <b>Dans une vraie appli :</b> un développeur passe plus de temps à <b>lire</b> du code
      qu'à en écrire. Des noms clairs (<code>tailleFiable</code>, pas <code>t</code>) et des
      commentaires qui expliquent le <b>pourquoi</b> font la différence entre un programme
      qu'on fait évoluer en cinq minutes et un casse-tête qu'on jette.
      Ce projet rassemble <b>tout le monde 1</b> : variables, const, opérateurs, types,
      typeof, égalité stricte et portée.`,
      objectif: `Écris le <b>programme complet</b> du plan de vol (une quinzaine de lignes), en suivant
      les 4 étapes du squelette : la taille de bond reçue (<code>tailleBond</code>) n'est <b>pas toujours
      un vrai nombre</b> — si ce n'en est pas un, utilise la taille de secours. Puis calcule la
      destination : <code>x</code> = <code>bondsPrevus</code> bonds de la taille fiable,
      <code>y</code> = <code>ligneVisee</code>. Termine la fiche du pilote (un nom, l'autorisation).`,
      decortiquer: [
        {
          titre: "L'anatomie d'un vrai programme",
          code: `// 1. CONFIGURER : les valeurs fixes, en const, bien nommées
const vitesseMax = 10;

// 2. VALIDER : ne jamais faire confiance aux données reçues
let vitesse = 0;
if (typeof vitesseRecue === "number") {
  vitesse = vitesseRecue;
}

// 3. CALCULER : des étapes intermédiaires bien nommées
let distance = vitesse * 2;

// 4. AGIR : utiliser le résultat`,
        },
        {
          titre: 'Bien nommer, ça change tout',
          code: `// Illisible — que représentent a, b ?
let a = 3;
let b = a * 2;

// Lisible — le code se relit comme une phrase :
let bonds = 3;
let distanceTotale = bonds * 2;`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Dans un programme de 500 lignes, pourquoi préférer <code>distanceTotale</code> à <code>dt</code> ?`,
          options: [
            'le programme va plus vite',
            'le code se relit sans effort, même six mois plus tard',
            'ça consomme moins de mémoire',
          ],
          bonne: 1,
          explication:
            "Pour la machine, c'est pareil. Mais un humain (toi dans six mois !) comprend distanceTotale immédiatement — et c'est lui qui devra maintenir le code.",
        },
        {
          type: 'refactoriser',
          enonce: `Ce code <b>marche</b> mais il est illisible : noms d'une lettre, aucune constante.
          Réécris-le avec <code>const tailleBond</code> (la valeur 2), puis des variables
          <code>bonds</code>, <code>distance</code> et <code>arrivee</code> — même résultat final
          (<code>arrivee</code> doit valoir <b>7</b>).`,
          codeInitial: 'let x1 = 3;\nlet x2 = x1 * 2;\nlet x3 = x2 + 1;',
          solution:
            'const tailleBond = 2;\nlet bonds = 3;\nlet distance = bonds * tailleBond;\nlet arrivee = distance + 1;',
          extract: ['arrivee'],
          verifie: (v, code) => {
            if (/\bx[123]\b/.test(code))
              return 'Il reste des noms x1/x2/x3 : renomme-les en bonds, distance, arrivee.';
            if (!/const\s+tailleBond/.test(code))
              return 'Range la taille de bond (2) dans const tailleBond.';
            if (v.arrivee !== 7)
              return 'Le comportement a changé ! arrivee doit toujours valoir 7.';
            return true;
          },
          indice:
            'const tailleBond = 2; let bonds = 3; let distance = bonds * tailleBond; let arrivee = distance + 1;',
        },
        {
          type: 'lire',
          enonce: `Le journal de bord de la grenouille est presque terminé. Lis-le <b>en entier</b>
          (c'est comme ça qu'on travaille sur un vrai projet : comprendre avant d'écrire),
          puis remplace les trois <code>___</code>.`,
          codeInitial: `// ── Journal de bord ──────────────────────
const nomDuLac = "Lac aux Nénuphars";

// Ce matin : 3 bonds de 2 cases chacun
let bondsMatin = 3;
let distanceMatin = bondsMatin * ___;

// L'après-midi, elle double la distance du matin
let distanceApresMidi = distanceMatin * 2;

// Total de la journée : matin plus après-midi
let distanceTotale = distanceMatin ___ distanceApresMidi;

// Fatiguée si plus de 15 cases dans la journée
let fatiguee = distanceTotale > 15;

// Trace la distance totale dans la console
parle(___);`,
          solution: `const nomDuLac = "Lac aux Nénuphars";
let bondsMatin = 3;
let distanceMatin = bondsMatin * 2;
let distanceApresMidi = distanceMatin * 2;
let distanceTotale = distanceMatin + distanceApresMidi;
let fatiguee = distanceTotale > 15;
parle(distanceTotale);`,
          extract: ['distanceMatin', 'distanceTotale', 'fatiguee'],
          verifie: v => {
            if (v.distanceMatin !== 6)
              return '3 bonds de 2 cases : distanceMatin doit valoir 6 (relis le commentaire).';
            if (v.distanceTotale !== 18)
              return 'Total = matin PLUS après-midi : distanceTotale doit valoir 18.';
            if (v.fatiguee !== true) return 'Avec 18 cases (> 15), fatiguee doit valoir true.';
            return true;
          },
          indice:
            "Trous dans l'ordre : 2 (la taille d'un bond), + (l'addition), distanceTotale (dans parle).",
        },
        {
          type: 'predire',
          enonce: `Quel est le bon ordre des étapes d'un programme bien construit ?`,
          options: [
            'calculer → configurer → agir → valider',
            'configurer → valider → calculer → agir',
            "agir d'abord, on verra bien ensuite",
          ],
          bonne: 1,
          explication:
            "D'abord poser les constantes, puis vérifier les données reçues, puis calculer, et agir en dernier : chaque étape s'appuie sur la précédente.",
        },
      ],
      codeInitial: `// ─── PLAN DE VOL ─────────────────────────────────────
// Données reçues : bondsPrevus, tailleBond (pas toujours
// fiable !) et ligneVisee. Programme complet en 4 étapes.

// 1. CONFIGURER — taille de secours (ne change jamais)
const tailleParDefaut = 1;

// 2. VALIDER — tailleFiable : tailleBond seulement si
//    c'est un vrai nombre, sinon la taille de secours.
//    (Déclare-la AVANT le bloc : question de portée !)
let tailleFiable = tailleBond;

// 3. CALCULER — la destination
let x = 0;
let y = 0;

// 4. AGIR — la fiche du pilote
let nomPilote = "";
let pretAuDecollage = false;
`,
      indice:
        'Étape 2 : let tailleFiable = tailleParDefaut; puis if (typeof tailleBond === "number") { tailleFiable = tailleBond; }. Étape 3 : x = bondsPrevus * tailleFiable et y = ligneVisee. Étape 4 : un nom entre guillemets et true.',
      solution: `// 1. CONFIGURER
const tailleParDefaut = 1;

// 2. VALIDER — ne garder tailleBond que si c'est un vrai nombre
let tailleFiable = tailleParDefaut;
if (typeof tailleBond === "number") {
  tailleFiable = tailleBond;
}

// 3. CALCULER
let x = bondsPrevus * tailleFiable;
let y = ligneVisee;

// 4. AGIR
let nomPilote = "Kermit";
let pretAuDecollage = true;`,
      requis: [
        { re: /\bconst\b/, msg: 'Étape 1 : la taille de secours est une constante (const).' },
        {
          re: /typeof/,
          msg: 'Étape 2 : vérifie le type de tailleBond avec typeof — ne lui fais pas confiance !',
        },
        { re: /if\s*\(/, msg: 'Étape 2 : il faut un if pour choisir la taille fiable.' },
      ],
      scenarios: [
        {
          label: 'mission normale (tailleBond = 2)',
          env: { bondsPrevus: 2, tailleBond: 2, ligneVisee: 1 },
          etang: etang(8, 3, 0, 0, [
            [0, 0],
            [4, 1, 'mouche'],
          ]),
        },
        {
          label: 'tailleBond est du texte déguisé ("2")',
          env: { bondsPrevus: 3, tailleBond: '2', ligneVisee: 0 },
          etang: etang(8, 3, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: 'grande mission (3 bonds de 2, ligne 2)',
          env: { bondsPrevus: 3, tailleBond: 2, ligneVisee: 2 },
          etang: etang(8, 3, 0, 0, [
            [0, 0],
            [6, 2, 'mouche'],
          ]),
        },
      ],
      extract: ['tailleFiable', 'x', 'y', 'nomPilote', 'pretAuDecollage'],
      after(v, sim) {
        if (typeof v.tailleFiable !== 'number')
          return 'tailleFiable doit contenir un NOMBRE — si tailleBond est du texte, prends la taille de secours.';
        if (typeof v.x !== 'number' || typeof v.y !== 'number')
          return 'x et y doivent contenir des nombres (étape 3 : le calcul de destination).';
        if (typeof v.nomPilote !== 'string' || v.nomPilote.length === 0)
          return 'nomPilote doit être un texte non vide, entre guillemets (étape 4).';
        if (v.pretAuDecollage !== true)
          return 'Décollage refusé : pretAuDecollage doit valoir true (le booléen, sans guillemets).';
        allerA(sim, v.x, v.y);
      },
      check(sim, v, env) {
        const tailleAttendue = typeof env.tailleBond === 'number' ? env.tailleBond : 1;
        const xAttendu = env.bondsPrevus * tailleAttendue;
        if (sim.frog.x === xAttendu && sim.frog.y === env.ligneVisee && sim.mangees > 0)
          return true;
        if (typeof env.tailleBond !== 'number' && v.tailleFiable !== 1)
          return `tailleBond vaut "${env.tailleBond}" (du texte !) : la taille fiable devait être celle de secours (1).`;
        return `La grenouille est en (${sim.frog.x},${sim.frog.y}), mais la mouche est en (${xAttendu},${env.ligneVisee}). Vérifie tes calculs de l'étape 3 !`;
      },
      bravo(v) {
        return `🛫 Décollage réussi, capitaine <b>${echapper(v.nomPilote)}</b> ! Tu viens d'écrire
        ton premier vrai programme : configuration, validation, calcul, action. C'est exactement
        comme ça qu'on structure le code d'une vraie application. Fin du monde des variables 📦`;
      },
    },
  ],
};
