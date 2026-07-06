// ============================================================
// Données pédagogiques de JS Froggy.
// Le jeu est organisé en DEUX PISTES choisies dans la barre du haut :
//   piste 'js'   : le langage JavaScript (mondes 1 à 8)
//   piste 'algo' : l'algorithmique (mondes 9 à 14)
// La progression est indépendante dans chaque piste.
//
// Un niveau définit :
//   titre, lecon (HTML), objectif (HTML), codeInitial, indice, solution
//   etang        : la grille (via le constructeur etang(...))
//   scenarios    : optionnel — le code est testé dans chaque situation ;
//                  le premier scénario est celui affiché à l'écran
//   extract      : noms de variables à lire après l'exécution
//   requis       : regex pédagogiques que le code doit contenir
//   api(sim,env) : fonctions exposées au joueur (saute(), attends()...)
//   after(vars,sim,env) : effet après exécution ; renvoie un message
//                         d'erreur (string) pour refuser
//   check(sim,vars,env,code) : true si gagné, sinon message d'erreur
//   bravo(vars)  : optionnel — message de victoire personnalisé (HTML)
//
// Chaque monde de la piste JS a SA mascotte (champ `mascotte`) :
// 🐸 grenouille, 🐢 tortue, 🐝 abeille, 🦫 castor, 🐟 poisson,
// 🦉 chouette, 🦆 canard, 🐉 dragon d'eau. La mascotte surcharge le
// THEME_DEFAUT du moteur (emoji, butin, obstacle, danger, bulles,
// messages d'échec) via themeDuMonde() ; les verbes de l'API changent
// (saute, avance, vole, nage…) mais la mécanique de grille et la
// validation restent identiques. La piste Algo garde la grenouille.
// ============================================================

import { etang, allerA, attendre, echapper, traduireErreur, compterLignes, THEME_DEFAUT } from './engine.js';

export const PISTES = [
  { id: 'js', nom: 'JavaScript' },
  { id: 'algo', nom: 'Algo' }
];

// La grenouille 🐸 : mascotte du monde 1 et de toute la piste Algo.
function grenouille(pouvoir, verbe = 'saute()'){
  return { emoji: '🐸', nom: 'la grenouille', verbe, butin: '🪰', pouvoir };
}

// Cible d'événements façon DOM (bouton, clavier…) pour le monde du
// canard : le vrai DOM est masqué par le sandbox, tout est simulé.
// Le joueur branche ses écouteurs pendant l'exécution, puis le niveau
// déclenche les événements dans after() via _declencher().
function cibleEvenements(){
  const ecouteurs = {};
  return {
    addEventListener(type, fn){
      (ecouteurs[type] = ecouteurs[type] || []).push(fn);
    },
    removeEventListener(type, fn){
      ecouteurs[type] = (ecouteurs[type] || []).filter(f => f !== fn);
    },
    _declencher(type, evenement){
      (ecouteurs[type] || []).slice().forEach(fn => fn(evenement));
    }
  };
}

export const MONDES = [

// ================================================================
// PISTE JAVASCRIPT
// ================================================================
{
  id: 1, piste: 'js', nom: "Les variables", emoji: "📦",
  description: "variables, types, opérateurs",
  mascotte: grenouille("Elle saute de nénuphar en nénuphar et attrape des mouches 🪰. Tes variables lui disent exactement où sauter !"),
  niveaux: [
  {
    titre: "Ta première variable",
    lecon: `📖 Une <b>variable</b> est une boîte avec un nom, dans laquelle on range une valeur.
      On la crée avec le mot-clé <code>let</code> : <code>let age = 7;</code>
      Ensuite, on peut utiliser cette valeur partout grâce à son nom.
      Ici, la variable <code>position</code> dira à la grenouille sur quelle case sauter.
      🔍 <b>Astuce debug :</b> écris <code>parle(position)</code> pour afficher la valeur d'une variable
      dans la console du jeu (sous l'éditeur) — pratique pour vérifier ce que contient ton code.`,
    objectif: `Les cases de l'étang sont numérotées à partir de <b>0</b> (regarde les petites étiquettes).
      Donne à <code>position</code> la bonne valeur pour que la grenouille saute sur le nénuphar et attrape la mouche 🪰.`,
    decortiquer: [
      { titre: "Créer et réaffecter une variable", code:
`let sauts = 3;   // boîte "sauts", contient 3
let pas = 1;     // boîte "pas", contient 1
sauts = 5;       // on remplace : "sauts" contient maintenant 5` }
    ],
    exos: [
      { type: 'completer', enonce: `Complète le trou pour que la grenouille attrape <b>4</b> mouches.`,
        codeInitial: "let mouches = ___;", solution: "let mouches = 4;", extract: ['mouches'],
        verifie: v => v.mouches === 4 || "mouches doit valoir 4.",
        indice: "Écris le nombre 4 juste après le signe =." },
      { type: 'predire', enonce: `Après <code>let x = 2; x = 6;</code>, que vaut <code>x</code> ?`,
        options: ["2", "6", "8"], bonne: 1,
        explication: "La réaffectation remplace l'ancienne valeur : x vaut maintenant 6." },
      { type: 'bug', enonce: `Cette ligne plante : <code>let sauts 3;</code>. Corrige-la !`,
        codeInitial: "let sauts 3;", solution: "let sauts = 3;", extract: ['sauts'],
        verifie: v => v.sauts === 3 || "sauts doit valoir 3.",
        indice: "Il manque le signe = entre le nom et la valeur : let sauts = 3;" },
      { type: 'ecrire', enonce: `Déclare toi-même une variable <code>energie</code> valant <b>10</b>.`,
        codeInitial: "", solution: "let energie = 10;", extract: ['energie'],
        verifie: v => v.energie === 10 || "energie doit valoir 10.",
        indice: "Commence par let, puis le nom, puis = et la valeur : let energie = 10;" }
    ],
    codeInitial: "// L'étang est numéroté de 0 à 6.\n// La mouche est sur le nénuphar de la case 4.\n\nlet position = 0;\n",
    indice: "Écris le numéro de la case du nénuphar après le signe =. Les cases sont numérotées à partir de 0, donc la 5e case porte le numéro 4.",
    solution: "let position = 4;",
    etang: etang(7, 1, 0, 0, [[0, 0], [4, 0, 'mouche']]),
    extract: ['position'],
    after(v, sim){
      if (typeof v.position !== 'number')
        return "La variable position doit contenir un nombre. As-tu bien écrit let position = ... avec un chiffre ?";
      allerA(sim, v.position, 0);
    },
    check(sim){
      if (sim.frog.x === 4 && sim.mangees > 0) return true;
      return `La grenouille est sur la case ${sim.frog.x}, mais la mouche est sur la case 4 !`;
    }
  },
  {
    titre: "Les constantes",
    lecon: `📖 Quand une valeur ne doit <b>jamais changer</b>, on utilise <code>const</code> au lieu de <code>let</code> :
      <code>const vitesse = 10;</code>
      Essayer de modifier une constante provoque une erreur.
      On peut copier la valeur d'une variable dans une autre : <code>let b = a;</code>`,
    objectif: `La constante <code>cible</code> contient déjà la position du nénuphar.
      Donne sa valeur à <code>position</code> en utilisant <b>le nom de la constante</b>, pas le nombre directement !`,
    decortiquer: [
      { titre: "Une valeur qui ne bouge jamais", code:
`const distance = 2;  // fixe, ne changera jamais
saute(distance);     // bond de 2
// distance = 3;     // ❌ interdit : provoque une erreur !` }
    ],
    exos: [
      { type: 'completer', enonce: `Complète pour un saut de <b>2</b> cases.`,
        codeInitial: "const bond = ___;", solution: "const bond = 2;", extract: ['bond'],
        verifie: v => v.bond === 2 || "bond doit valoir 2.",
        indice: "Écris 2 après le signe =." },
      { type: 'predire', enonce: `Que fait <code>const n = 4; n = 5;</code> ?`,
        options: ["n vaut 5", "erreur", "n vaut 4"], bonne: 1,
        explication: "On ne peut pas réaffecter une const : JavaScript refuse et lève une erreur." },
      { type: 'predire', enonce: `Pour une valeur qui ne bouge <b>jamais</b>, on choisit… ?`,
        options: ["let", "const"], bonne: 1,
        explication: "const sert justement aux valeurs fixes ; let est pour ce qui change." },
      { type: 'ecrire', enonce: `Déclare une constante <code>nenuphars</code> valant <b>6</b>.`,
        codeInitial: "", solution: "const nenuphars = 6;", extract: ['nenuphars'],
        verifie: v => v.nenuphars === 6 || "nenuphars doit valoir 6.",
        indice: "Utilise const : const nenuphars = 6;" }
    ],
    codeInitial: "// Cette valeur ne changera jamais : c'est une constante.\nconst cible = 6;\n\n// Utilise la variable cible (pas le nombre directement !)\nlet position = 0;\n",
    indice: "Remplace 0 par le nom de la constante : position = cible (sans guillemets, c'est un nom de variable).",
    solution: "const cible = 6;\n\nlet position = cible;",
    etang: etang(8, 1, 0, 0, [[0, 0], [6, 0, 'mouche']]),
    extract: ['position'],
    requis: [{ re: /position\s*=\s*cible\b/, msg: "Utilise le nom de la constante : let position = cible;" }],
    after(v, sim){
      if (typeof v.position !== 'number')
        return "position doit recevoir un nombre — copie la valeur de cible !";
      allerA(sim, v.position, 0);
    },
    check(sim){
      if (sim.frog.x === 6 && sim.mangees > 0) return true;
      return `La grenouille est sur la case ${sim.frog.x}, mais la mouche est sur la case 6 !`;
    }
  },
  {
    titre: "Les opérateurs",
    lecon: `📖 JavaScript sait calculer ! Les <b>opérateurs</b> :
      <code>+</code> addition, <code>-</code> soustraction, <code>*</code> multiplication, <code>/</code> division.
      On peut ranger le résultat d'un calcul dans une variable :
      <code>let total = 3 + 2;</code> → total vaut 5.`,
    objectif: `La grenouille fait <b>2 bonds de 4 cases</b>.
      Calcule sa position finale avec une <b>multiplication</b> — n'écris pas 8 directement !`,
    decortiquer: [
      { titre: "Les quatre opérateurs", code:
`let a = 2 + 3;   // 5  (addition)
let b = 6 - 2;   // 4  (soustraction)
let c = 2 * 4;   // 8  (multiplication)
let d = 8 / 2;   // 4  (division)` }
    ],
    exos: [
      { type: 'predire', enonce: `Que vaut <code>s</code> après <code>let s = 3 * 2;</code> ?`,
        options: ["5", "6", "8"], bonne: 1,
        explication: "3 × 2 = 6 : l'étoile * est le signe de la multiplication." },
      { type: 'completer', enonce: `Complète le calcul pour obtenir <b>3</b>.`,
        codeInitial: "let sauts = 6 ___ 2;", solution: "let sauts = 6 / 2;", extract: ['sauts'],
        verifie: v => v.sauts === 3 || "sauts doit valoir 3.",
        indice: "6 divisé par 2 donne 3. La division s'écrit avec /." },
      { type: 'ecrire', enonce: `Écris <b>n'importe quel calcul</b> qui donne <b>4</b> (avec un opérateur).`,
        codeInitial: "let n = ___;", solution: "let n = 2 + 2;", extract: ['n'],
        verifie: (v, code) => (v.n === 4 && /[-+*/]/.test(code)) || "Il faut un CALCUL qui donne 4, par exemple 2 + 2.",
        indice: "Choisis deux nombres et un opérateur : 2 + 2, 2 * 2, 8 / 2…" },
      { type: 'bug', enonce: `Le joueur voulait <b>4</b> avec une addition simple, mais a écrit <code>let x = 2 ** 2;</code>. Corrige-le.`,
        codeInitial: "let x = 2 ** 2;", solution: "let x = 2 + 2;", extract: ['x'],
        verifie: (v, code) => (v.x === 4 && /\+/.test(code) && !/\*\*/.test(code)) || "Remplace ** par une addition simple : 2 + 2.",
        indice: "L'addition s'écrit avec un seul + : let x = 2 + 2;" }
    ],
    codeInitial: "// La grenouille fait 2 bonds de 4 cases.\n// Calcule sa position finale avec une multiplication.\n\nlet position = 0;\n",
    indice: "2 bonds de 4 cases = 2 * 4. En JavaScript, la multiplication s'écrit avec une étoile *.",
    solution: "let position = 2 * 4;",
    etang: etang(9, 1, 0, 0, [[0, 0], [8, 0, 'mouche']]),
    extract: ['position'],
    requis: [{ re: /position\s*=[^;\n]*[*+/-]/, msg: "Utilise un calcul avec un opérateur (comme *) au lieu d'écrire le nombre directement !" }],
    after(v, sim){
      if (typeof v.position !== 'number')
        return "position doit contenir le résultat d'un calcul (un nombre).";
      allerA(sim, v.position, 0);
    },
    check(sim){
      if (sim.frog.x === 8 && sim.mangees > 0) return true;
      return `La grenouille est sur la case ${sim.frog.x} au lieu de la case 8. Vérifie ton calcul !`;
    }
  },
  {
    titre: "Deux dimensions",
    lecon: `📖 On peut créer <b>plusieurs variables</b>, une par ligne.
      Pour se repérer dans un plan, on utilise deux nombres :
      <code>x</code> pour la colonne (de gauche à droite) et <code>y</code> pour la ligne (de haut en bas).
      Les deux commencent à 0, comme les cases de l'étang.`,
    objectif: `L'étang est maintenant en 2D ! Chaque case affiche ses coordonnées <code>x,y</code>.
      Règle <code>x</code> et <code>y</code> pour atterrir sur le nénuphar de la mouche 🪰.`,
    decortiquer: [
      { titre: "Deux nombres pour se repérer", code:
`let x = 2;   // colonne : de gauche à droite, à partir de 0
let y = 1;   // ligne   : de haut en bas, à partir de 0
// la grenouille vise la 3e colonne, 2e ligne` }
    ],
    exos: [
      { type: 'completer', enonce: `Complète pour viser la <b>colonne 4</b>.`,
        codeInitial: "let x = ___;", solution: "let x = 4;", extract: ['x'],
        verifie: v => v.x === 4 || "x doit valoir 4.",
        indice: "La colonne, c'est x. Écris 4 après le =." },
      { type: 'predire', enonce: `La case tout en haut à gauche a les coordonnées… ?`,
        options: ["(1,1)", "(0,0)", "(0,1)"], bonne: 1,
        explication: "Colonnes et lignes commencent à 0 : le coin haut-gauche est donc (0,0)." },
      { type: 'ecrire', enonce: `Place la grenouille à la <b>colonne 3</b>, <b>ligne 2</b>.`,
        codeInitial: "", solution: "let x = 3;\nlet y = 2;", extract: ['x', 'y'],
        verifie: v => (v.x === 3 && v.y === 2) || "Il faut x = 3 (colonne) et y = 2 (ligne).",
        indice: "Deux variables : let x = 3; puis let y = 2;" },
      { type: 'bug', enonce: `Le joueur a tout écrit sur une ligne : <code>let x = 4 let y = 3</code>. Corrige-le.`,
        codeInitial: "let x = 4 let y = 3", solution: "let x = 4;\nlet y = 3;", extract: ['x', 'y'],
        verifie: v => (v.x === 4 && v.y === 3) || "Il faut x = 4 et y = 3.",
        indice: "Sépare les deux déclarations : un point-virgule ; (ou un saut de ligne) après chaque valeur." }
    ],
    codeInitial: "// x = la colonne (de gauche à droite, à partir de 0)\n// y = la ligne (de haut en bas, à partir de 0)\n\nlet x = 0;\nlet y = 0;\n",
    indice: "Regarde les petites étiquettes sur les cases : la mouche est à la colonne 4 et la ligne 3, donc x = 4 et y = 3.",
    solution: "let x = 4;\nlet y = 3;",
    etang: etang(6, 5, 0, 0, [[0, 0], [4, 3, 'mouche']], [[2, 2, 'rocher']]),
    extract: ['x', 'y'],
    after(v, sim){
      if (typeof v.x !== 'number' || typeof v.y !== 'number')
        return "x et y doivent tous les deux contenir des nombres.";
      allerA(sim, v.x, v.y);
    },
    check(sim){
      if (sim.frog.x === 4 && sim.frog.y === 3 && sim.mangees > 0) return true;
      return `La grenouille est en (${sim.frog.x},${sim.frog.y}), mais la mouche est en (4,3) !`;
    }
  },
  {
    titre: "Les types de valeurs",
    lecon: `📖 Une variable peut contenir différents <b>types</b> de valeurs :
      un <b>nombre</b> (<code>42</code>), une <b>chaîne de caractères</b> — du texte entre guillemets (<code>"salut"</code>),
      ou un <b>booléen</b> — vrai ou faux (<code>true</code> / <code>false</code>).
      Le type détermine ce qu'on peut faire avec la valeur.`,
    objectif: `Trois variables à régler : <code>position</code> = la case de la mouche (un nombre),
      <code>nom</code> = un nom pour ta grenouille (un texte <b>entre guillemets</b>),
      et <code>pretASauter</code> = <code>true</code>, sinon la grenouille refuse de bouger !`,
    decortiquer: [
      { titre: "Trois types de valeurs", code:
`let n = 42;         // un nombre
let mot = "salut";  // une chaîne de caractères (guillemets obligatoires !)
let pret = true;    // un booléen : true ou false` },
      { titre: "Le piège des guillemets", code:
`let mot = "gauche";   // texte : les guillemets sont obligatoires
let vide = "";        // chaîne vide, mais valide
// let faux = gauche; // ❌ sans guillemets = variable inconnue` }
    ],
    exos: [
      { type: 'bug', enonce: `<code>let dir = droite;</code> plante. Corrige-le pour ranger le <b>texte</b> droite.`,
        codeInitial: "let dir = droite;", solution: "let dir = \"droite\";", extract: ['dir'],
        verifie: v => v.dir === "droite" || "dir doit contenir le texte \"droite\" (avec les guillemets).",
        indice: "Sans guillemets, JavaScript croit que droite est une variable. Entoure-le : \"droite\"." },
      { type: 'predire', enonce: `<code>"3"</code> est-il un nombre ou du texte ?`,
        options: ["un nombre", "du texte"], bonne: 1,
        explication: "Tout ce qui est entre guillemets est du texte (une chaîne), même si ça ressemble à un nombre." },
      { type: 'completer', enonce: `Complète pour que <code>nom</code> contienne le mot <b>Kiki</b>.`,
        codeInitial: "let nom = ___;", solution: "let nom = \"Kiki\";", extract: ['nom'],
        verifie: v => v.nom === "Kiki" || "nom doit contenir le texte \"Kiki\".",
        indice: "Du texte se met entre guillemets : \"Kiki\"." },
      { type: 'ecrire', enonce: `Déclare <code>pret</code> valant le <b>booléen</b> vrai.`,
        codeInitial: "", solution: "let pret = true;", extract: ['pret'],
        verifie: v => v.pret === true || "pret doit valoir true (sans guillemets, c'est un booléen).",
        indice: "true s'écrit sans guillemets : let pret = true;" }
    ],
    codeInitial: "// Trois types différents ici.\n// 1. position - un nombre (la case de la mouche)\n// 2. nom - un texte entre guillemets (le nom de ta grenouille)\n// 3. pretASauter - un booléen (true ou false)\n\nlet position = 0;\nlet nom = \"\";\nlet pretASauter = false;\n",
    indice: "Trois choses à modifier : position = 5, un nom entre guillemets comme \"Kermit\", et pretASauter = true (sans guillemets, c'est un booléen).",
    solution: "let position = 5;\nlet nom = \"Kermit\";\nlet pretASauter = true;",
    etang: etang(7, 1, 0, 0, [[0, 0], [5, 0, 'mouche']]),
    extract: ['position', 'nom', 'pretASauter'],
    after(v, sim){
      if (typeof v.position !== 'number') return "position doit être un nombre.";
      if (typeof v.nom !== 'string' || v.nom.length === 0)
        return "nom doit être un texte non vide, entre guillemets. Exemple : \"Kermit\".";
      if (v.pretASauter !== true)
        return "La grenouille n'est pas prête ! pretASauter doit valoir true (sans guillemets).";
      allerA(sim, v.position, 0);
    },
    check(sim){
      if (sim.frog.x === 5 && sim.mangees > 0) return true;
      return `La grenouille est sur la case ${sim.frog.x}, mais la mouche est sur la case 5 !`;
    },
    bravo(v){ return `🎉 Bravo, <b>${echapper(v.nom)}</b> a attrapé la mouche ! Tu maîtrises les bases.`; }
  }
  ]
},
{
  id: 2, piste: 'js', nom: "Les conditions", emoji: "🔀",
  description: "if/else, comparaisons, ternaires, && et ||",
  mascotte: {
    emoji: '🐢', nom: 'la tortue', verbe: 'avance()', butin: '🥬',
    pouvoir: "Lente et prudente, la tortue n'avance QUE si les conditions sont bonnes. Guide-la vers la laitue 🥬 avec if/else, en évitant l'eau profonde, les rochers 🪨 et les serpents 🐍 !",
    bulleMiam: 'Croc ! 🥬',
    bulleAttend: 'Prudence… 😌',
    msgDanger: "🐍 Aïe ! Un serpent attendait sur ce nénuphar et a mordu la tortue !",
    msgHorsLimites: "😱 La tortue est sortie de l'étang ! Vérifie tes valeurs.",
    msgChute: x => `💦 Plouf ! La tortue a coulé dans l'eau profonde (case ${x}). Elle ne peut avancer que sur les nénuphars !`
  },
  niveaux: [
  {
    titre: "Le if",
    lecon: `📖 Avec <code>if</code>, ton code peut <b>prendre des décisions</b> :
      <code>if (condition) { ... }</code> — le bloc entre accolades ne s'exécute que si la condition est vraie.
      Pour comparer deux valeurs, on utilise le triple égal : <code>===</code>
      (le simple <code>=</code> sert à ranger une valeur, pas à comparer !).`,
    objectif: `La tortue rêve de la laitue 🥬, mais elle n'avance que si la voie est sûre.
      La variable <code>caseSuivante</code> vaut <code>"nenuphar"</code> ou <code>"eau"</code>.
      Appelle <code>avance()</code> <b>seulement</b> si c'est un nénuphar — sinon, plouf !`,
    decortiquer: [
      { titre: "Une décision avec if", code:
`let feu = "vert";
let passe = false;
if (feu === "vert") {   // === compare deux valeurs
  passe = true;         // exécuté seulement si la condition est vraie
}
// passe vaut true` }
    ],
    exos: [
      { type: 'completer', enonce: `La case est un nénuphar : fais passer <code>sur</code> à <b>true</b>.`,
        env: { caseSuivante: "nenuphar" }, extract: ['sur'],
        codeInitial: "let sur = false;\nif (caseSuivante === \"nenuphar\") {\n  sur = ___;\n}",
        solution: "let sur = false;\nif (caseSuivante === \"nenuphar\") {\n  sur = true;\n}",
        verifie: v => v.sur === true || "sur doit valoir true quand la case est un nénuphar.",
        indice: "Dans le bloc du if, écris sur = true;" },
      { type: 'predire', enonce: `Pour <b>comparer</b> deux valeurs dans un <code>if</code>, on écrit… ?`,
        options: ["=", "==", "==="], bonne: 2,
        explication: "=== compare deux valeurs ; un seul = sert à RANGER une valeur dans une variable." },
      { type: 'bug', enonce: `Le joueur voulait comparer, mais a écrit un seul <code>=</code>. Corrige-le.`,
        env: { couleur: "vert" }, extract: ['go'],
        codeInitial: "let go = false;\nif (couleur = \"vert\") {\n  go = true;\n}",
        solution: "let go = false;\nif (couleur === \"vert\") {\n  go = true;\n}",
        verifie: (v, code) => (v.go === true && /===/.test(code)) || "Compare avec === (trois signes égal), pas avec un seul =.",
        indice: "Remplace le = de la condition par === : if (couleur === \"vert\")." },
      { type: 'ecrire', enonce: `Écris un <code>if</code> qui met <code>avance</code> à <b>true</b> si <code>terrain</code> vaut <code>"sol"</code>.`,
        env: { terrain: "sol" }, extract: ['avance'],
        codeInitial: "let avance = false;\n// écris ton if ici\n",
        solution: "let avance = false;\nif (terrain === \"sol\") {\n  avance = true;\n}",
        verifie: (v, code) => (v.avance === true && /\bif\b/.test(code)) || "Utilise un if qui met avance à true quand terrain vaut \"sol\".",
        indice: "if (terrain === \"sol\") { avance = true; }" }
    ],
    codeInitial: "// caseSuivante vaut \"nenuphar\" ou \"eau\"\n// avance() fait avancer la tortue d'une case\n\nif (caseSuivante === \"???\") {\n  avance();\n}\n",
    indice: "Remplace ??? par nenuphar (en gardant les guillemets). La comparaison s'écrit avec trois signes égal : ===.",
    solution: "if (caseSuivante === \"nenuphar\") {\n  avance();\n}",
    requis: [{ re: /\bif\s*\(/, msg: "Utilise une instruction if ( ... ) { ... } !" }],
    scenarios: [
      { label: "la case suivante est un nénuphar", env: { caseSuivante: "nenuphar" },
        etang: etang(5, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) },
      { label: "la case suivante est de l'eau", env: { caseSuivante: "eau" },
        etang: etang(5, 1, 0, 0, [[0, 0]]) }
    ],
    api(sim){
      return { avance: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
    },
    check(sim, v, env){
      if (env.caseSuivante === "nenuphar"){
        if (sim.frog.x === 1) return true;
        return "La case suivante est un nénuphar : la tortue aurait dû avancer ! Appelle avance() dans le if.";
      }
      if (sim.frog.x === 0) return true;
      return "La case suivante est de l'eau profonde : la tortue ne devait pas bouger !";
    }
  },
  {
    titre: "if / else",
    lecon: `📖 <code>else</code> veut dire « sinon » :
      <code>if (condition) { planA } else { planB }</code>
      Si la condition est vraie, le plan A s'exécute ; sinon c'est le plan B.
      Exactement un des deux blocs s'exécute, jamais les deux.`,
    objectif: `La variable <code>terrain</code> vaut <code>"nenuphar"</code> ou <code>"rocher"</code>.
      Si c'est un nénuphar, <code>avance()</code>. Sinon, <code>attends()</code> sagement — se cogner à un rocher 🪨, ça fait mal, même avec une carapace !`,
    decortiquer: [
      { titre: "Un plan A et un plan B", code:
`let heure = 21;
let action = "";
if (heure < 20) {
  action = "jouer";   // exécuté si la condition est vraie
} else {
  action = "dormir";  // exécuté SINON
}
// action vaut "dormir" (exactement un bloc s'exécute)` }
    ],
    exos: [
      { type: 'completer', enonce: `Complète le <code>else</code> pour que <code>plan</code> vaille <b>"B"</b> quand ce n'est pas ouvert.`,
        env: { ouvert: false }, extract: ['plan'],
        codeInitial: "let plan = \"\";\nif (ouvert === true) {\n  plan = \"A\";\n} else {\n  plan = ___;\n}",
        solution: "let plan = \"\";\nif (ouvert === true) {\n  plan = \"A\";\n} else {\n  plan = \"B\";\n}",
        verifie: v => v.plan === "B" || "Dans le else, plan doit valoir \"B\".",
        indice: "Dans le bloc else : plan = \"B\";" },
      { type: 'predire', enonce: `Avec <code>if (false) { a = 1 } else { a = 2 }</code>, que vaut <code>a</code> ?`,
        options: ["1", "2", "rien"], bonne: 1,
        explication: "La condition est fausse, donc c'est le bloc else qui s'exécute : a vaut 2." },
      { type: 'bug', enonce: `Le joueur a écrit <code>elif</code> — ça n'existe pas en JavaScript. Corrige.`,
        env: { pluie: true }, extract: ['sortie'],
        codeInitial: "let sortie = \"dehors\";\nif (pluie === true) {\n  sortie = \"dedans\";\n} elif {\n  sortie = \"dehors\";\n}",
        solution: "let sortie = \"dehors\";\nif (pluie === true) {\n  sortie = \"dedans\";\n} else {\n  sortie = \"dehors\";\n}",
        verifie: (v, code) => (v.sortie === "dedans" && !/elif/.test(code)) || "En JavaScript, « sinon » s'écrit else, pas elif.",
        indice: "Remplace elif par else (et enlève ses conditions)." },
      { type: 'ecrire', enonce: `Écris un <code>if/else</code> : si <code>note</code> ≥ 10, <code>resultat</code> vaut <b>"reçu"</b>, sinon <b>"raté"</b>.`,
        env: { note: 7 }, extract: ['resultat'],
        codeInitial: "let resultat = \"\";\n// ton if/else ici\n",
        solution: "let resultat = \"\";\nif (note >= 10) {\n  resultat = \"reçu\";\n} else {\n  resultat = \"raté\";\n}",
        verifie: (v, code) => (v.resultat === "raté" && /\belse\b/.test(code)) || "Avec note = 7, resultat doit valoir \"raté\" (via un else).",
        indice: "if (note >= 10) { resultat = \"reçu\"; } else { resultat = \"raté\"; }" }
    ],
    codeInitial: "// terrain vaut \"nenuphar\" ou \"rocher\"\n// avance()  - avance d'une case\n// attends() - la tortue attend sagement\n\nif (terrain === \"nenuphar\") {\n  // ...\n} else {\n  // ...\n}\n",
    indice: "Mets avance(); dans le premier bloc entre accolades, et attends(); dans le bloc du else.",
    solution: "if (terrain === \"nenuphar\") {\n  avance();\n} else {\n  attends();\n}",
    requis: [{ re: /\belse\b/, msg: "Utilise un bloc else pour le cas du rocher !" }],
    scenarios: [
      { label: "le terrain est un nénuphar", env: { terrain: "nenuphar" },
        etang: etang(5, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) },
      { label: "le terrain est un rocher", env: { terrain: "rocher" },
        etang: etang(5, 1, 0, 0, [[0, 0]], [[1, 0, 'rocher']]) }
    ],
    api(sim){
      return {
        avance: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
        attends: () => attendre(sim)
      };
    },
    check(sim, v, env){
      if (env.terrain === "nenuphar"){
        if (sim.frog.x === 1) return true;
        return "C'est un nénuphar : la tortue devait avancer dessus !";
      }
      if (sim.cogne) return "Ouille ! La tortue s'est cognée contre le rocher. Appelle attends() dans le bloc else !";
      if (!sim.attendu) return "Face à un rocher, la tortue doit appeler attends() !";
      return true;
    }
  },
  {
    titre: "Comparer des nombres",
    lecon: `📖 Pour comparer des nombres :
      <code>&gt;</code> plus grand, <code>&lt;</code> plus petit,
      <code>&gt;=</code> plus grand ou égal, <code>&lt;=</code> plus petit ou égal.
      Ces comparaisons donnent un booléen (<code>true</code> ou <code>false</code>),
      parfait pour un <code>if</code> : <code>if (age &gt;= 18) { ... }</code>`,
    objectif: `La variable <code>energie</code> contient un nombre entre 0 et 10.
      Si <code>energie</code> est <b>supérieure ou égale à 5</b>, fais un <code>grandPas()</code> (3 cases d'un coup).
      Sinon, un <code>petitPas()</code> (1 case) — un grand pas épuiserait la tortue !`,
    decortiquer: [
      { titre: "Comparer des nombres", code:
`let age = 15;
let acces = age >= 18;   // >= : supérieur ou égal → false ici
let mineur = age < 18;   // <  : strictement plus petit → true
// une comparaison donne un booléen (true / false)` }
    ],
    exos: [
      { type: 'predire', enonce: `Que vaut <code>7 &gt;= 5</code> ?`,
        options: ["true", "false", "7"], bonne: 0,
        explication: "7 est supérieur ou égal à 5, donc la comparaison vaut true." },
      { type: 'completer', enonce: `Complète l'opérateur pour tester « <code>score</code> <b>strictement plus grand</b> que 100 ».`,
        env: { score: 150 }, extract: ['gagne'],
        codeInitial: "let gagne = score ___ 100;",
        solution: "let gagne = score > 100;",
        verifie: (v, code) => (v.gagne === true && />/.test(code) && !/>=/.test(code)) || "Utilise > (strictement plus grand) : score > 100.",
        indice: "« Strictement plus grand » s'écrit avec un seul chevron : >." },
      { type: 'bug', enonce: `Le joueur voulait « au moins 5 » mais a écrit <code>&gt; 5</code> (qui exclut 5). Corrige pour inclure 5.`,
        env: { energie: 5 }, extract: ['assez'],
        codeInitial: "let assez = energie > 5;",
        solution: "let assez = energie >= 5;",
        verifie: (v, code) => (v.assez === true && />=/.test(code)) || "« Au moins 5 » inclut 5 : utilise >= .",
        indice: "Pour inclure la valeur 5, utilise >= (supérieur OU égal)." },
      { type: 'ecrire', enonce: `Écris <code>ouvert</code> = vrai si <code>heure</code> est <b>entre 9 et 17 inclus</b> (utilise <code>&&</code>).`,
        env: { heure: 12 }, extract: ['ouvert'],
        codeInitial: "let ouvert = ___;",
        solution: "let ouvert = heure >= 9 && heure <= 17;",
        verifie: (v, code) => (v.ouvert === true && /&&/.test(code)) || "Combine deux comparaisons avec && : heure >= 9 && heure <= 17.",
        indice: "Deux conditions reliées par && : heure >= 9 && heure <= 17." }
    ],
    codeInitial: "// energie contient un nombre entre 0 et 10\n// grandPas() - 3 cases d'un coup (fatigant !)\n// petitPas() - une seule case\n\n// Fais un grand pas si l'energie est suffisante, sinon un petit pas\n",
    indice: "if (energie >= 5) { grandPas(); } else { petitPas(); }  — la comparaison « supérieur ou égal » s'écrit >=.",
    solution: "if (energie >= 5) {\n  grandPas();\n} else {\n  petitPas();\n}",
    requis: [
      { re: /\bif\s*\(/, msg: "Utilise une instruction if !" },
      { re: /(>=|<=|>|<)/, msg: "Compare energie avec un opérateur comme >= !" }
    ],
    scenarios: [
      { label: "energie vaut 8 (en pleine forme)", env: { energie: 8 },
        etang: etang(5, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) },
      { label: "energie vaut 2 (fatiguée)", env: { energie: 2 },
        etang: etang(5, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) }
    ],
    api(sim){
      return {
        grandPas: () => allerA(sim, sim.frog.x + 3, sim.frog.y),
        petitPas: () => allerA(sim, sim.frog.x + 1, sim.frog.y)
      };
    },
    check(sim, v, env){
      if (env.energie >= 5){
        if (sim.frog.x === 3) return true;
        return `Avec energie = ${env.energie}, la tortue a assez de force pour un grandPas() jusqu'à la case 3 !`;
      }
      if (sim.frog.x === 1) return true;
      return `Avec energie = ${env.energie}, un grand pas est trop fatigant ! Fais un petitPas().`;
    }
  },
  {
    titre: "L'opérateur ternaire",
    lecon: `📖 Le <b>ternaire</b> est un mini if/else qui <b>produit une valeur</b> :
      <code>condition ? valeurSiVrai : valeurSiFaux</code>
      Exemple : <code>let prix = age &lt; 12 ? 5 : 10;</code>
      → prix vaut 5 pour les enfants, 10 sinon. Pratique pour choisir entre deux valeurs en une ligne !`,
    objectif: `La variable <code>distance</code> contient le nombre de cases jusqu'à la laitue 🥬,
      mais la tortue ne peut pas avancer de <b>plus de 4 cases</b> d'un coup.
      Avec un ternaire, donne à <code>pas</code> la valeur de <code>distance</code> si elle est ≤ 4, et 4 sinon.`,
    decortiquer: [
      { titre: "Un if/else qui produit une valeur", code:
`let age = 8;
let prix = age < 12 ? 5 : 10;   // condition ? siVrai : siFaux
// age < 12 est vrai → prix vaut 5
// (équivaut à un if/else, mais en une seule expression)` }
    ],
    exos: [
      { type: 'predire', enonce: `Que vaut <code>let m = 3 &gt; 5 ? "oui" : "non";</code> ?`,
        options: ['"oui"', '"non"', '3'], bonne: 1,
        explication: "3 > 5 est faux, donc le ternaire renvoie la valeur d'après les deux-points : \"non\"." },
      { type: 'completer', enonce: `Complète le ternaire : <code>tarif</code> vaut <b>0</b> si <code>membre</code> est vrai, sinon <b>20</b>.`,
        env: { membre: true }, extract: ['tarif'],
        codeInitial: "let tarif = membre ? ___ : 20;",
        solution: "let tarif = membre ? 0 : 20;",
        verifie: v => v.tarif === 0 || "Quand membre est vrai, tarif doit valoir 0.",
        indice: "La valeur « si vrai » va juste après le ? : membre ? 0 : 20." },
      { type: 'bug', enonce: `Ce ternaire utilise <code>;</code> au lieu de <code>:</code>. Corrige-le.`,
        env: { pluie: false }, extract: ['sac'],
        codeInitial: "let sac = pluie ? \"parapluie\" ; \"lunettes\";",
        solution: "let sac = pluie ? \"parapluie\" : \"lunettes\";",
        verifie: (v, code) => (v.sac === "lunettes" && /\?[^;]*:/.test(code)) || "Un ternaire sépare ses deux valeurs par deux-points : condition ? a : b.",
        indice: "Remplace le point-virgule du milieu par deux-points :" },
      { type: 'ecrire', enonce: `Avec un ternaire, écris <code>etat</code> = <b>"chaud"</b> si <code>temp</code> &gt; 25, sinon <b>"frais"</b>.`,
        env: { temp: 30 }, extract: ['etat'],
        codeInitial: "let etat = ___;",
        solution: "let etat = temp > 25 ? \"chaud\" : \"frais\";",
        verifie: (v, code) => (v.etat === "chaud" && /\?/.test(code) && /:/.test(code)) || "Utilise un ternaire : temp > 25 ? \"chaud\" : \"frais\".",
        indice: "condition ? siVrai : siFaux → temp > 25 ? \"chaud\" : \"frais\"." }
    ],
    codeInitial: "// La variable distance contient le nombre de cases a franchir.\n// Mais la tortue ne peut pas avancer de plus de 4 cases d'un coup !\n// Remplace 0 par une expression ternaire.\n\nlet pas = 0;\n",
    indice: "La forme du ternaire : let pas = condition ? valeurSiVrai : valeurSiFaux. Ici la condition est distance <= 4.",
    solution: "let pas = distance <= 4 ? distance : 4;",
    requis: [
      { re: /\?/, msg: "Utilise un opérateur ternaire : condition ? valeurA : valeurB" },
      { re: /:/, msg: "Il manque le deux-points du ternaire : condition ? valeurA : valeurB" }
    ],
    scenarios: [
      { label: "distance vaut 3 (cible proche)", env: { distance: 3 },
        etang: etang(6, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) },
      { label: "distance vaut 6 (cible trop loin)", env: { distance: 6 },
        etang: etang(7, 1, 0, 0, [[0, 0], [4, 0], [6, 0, 'mouche']]) }
    ],
    extract: ['pas'],
    after(v, sim){
      if (typeof v.pas !== 'number')
        return "pas doit contenir un nombre calculé avec le ternaire.";
      allerA(sim, sim.frog.x + v.pas, sim.frog.y);
    },
    check(sim, v, env){
      const attendu = env.distance <= 4 ? env.distance : 4;
      if (sim.frog.x === attendu) return true;
      return `Avec distance = ${env.distance}, le pas devrait être de ${attendu} cases, mais la tortue est sur la case ${sim.frog.x}.`;
    }
  },
  {
    titre: "ET logique (&&)",
    lecon: `📖 On peut <b>combiner des conditions</b> :
      <code>a && b</code> est vrai si <b>les deux</b> sont vraies (ET),
      <code>a || b</code> est vrai si <b>au moins une</b> est vraie (OU),
      <code>!a</code> inverse un booléen (NON).
      Exemple : <code>if (faim && !danger) { manger(); }</code>`,
    objectif: `Deux variables : <code>caseSuivante</code> (<code>"nenuphar"</code> ou <code>"eau"</code>)
      et <code>serpent</code> (<code>true</code> s'il y a un serpent 🐍 dessus).
      Avance <b>seulement</b> si la case est un nénuphar <b>ET</b> qu'il n'y a pas de serpent !`,
    decortiquer: [
      { titre: "Combiner des conditions", code:
`let faim = true;
let danger = false;
let mange = faim && !danger;   // && : ET (les deux vrais) ; ! : NON (inverse)
// faim est vrai ET danger inversé est vrai → mange vaut true
let bouge = faim || danger;    // || : OU (au moins un vrai) → true` }
    ],
    exos: [
      { type: 'predire', enonce: `Que vaut <code>true && false</code> ?`,
        options: ["true", "false"], bonne: 1,
        explication: "&& (ET) n'est vrai que si LES DEUX côtés sont vrais ; ici l'un est faux." },
      { type: 'predire', enonce: `Que vaut <code>false || true</code> ?`,
        options: ["true", "false"], bonne: 0,
        explication: "|| (OU) est vrai dès qu'AU MOINS UN côté est vrai." },
      { type: 'completer', enonce: `Avance seulement si nénuphar <b>ET</b> pas de serpent : complète l'opérateur.`,
        env: { caseSuivante: "nenuphar", serpent: false }, extract: ['avance'],
        codeInitial: "let avance = caseSuivante === \"nenuphar\" ___ serpent === false;",
        solution: "let avance = caseSuivante === \"nenuphar\" && serpent === false;",
        verifie: (v, code) => (v.avance === true && /&&/.test(code)) || "Il faut les DEUX conditions : relie-les avec &&.",
        indice: "« ET » s'écrit && : ... === \"nenuphar\" && serpent === false." },
      { type: 'ecrire', enonce: `Écris <code>ok</code> = vrai si <code>age</code> ≥ 18 <b>OU</b> <code>accompagne</code> est vrai (utilise <code>||</code>).`,
        env: { age: 15, accompagne: true }, extract: ['ok'],
        codeInitial: "let ok = ___;",
        solution: "let ok = age >= 18 || accompagne === true;",
        verifie: (v, code) => (v.ok === true && /\|\|/.test(code)) || "Utilise || (OU) : age >= 18 || accompagne === true.",
        indice: "« OU » s'écrit || : age >= 18 || accompagne === true." }
    ],
    codeInitial: "// caseSuivante vaut \"nenuphar\" ou \"eau\"\n// serpent vaut true ou false\n// Avance seulement si nenuphar ET pas de serpent !\n\n",
    indice: "Combine les deux conditions avec && : caseSuivante === \"nenuphar\" && serpent === false (ou !serpent).",
    solution: "if (caseSuivante === \"nenuphar\" && serpent === false) {\n  avance();\n}",
    requis: [{ re: /&&/, msg: "Combine les deux conditions avec l'opérateur && !" }],
    scenarios: [
      { label: "un nénuphar, pas de serpent", env: { caseSuivante: "nenuphar", serpent: false },
        etang: etang(5, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) },
      { label: "un nénuphar avec un serpent dessus", env: { caseSuivante: "nenuphar", serpent: true },
        etang: etang(5, 1, 0, 0, [[0, 0], [1, 0, 'serpent']]) },
      { label: "de l'eau, pas de serpent", env: { caseSuivante: "eau", serpent: false },
        etang: etang(5, 1, 0, 0, [[0, 0]]) }
    ],
    api(sim){
      return { avance: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
    },
    check(sim, v, env){
      const doitAvancer = env.caseSuivante === "nenuphar" && !env.serpent;
      if (doitAvancer){
        if (sim.frog.x === 1) return true;
        return "La voie est libre : la tortue aurait dû avancer !";
      }
      if (sim.frog.x === 0) return true;
      return "La tortue ne devait pas bouger dans cette situation !";
    },
    bravo(){ return "🎉 Magnifique ! Tu as terminé le monde des conditions. La tortue prudente te remercie 🐢🥬"; }
  }
  ]
},
{
  id: 3, piste: 'js', nom: "Les boucles", emoji: "🔁",
  description: "for, while, break/continue, for...of",
  mascotte: {
    emoji: '🐝', nom: "l'abeille", verbe: 'vole()', butin: '🌸',
    obstacle: '🕸️',
    pouvoir: "L'abeille butine en boucle ! De fleur en fleur 🌸, elle récolte le pollen sans que tu réécrives ton code — mais gare aux toiles d'araignée 🕸️ !",
    bulleMiam: 'Du pollen ! 🌸',
    bulleOuille: 'Une toile ! 😵',
    msgHorsLimites: "😱 L'abeille s'est envolée hors de l'étang ! Vérifie tes valeurs.",
    msgChute: x => `💦 Splash ! L'abeille est tombée dans l'eau (case ${x}), les ailes trempées. Elle ne peut se poser que sur les nénuphars !`
  },
  niveaux: [
  {
    titre: "La boucle for",
    lecon: `📖 Une <b>boucle</b> répète des instructions. La boucle <code>for</code> :
      <code>for (let i = 0; i &lt; 5; i++) { ... }</code>
      → « pars de i = 0, continue tant que i &lt; 5, et ajoute 1 à i à chaque tour ».
      Le bloc entre accolades s'exécute donc 5 fois.`,
    objectif: `La fleur 🌸 est sur la case 5. Plutôt que d'écrire <code>vole()</code> cinq fois,
      écris une <b>boucle for</b> qui appelle <code>vole()</code> 5 fois !`,
    decortiquer: [
      { titre: "Répéter avec for", code:
`for (let i = 0; i < 3; i++) {   // pars de 0, tant que i<3, +1 par tour
  // i vaut 0, puis 1, puis 2
}
// le bloc s'exécute 3 fois` }
    ],
    exos: [
      { type: 'predire', enonce: `Combien de fois s'exécute <code>for (let i = 0; i &lt; 4; i++)</code> ?`,
        options: ["3", "4", "5"], bonne: 1,
        explication: "i prend les valeurs 0, 1, 2, 3 (tant que i < 4) : 4 tours." },
      { type: 'completer', enonce: `Complète la limite pour faire <b>5 tours</b> (n doit valoir 5).`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfor (let i = 0; i < ___; i++) {\n  n = n + 1;\n}",
        solution: "let n = 0;\nfor (let i = 0; i < 5; i++) {\n  n = n + 1;\n}",
        verifie: v => v.n === 5 || "La boucle doit tourner 5 fois : n vaut " + v.n + ".",
        indice: "Pour 5 tours en partant de 0, la condition est i < 5." },
      { type: 'bug', enonce: `Cette boucle ne s'arrête jamais : le compteur va dans le mauvais sens. Corrige.`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfor (let i = 0; i < 3; i--) {\n  n = n + 1;\n}",
        solution: "let n = 0;\nfor (let i = 0; i < 3; i++) {\n  n = n + 1;\n}",
        verifie: (v, code) => (v.n === 3 && /i\+\+/.test(code)) || "Le compteur doit AUGMENTER : utilise i++.",
        indice: "i-- diminue i, donc i < 3 reste toujours vrai. Mets i++." },
      { type: 'ecrire', enonce: `Écris une boucle <code>for</code> qui exécute <b>6 fois</b> <code>pas = pas + 1</code>.`,
        extract: ['pas'],
        codeInitial: "let pas = 0;\n// ta boucle for ici\n",
        solution: "let pas = 0;\nfor (let i = 0; i < 6; i++) {\n  pas = pas + 1;\n}",
        verifie: (v, code) => (v.pas === 6 && /\bfor\b/.test(code)) || "Après 6 tours, pas doit valoir 6.",
        indice: "for (let i = 0; i < 6; i++) { pas = pas + 1; }" }
    ],
    codeInitial: "// vole() avance l'abeille d'une case.\n// Remplace ces appels par une boucle qui vole 5 fois !\n\nvole();\n",
    indice: "for (let i = 0; i < 5; i++) { vole(); }  — le bloc entre accolades s'exécute 5 fois.",
    solution: "for (let i = 0; i < 5; i++) {\n  vole();\n}",
    requis: [{ re: /\bfor\s*\(/, msg: "Utilise une boucle for ( ... ) { ... } !" }],
    etang: etang(7, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0, 'mouche']]),
    api(sim){
      return { vole: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
    },
    check(sim){
      if (sim.frog.x === 5 && sim.mangees > 0) return true;
      return `L'abeille s'est arrêtée sur la case ${sim.frog.x} au lieu de la case 5. Compte les tours de ta boucle !`;
    }
  },
  {
    titre: "La boucle while",
    lecon: `📖 La boucle <code>while</code> répète <b>tant qu'une condition est vraie</b> :
      <code>while (condition) { ... }</code>
      On l'utilise quand on ne sait pas d'avance combien de tours il faudra.
      ⚠️ Si la condition ne devient jamais fausse… boucle infinie !`,
    objectif: `La fonction <code>position()</code> te donne la case actuelle de l'abeille.
      Avec un <code>while</code>, fais-la voler <b>tant que</b> <code>position()</code> est plus petite que 6.`,
    decortiquer: [
      { titre: "Répéter tant que…", code:
`let n = 0;
while (n < 3) {    // répète TANT QUE la condition est vraie
  n = n + 1;       // n : 1, 2, 3
}
// 3 < 3 est faux → on sort. n vaut 3` }
    ],
    exos: [
      { type: 'predire', enonce: `Après <code>let n = 0; while (n &lt; 3) { n++; }</code>, que vaut <code>n</code> ?`,
        options: ["2", "3", "l'infini"], bonne: 1,
        explication: "n monte à 3 ; comme 3 < 3 est faux, la boucle s'arrête. n vaut 3." },
      { type: 'completer', enonce: `Complète la condition pour s'arrêter quand <code>x</code> atteint <b>5</b>.`,
        extract: ['x'],
        codeInitial: "let x = 0;\nwhile (x ___ 5) {\n  x = x + 1;\n}",
        solution: "let x = 0;\nwhile (x < 5) {\n  x = x + 1;\n}",
        verifie: (v, code) => (v.x === 5 && /</.test(code)) || "La boucle doit tourner tant que x < 5.",
        indice: "Continue tant que x est plus petit que 5 : x < 5." },
      { type: 'bug', enonce: `Cette boucle tourne à l'infini : il manque quelque chose dans le corps. Corrige.`,
        extract: ['n'],
        codeInitial: "let n = 0;\nwhile (n < 3) {\n  // le corps ne change pas n\n}",
        solution: "let n = 0;\nwhile (n < 3) {\n  n = n + 1;\n}",
        verifie: v => v.n === 3 || "Sans faire avancer n, la condition reste vraie pour toujours.",
        indice: "Ajoute n = n + 1; dans le corps, sinon n reste à 0." },
      { type: 'ecrire', enonce: `Avec un <code>while</code>, ajoute <b>3</b> à <code>somme</code> tant qu'elle est <b>&lt; 10</b> (pars de 0).`,
        extract: ['somme'],
        codeInitial: "let somme = 0;\n// ton while ici\n",
        solution: "let somme = 0;\nwhile (somme < 10) {\n  somme = somme + 3;\n}",
        verifie: (v, code) => (v.somme === 12 && /\bwhile\b/.test(code)) || "somme monte 3 par 3 : 3, 6, 9, 12 (elle dépasse 10 au dernier tour).",
        indice: "while (somme < 10) { somme = somme + 3; }" }
    ],
    codeInitial: "// position() te donne la case actuelle de l'abeille.\n// vole() avance d'une case.\n// Tant que position() < 6, vole !\n\nvole();\nvole();\n",
    indice: "while (position() < 6) { vole(); }  — la boucle s'arrête toute seule quand l'abeille atteint la case 6.",
    solution: "while (position() < 6) {\n  vole();\n}",
    requis: [{ re: /\bwhile\s*\(/, msg: "Utilise une boucle while ( ... ) { ... } !" }],
    etang: etang(8, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0, 'mouche']]),
    api(sim){
      return {
        vole: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
        position: () => sim.frog.x
      };
    },
    check(sim){
      if (sim.frog.x === 6 && sim.mangees > 0) return true;
      return `L'abeille est sur la case ${sim.frog.x}, mais la fleur est sur la case 6. Vérifie la condition de ton while !`;
    }
  },
  {
    titre: "Utiliser le compteur i",
    lecon: `📖 Le compteur <code>i</code> de la boucle n'est pas qu'un simple compteur :
      on peut <b>l'utiliser dans les calculs</b> du bloc !
      <code>for (let i = 1; i &lt;= 3; i++) { console.log(i * 10); }</code>
      → affiche 10, 20, 30. À chaque tour, i change, donc le calcul change.`,
    objectif: `Les nénuphars sont sur les cases <b>2, 4, 6 et 8</b> — les doubles de 1, 2, 3 et 4 !
      Écris une boucle où <code>i</code> va de 1 à 4, et appelle <code>voleA(i * 2)</code>.`,
    decortiquer: [
      { titre: "Le compteur sert dans les calculs", code:
`for (let i = 1; i <= 3; i++) {
  // i vaut 1, puis 2, puis 3
  // i * 10 donne 10, 20, 30 : le calcul suit i
}` }
    ],
    exos: [
      { type: 'predire', enonce: `<code>for (let i = 1; i &lt;= 3; i++) console.log(i * 10);</code> affiche… ?`,
        options: ["10 20 30", "1 2 3", "30"], bonne: 0,
        explication: "À chaque tour i change (1, 2, 3), donc i * 10 donne 10, 20, 30." },
      { type: 'completer', enonce: `Complète pour additionner les valeurs de <code>i</code> (1+2+3+4 = 10).`,
        extract: ['s'],
        codeInitial: "let s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s = s + ___;\n}",
        solution: "let s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s = s + i;\n}",
        verifie: (v, code) => (v.s === 10 && /\bi\b/.test(code)) || "Ajoute le compteur i à chaque tour : s = s + i.",
        indice: "Utilise i : s = s + i;" },
      { type: 'bug', enonce: `Le joueur veut additionner 1 à 4, mais oublie le dernier tour. Corrige la condition.`,
        extract: ['s'],
        codeInitial: "let s = 0;\nfor (let i = 1; i < 4; i++) {\n  s = s + i;\n}",
        solution: "let s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s = s + i;\n}",
        verifie: v => v.s === 10 || "i < 4 s'arrête à 3 : il manque le tour où i vaut 4. (s = " + v.s + ")",
        indice: "Pour inclure 4, la condition doit être i <= 4." },
      { type: 'ecrire', enonce: `Boucle où <code>i</code> va de 1 à 5 ; ajoute <code>i * i</code> à <code>carres</code> (1+4+9+16+25).`,
        extract: ['carres'],
        codeInitial: "let carres = 0;\n// ta boucle ici\n",
        solution: "let carres = 0;\nfor (let i = 1; i <= 5; i++) {\n  carres = carres + i * i;\n}",
        verifie: (v, code) => (v.carres === 55 && /\bfor\b/.test(code)) || "La somme des carrés de 1 à 5 vaut 55.",
        indice: "for (let i = 1; i <= 5; i++) { carres = carres + i * i; }" }
    ],
    codeInitial: "// voleA(n) fait voler l'abeille directement sur la case n.\n// Les nénuphars sont sur les cases 2, 4, 6, 8.\n\nvoleA(2);\n",
    indice: "for (let i = 1; i <= 4; i++) { voleA(i * 2); }  — quand i vaut 1 elle vole en 2, quand i vaut 2 elle vole en 4…",
    solution: "for (let i = 1; i <= 4; i++) {\n  voleA(i * 2);\n}",
    requis: [
      { re: /\bfor\s*\(/, msg: "Utilise une boucle for !" },
      { re: /voleA\s*\(\s*i\b/, msg: "Utilise le compteur i dans l'appel : voleA(i * 2) !" }
    ],
    etang: etang(9, 1, 0, 0, [[0, 0], [2, 0], [4, 0], [6, 0], [8, 0, 'mouche']]),
    api(sim){
      return { voleA: x => allerA(sim, x, 0) };
    },
    check(sim){
      if (sim.frog.x === 8 && sim.mangees > 0) return true;
      return `L'abeille est sur la case ${sim.frog.x} au lieu de la case 8. Sa trajectoire doit être 2, 4, 6, 8 !`;
    }
  },
  {
    titre: "Sauter un tour : continue",
    lecon: `📖 Deux mots-clés contrôlent les boucles de l'intérieur :
      <code>break</code> <b>arrête</b> la boucle immédiatement,
      <code>continue</code> <b>saute au tour suivant</b> sans finir le tour en cours.
      <code>for (...) { if (i === 3) continue; ... }</code> → le tour où i vaut 3 est ignoré.`,
    objectif: `L'abeille doit visiter les cases 1 à 6… mais une toile d'araignée 🕸️ bloque la case <b>3</b> !
      Boucle de 1 à 6 avec <code>voleA(i)</code>, et utilise <code>continue</code> pour ignorer la case 3.`,
    decortiquer: [
      { titre: "Contrôler la boucle de l'intérieur", code:
`for (let i = 0; i < 5; i++) {
  if (i === 2) continue;   // saute SEULEMENT le tour où i vaut 2
  // break; arrêterait TOUTE la boucle
}` }
    ],
    exos: [
      { type: 'predire', enonce: `Dans une boucle, <code>continue</code> fait… ?`,
        options: ["arrête la boucle", "saute au tour suivant", "recommence à zéro"], bonne: 1,
        explication: "continue abandonne le tour en cours et passe directement au suivant." },
      { type: 'predire', enonce: `Et <code>break</code> fait… ?`,
        options: ["arrête toute la boucle", "saute un seul tour", "ne fait rien"], bonne: 0,
        explication: "break sort complètement de la boucle, tout de suite." },
      { type: 'completer', enonce: `Complète pour <b>ignorer</b> le tour où <code>i</code> vaut 3 (n doit valoir 4).`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) ___;\n  n = n + 1;\n}",
        solution: "let n = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  n = n + 1;\n}",
        verifie: (v, code) => (v.n === 4 && /continue/.test(code)) || "Ignore un seul tour avec continue : n doit valoir 4.",
        indice: "if (i === 3) continue; saute ce tour-là." },
      { type: 'bug', enonce: `Le joueur voulait ignorer un tour, mais a utilisé <code>break</code> (qui arrête tout). Corrige.`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) break;\n  n = n + 1;\n}",
        solution: "let n = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  n = n + 1;\n}",
        verifie: (v, code) => (v.n === 4 && /continue/.test(code) && !/break/.test(code)) || "break arrête tout (n = 2). Pour sauter un seul tour, utilise continue.",
        indice: "Remplace break par continue." }
    ],
    codeInitial: "// voleA(n) vole sur la case n.\n// Attention : une toile d'araignée bloque la case 3 !\n\nvoleA(1);\n",
    indice: "Dans la boucle, avant de voler : if (i === 3) continue;  — le tour est ignoré et la boucle passe à i = 4.",
    solution: "for (let i = 1; i <= 6; i++) {\n  if (i === 3) continue;\n  voleA(i);\n}",
    requis: [{ re: /\bcontinue\b/, msg: "Utilise le mot-clé continue pour ignorer la case de la toile !" }],
    etang: etang(8, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [4, 0], [5, 0], [6, 0, 'mouche']], [[3, 0, 'rocher']]),
    api(sim){
      return { voleA: x => allerA(sim, x, 0) };
    },
    check(sim){
      if (sim.cogne) return "Zzzt ! L'abeille a foncé dans la toile d'araignée de la case 3. Ignore ce tour avec continue !";
      if (sim.frog.x === 6 && sim.mangees > 0) return true;
      return `L'abeille est sur la case ${sim.frog.x} au lieu de la case 6.`;
    }
  },
  {
    titre: "La boucle for...of",
    lecon: `📖 Pour parcourir <b>chaque élément d'un tableau</b>, la boucle <code>for...of</code> est parfaite :
      <code>for (const element of tableau) { ... }</code>
      À chaque tour, <code>element</code> prend la valeur suivante du tableau.
      Pas de compteur à gérer — impossible de se tromper !`,
    objectif: `Le tableau <code>fleurs</code> contient les cases où t'attendent des fleurs 🌸.
      Avec un <code>for...of</code>, fais butiner l'abeille sur chacune avec <code>voleA(...)</code>.`,
    decortiquer: [
      { titre: "Parcourir chaque élément", code:
`const notes = [12, 8, 15];
for (const n of notes) {   // n prend chaque valeur : 12, puis 8, puis 15
  // aucun compteur à gérer
}` }
    ],
    exos: [
      { type: 'predire', enonce: `Dans <code>for (const x of [1, 2, 3])</code>, <code>x</code> prend les valeurs… ?`,
        options: ["0, 1, 2", "1, 2, 3", "[1, 2, 3]"], bonne: 1,
        explication: "for...of donne les VALEURS du tableau (1, 2, 3), pas leurs positions." },
      { type: 'completer', enonce: `Complète l'opérateur pour additionner les éléments (4+5+6 = 15).`,
        extract: ['s'],
        codeInitial: "const t = [4, 5, 6];\nlet s = 0;\nfor (const n of t) {\n  s = s ___ n;\n}",
        solution: "const t = [4, 5, 6];\nlet s = 0;\nfor (const n of t) {\n  s = s + n;\n}",
        verifie: (v, code) => (v.s === 15 && /\+/.test(code)) || "Additionne chaque élément : s = s + n.",
        indice: "Utilise + : s = s + n." },
      { type: 'bug', enonce: `Le joueur a écrit <code>in</code> au lieu de <code>of</code> : il additionne des positions, pas des valeurs. Corrige.`,
        extract: ['s'],
        codeInitial: "const t = [10, 20, 30];\nlet s = 0;\nfor (const n in t) {\n  s = s + n;\n}",
        solution: "const t = [10, 20, 30];\nlet s = 0;\nfor (const n of t) {\n  s = s + n;\n}",
        verifie: (v, code) => (v.s === 60 && /\bof\b/.test(code)) || "for...in donne les index (0,1,2). Pour les valeurs, utilise for...of.",
        indice: "Remplace in par of." },
      { type: 'ecrire', enonce: `Avec <code>for...of</code>, compte dans <code>grands</code> combien d'éléments de <code>[3, 7, 2, 9]</code> sont <b>&gt; 5</b>.`,
        extract: ['grands'],
        codeInitial: "const vals = [3, 7, 2, 9];\nlet grands = 0;\n// ta boucle for...of ici\n",
        solution: "const vals = [3, 7, 2, 9];\nlet grands = 0;\nfor (const x of vals) {\n  if (x > 5) grands = grands + 1;\n}",
        verifie: (v, code) => (v.grands === 2 && /\bof\b/.test(code)) || "Deux éléments (7 et 9) sont > 5.",
        indice: "for (const x of vals) { if (x > 5) grands = grands + 1; }" }
    ],
    codeInitial: "// fleurs est un tableau de numéros de cases.\n// Il change à chaque situation : ta boucle doit s'adapter !\n\nvoleA(fleurs[0]);\n",
    indice: "for (const f of fleurs) { voleA(f); }  — f prend tour à tour chaque valeur du tableau.",
    solution: "for (const f of fleurs) {\n  voleA(f);\n}",
    requis: [{ re: /for\s*\(\s*(const|let)\s+\w+\s+of\b/, msg: "Utilise une boucle for...of pour parcourir le tableau !" }],
    scenarios: [
      { label: "fleurs vaut [2, 4, 7]", env: { fleurs: [2, 4, 7] },
        etang: etang(9, 1, 0, 0, [[0, 0], [2, 0, 'mouche'], [4, 0, 'mouche'], [7, 0, 'mouche']]) },
      { label: "fleurs vaut [1, 3, 6]", env: { fleurs: [1, 3, 6] },
        etang: etang(8, 1, 0, 0, [[0, 0], [1, 0, 'mouche'], [3, 0, 'mouche'], [6, 0, 'mouche']]) }
    ],
    api(sim){
      return { voleA: x => allerA(sim, x, 0) };
    },
    check(sim, v, env){
      if (sim.mangees === env.fleurs.length) return true;
      return `L'abeille a butiné ${sim.mangees} fleur(s) sur ${env.fleurs.length}. Visite TOUTES les cases du tableau !`;
    },
    bravo(){ return "🎉 Championne des boucles ! for, while, continue, for...of : l'abeille ne s'arrête plus. 🐝🔁"; }
  }
  ]
},
{
  id: 4, piste: 'js', nom: "Les fonctions", emoji: "⚙️",
  description: "déclaration, paramètres, return, fléchées, callbacks",
  mascotte: {
    emoji: '🦫', nom: 'le castor', verbe: 'marche()', butin: '🪵',
    pouvoir: "Le castor est l'ingénieur de l'étang : il construit son barrage en réutilisant des fonctions ! Range ses enchaînements de pas dans des fonctions et récolte les rondins 🪵.",
    bulleMiam: 'Un rondin ! 🪵',
    msgHorsLimites: "😱 Le castor est sorti du chantier ! Vérifie tes valeurs.",
    msgChute: x => `💦 Plouf ! Le castor est tombé à l'eau (case ${x}) et le courant l'emporte loin du barrage. Il ne peut marcher que sur les nénuphars !`
  },
  niveaux: [
  {
    titre: "Ta première fonction",
    lecon: `📖 Une <b>fonction</b> est une recette à laquelle on donne un nom :
      <code>function direBonjour() { console.log("Au boulot !"); }</code>
      La déclarer ne l'exécute pas ! Pour l'exécuter, on <b>l'appelle</b> avec ses parenthèses :
      <code>direBonjour();</code> — autant de fois qu'on veut.`,
    objectif: `Crée une fonction <code>doublePas()</code> qui appelle <code>marche()</code> <b>deux fois</b>,
      puis appelle <code>doublePas()</code> deux fois : le castor fera 4 pas jusqu'au rondin 🪵.`,
    decortiquer: [
      { titre: "Déclarer puis appeler", code:
`function saluer() {        // déclaration : ne s'exécute pas encore
  console.log("Salut !");
}
saluer();                  // appel : MAINTENANT ça s'exécute
saluer();                  // on peut rappeler autant qu'on veut` }
    ],
    exos: [
      { type: 'predire', enonce: `Déclarer <code>function f() { ... }</code> sans l'appeler, ça… ?`,
        options: ["exécute le code", "ne fait rien encore", "provoque une erreur"], bonne: 1,
        explication: "Déclarer range la recette ; il faut l'APPELER avec f() pour l'exécuter." },
      { type: 'completer', enonce: `Complète pour <b>appeler</b> la fonction et ranger son résultat dans <code>son</code>.`,
        extract: ['son'],
        codeInitial: "function crie() {\n  return \"AH\";\n}\nlet son = ___;",
        solution: "function crie() {\n  return \"AH\";\n}\nlet son = crie();",
        verifie: (v, code) => (v.son === "AH" && /crie\s*\(/.test(code)) || "Appelle crie() pour récupérer \"AH\".",
        indice: "Ajoute les parenthèses : let son = crie();" },
      { type: 'bug', enonce: `Le joueur a oublié les parenthèses : <code>m</code> reçoit la fonction, pas son résultat. Corrige.`,
        extract: ['m'],
        codeInitial: "function bonjour() {\n  return \"hi\";\n}\nlet m = bonjour;",
        solution: "function bonjour() {\n  return \"hi\";\n}\nlet m = bonjour();",
        verifie: v => v.m === "hi" || "Sans parenthèses, m contient la fonction elle-même, pas \"hi\".",
        indice: "Pour EXÉCUTER la fonction, ajoute () : bonjour()." },
      { type: 'ecrire', enonce: `Déclare une fonction <code>deux()</code> qui renvoie <b>2</b>, puis appelle-la dans <code>r</code>.`,
        extract: ['r'],
        codeInitial: "// déclare deux() puis : let r = ...\n",
        solution: "function deux() {\n  return 2;\n}\nlet r = deux();",
        verifie: (v, code) => (v.r === 2 && /function/.test(code)) || "r doit recevoir le résultat de ta fonction deux().",
        indice: "function deux() { return 2; } puis let r = deux();" }
    ],
    codeInitial: "// Crée la fonction doublePas() : elle doit appeler marche() deux fois.\n// Les appels sont déjà écrits, mais la fonction n'existe pas encore !\n\ndoublePas();\ndoublePas();\n",
    indice: "function doublePas() { marche(); marche(); }  — écris-la au-dessus des deux appels doublePas();",
    solution: "function doublePas() {\n  marche();\n  marche();\n}\n\ndoublePas();\ndoublePas();",
    requis: [{ re: /function\s+doublePas\s*\(/, msg: "Déclare la fonction : function doublePas() { ... }" }],
    etang: etang(6, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0, 'mouche']]),
    api(sim){
      return { marche: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
    },
    check(sim){
      if (sim.frog.x === 4 && sim.mangees > 0) return true;
      return `Le castor est sur la case ${sim.frog.x} au lieu de la case 4. doublePas() doit faire exactement 2 pas !`;
    }
  },
  {
    titre: "Les paramètres",
    lecon: `📖 Un <b>paramètre</b> rend une fonction réglable :
      <code>function repeter(n) { ... }</code> — à l'intérieur, <code>n</code> contient
      la valeur passée à l'appel : <code>repeter(3)</code> → n vaut 3.
      Une même fonction peut ainsi faire des choses différentes selon l'appel !`,
    objectif: `Complète <code>transporte(n)</code> pour qu'elle appelle <code>marche()</code> <b>n fois</b>
      (avec une boucle !). Les appels <code>transporte(3)</code> puis <code>transporte(2)</code> mèneront le castor à la case 5.`,
    decortiquer: [
      { titre: "Une fonction réglable", code:
`function repeter(n) {      // n est un paramètre : réglable à l'appel
  console.log(n);
}
repeter(3);                // n vaut 3
repeter(7);                // n vaut 7 : même fonction, autre valeur` }
    ],
    exos: [
      { type: 'predire', enonce: `<code>function f(x) { return x + 1; }</code> — que renvoie <code>f(10)</code> ?`,
        options: ["1", "10", "11"], bonne: 2,
        explication: "x reçoit 10, donc x + 1 vaut 11." },
      { type: 'completer', enonce: `Complète l'opérateur pour que <code>ajoute(a, b)</code> renvoie leur <b>somme</b>.`,
        extract: ['ajoute'],
        codeInitial: "function ajoute(a, b) {\n  return a ___ b;\n}",
        solution: "function ajoute(a, b) {\n  return a + b;\n}",
        verifie: v => (typeof v.ajoute === 'function' && v.ajoute(2, 3) === 5) || "ajoute(2, 3) doit renvoyer 5.",
        indice: "Additionne les deux paramètres : return a + b;" },
      { type: 'bug', enonce: `Cette fonction ignore son paramètre et renvoie toujours 4. Corrige-la pour utiliser <code>n</code>.`,
        extract: ['fois2'],
        codeInitial: "function fois2(n) {\n  return 2 * 2;\n}",
        solution: "function fois2(n) {\n  return n * 2;\n}",
        verifie: v => (typeof v.fois2 === 'function' && v.fois2(5) === 10 && v.fois2(3) === 6) || "fois2(n) doit renvoyer n × 2, pas toujours 4.",
        indice: "Utilise le paramètre n : return n * 2;" },
      { type: 'ecrire', enonce: `Écris <code>function carre(n)</code> qui renvoie <b>n × n</b>.`,
        extract: ['carre'],
        codeInitial: "// ta fonction carre ici\n",
        solution: "function carre(n) {\n  return n * n;\n}",
        verifie: v => (typeof v.carre === 'function' && v.carre(4) === 16 && v.carre(3) === 9) || "carre(4) doit renvoyer 16.",
        indice: "function carre(n) { return n * n; }" }
    ],
    codeInitial: "// Complète la fonction : elle doit appeler marche() n fois.\n\nfunction transporte(n) {\n  // à toi de jouer !\n}\n\ntransporte(3);\ntransporte(2);\n",
    indice: "Dans le corps de la fonction : for (let i = 0; i < n; i++) { marche(); }",
    solution: "function transporte(n) {\n  for (let i = 0; i < n; i++) {\n    marche();\n  }\n}\n\ntransporte(3);\ntransporte(2);",
    requis: [{ re: /function\s+transporte\s*\(\s*n\s*\)/, msg: "Garde la fonction transporte(n) avec son paramètre n !" }],
    etang: etang(7, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0, 'mouche']]),
    api(sim){
      return { marche: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
    },
    check(sim){
      if (sim.frog.x === 5 && sim.mangees > 0) return true;
      return `Le castor est sur la case ${sim.frog.x} au lieu de la case 5. transporte(n) doit faire exactement n pas !`;
    }
  },
  {
    titre: "Renvoyer une valeur : return",
    lecon: `📖 Avec <code>return</code>, une fonction <b>renvoie un résultat</b> qu'on peut réutiliser :
      <code>function double(n) { return n * 2; }</code>
      <code>let d = double(4);</code> → d vaut 8.
      Sans return, la fonction renvoie <code>undefined</code> — rien du tout !`,
    objectif: `Le castor additionne ses piles de rondins ! Écris la fonction <code>somme(a, b)</code> qui <b>renvoie</b> l'addition de ses deux paramètres.
      Si elle est correcte, le castor marchera jusqu'à la case <code>somme(2, 3)</code> — pile le rondin 🪵 !`,
    decortiquer: [
      { titre: "Renvoyer un résultat", code:
`function double(n) {
  return n * 2;     // renvoie le résultat à celui qui appelle
}
let d = double(4);  // d vaut 8
// sans return, une fonction renvoie undefined` }
    ],
    exos: [
      { type: 'predire', enonce: `<code>function f() { 5; }</code> (sans return) — que vaut <code>f()</code> ?`,
        options: ["5", "undefined", "erreur"], bonne: 1,
        explication: "Sans return, une fonction ne renvoie rien d'utile : le résultat est undefined." },
      { type: 'completer', enonce: `Complète le mot-clé pour <b>renvoyer</b> la moitié de <code>n</code>.`,
        extract: ['moitie'],
        codeInitial: "function moitie(n) {\n  ___ n / 2;\n}",
        solution: "function moitie(n) {\n  return n / 2;\n}",
        verifie: v => (typeof v.moitie === 'function' && v.moitie(10) === 5) || "moitie(10) doit renvoyer 5.",
        indice: "Renvoie le calcul avec return : return n / 2;" },
      { type: 'bug', enonce: `Cette fonction calcule mais oublie de <b>renvoyer</b> : elle donne undefined. Corrige.`,
        extract: ['somme'],
        codeInitial: "function somme(a, b) {\n  a + b;\n}",
        solution: "function somme(a, b) {\n  return a + b;\n}",
        verifie: v => (typeof v.somme === 'function' && v.somme(2, 3) === 5) || "Ajoute return : sans lui, somme(2,3) vaut undefined.",
        indice: "Il manque return devant a + b." },
      { type: 'ecrire', enonce: `Écris <code>function max2(a, b)</code> qui renvoie <b>le plus grand</b> des deux.`,
        extract: ['max2'],
        codeInitial: "// ta fonction max2 ici\n",
        solution: "function max2(a, b) {\n  return a > b ? a : b;\n}",
        verifie: v => (typeof v.max2 === 'function' && v.max2(3, 8) === 8 && v.max2(9, 2) === 9) || "max2 doit renvoyer le plus grand des deux nombres.",
        indice: "Un ternaire renvoie le plus grand : return a > b ? a : b;" }
    ],
    codeInitial: "// La fonction doit RENVOYER la somme de a et b.\n\nfunction somme(a, b) {\n  return 0;\n}\n",
    indice: "Remplace return 0; par return a + b;  — le résultat est renvoyé à celui qui appelle la fonction.",
    solution: "function somme(a, b) {\n  return a + b;\n}",
    requis: [
      { re: /function\s+somme\s*\(/, msg: "Déclare la fonction somme(a, b) !" },
      { re: /\breturn\b/, msg: "Utilise return pour renvoyer le résultat !" }
    ],
    etang: etang(7, 1, 0, 0, [[0, 0], [5, 0, 'mouche']]),
    extract: ['somme'],
    after(v, sim){
      if (typeof v.somme !== 'function') return "Il faut déclarer une fonction nommée somme !";
      let r;
      try {
        r = v.somme(2, 3);
        if (r !== 5) return `somme(2, 3) devrait renvoyer 5, mais elle renvoie ${r}. As-tu bien écrit return a + b; ?`;
        if (v.somme(10, -4) !== 6) return "somme(10, -4) devrait renvoyer 6 — additionne les deux paramètres, sans nombres en dur !";
      } catch (e){ return traduireErreur(e); }
      allerA(sim, 5, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "Le castor n'a pas atteint le rondin.";
    }
  },
  {
    titre: "Les fonctions fléchées",
    lecon: `📖 La <b>fonction fléchée</b> est une écriture courte :
      <code>const double = n =&gt; n * 2;</code>
      se lit « double est la fonction qui, à n, associe n * 2 ».
      Pas besoin de <code>return</code> ni d'accolades quand il n'y a qu'une expression !`,
    objectif: `Écris <code>triple</code> en <b>fonction fléchée</b> : elle renvoie son paramètre multiplié par 3.
      Le castor marchera jusqu'à la case <code>triple(2)</code>, où l'attend un rondin 🪵.`,
    decortiquer: [
      { titre: "L'écriture courte : la flèche", code:
`const double = n => n * 2;    // => remplace function ET return
double(5);                    // 8... non, 10 !
const salut = () => "coucou"; // sans paramètre : parenthèses vides` }
    ],
    exos: [
      { type: 'predire', enonce: `<code>const f = x => x + 1;</code> — que vaut <code>f(4)</code> ?`,
        options: ["4", "5", "x + 1"], bonne: 1,
        explication: "La fléchée renvoie x + 1 ; avec x = 4, cela fait 5." },
      { type: 'completer', enonce: `Complète l'opérateur de la fléchée <code>triple</code> (résultat n × 3).`,
        extract: ['triple'],
        codeInitial: "const triple = n => n ___ 3;",
        solution: "const triple = n => n * 3;",
        verifie: (v, code) => (typeof v.triple === 'function' && v.triple(2) === 6 && /=>/.test(code)) || "triple(2) doit renvoyer 6.",
        indice: "La multiplication s'écrit * : n => n * 3." },
      { type: 'bug', enonce: `Le joueur a écrit <code>-&gt;</code> au lieu de la vraie flèche. Corrige.`,
        extract: ['moins1'],
        codeInitial: "const moins1 = n -> n - 1;",
        solution: "const moins1 = n => n - 1;",
        verifie: (v, code) => (typeof v.moins1 === 'function' && v.moins1(5) === 4 && /=>/.test(code)) || "La flèche s'écrit => (égal + chevron).",
        indice: "En JavaScript la flèche est =>, pas ->." },
      { type: 'ecrire', enonce: `Écris en <b>fonction fléchée</b> <code>const moitie</code> qui renvoie <b>n / 2</b>.`,
        extract: ['moitie'],
        codeInitial: "// ta fléchée ici\n",
        solution: "const moitie = n => n / 2;",
        verifie: (v, code) => (typeof v.moitie === 'function' && v.moitie(10) === 5 && /=>/.test(code)) || "moitie(10) doit renvoyer 5, en fléchée.",
        indice: "const moitie = n => n / 2;" }
    ],
    codeInitial: "// Écris triple en fonction fléchée : paramètre n, résultat n * 3.\n\nconst triple = null;\n",
    indice: "const triple = n => n * 3;  — la flèche => remplace function et return.",
    solution: "const triple = n => n * 3;",
    requis: [{ re: /=>/, msg: "Utilise la flèche => pour écrire une fonction fléchée !" }],
    etang: etang(8, 1, 0, 0, [[0, 0], [6, 0, 'mouche']]),
    extract: ['triple'],
    after(v, sim){
      if (typeof v.triple !== 'function') return "triple doit être une fonction fléchée, pas une simple valeur !";
      let r;
      try {
        r = v.triple(2);
        if (r !== 6) return `triple(2) devrait renvoyer 6, mais elle renvoie ${r}.`;
        if (v.triple(4) !== 12) return "triple(4) devrait renvoyer 12 — multiplie le paramètre par 3 !";
      } catch (e){ return traduireErreur(e); }
      allerA(sim, 6, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "Le castor n'a pas atteint le rondin.";
    }
  },
  {
    titre: "Une fonction en paramètre",
    lecon: `📖 En JavaScript, une fonction est une valeur comme une autre :
      on peut la <b>passer en paramètre</b> à une autre fonction (un « callback »).
      ⚠️ On passe la fonction <b>sans parenthèses</b> : <code>repete(3, marche)</code>
      — avec <code>marche()</code>, on passerait son <i>résultat</i>, pas la fonction !`,
    objectif: `La fonction <code>repete(n, fn)</code> appelle <code>fn</code> n fois.
      Utilise-la pour faire marcher le castor <b>3 fois</b> : passe-lui le nombre 3 et la fonction <code>marche</code>.`,
    decortiquer: [
      { titre: "Passer une fonction en paramètre", code:
`function repete(n, fn) {   // fn est une FONCTION passée en paramètre
  for (let i = 0; i < n; i++) fn();
}
function coucou() { console.log("hi"); }
repete(3, coucou);         // sans () : on passe la fonction, pas son résultat` }
    ],
    exos: [
      { type: 'predire', enonce: `Pour passer la fonction <code>saute</code> en callback, on écrit… ?`,
        options: ["saute()", "saute", "function saute"], bonne: 1,
        explication: "Sans parenthèses, on passe la fonction elle-même ; avec (), on passerait son résultat." },
      { type: 'completer', enonce: `Complète l'appel pour exécuter <code>plusUn</code> <b>4 fois</b> (n doit valoir 4).`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\nfaire(4, ___);",
        solution: "let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\nfaire(4, plusUn);",
        verifie: (v, code) => (v.n === 4 && /plusUn\s*\)/.test(code)) || "Passe plusUn SANS parenthèses à faire().",
        indice: "faire(4, plusUn); — sans () après plusUn." },
      { type: 'bug', enonce: `Le joueur a mis des parenthèses à <code>plusUn</code> : il passe son résultat, pas la fonction. Corrige.`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\nfaire(3, plusUn());",
        solution: "let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\nfaire(3, plusUn);",
        verifie: (v, code) => (v.n === 3 && /plusUn\s*\)/.test(code)) || "Enlève les () : passe la fonction plusUn, pas plusUn().",
        indice: "faire(3, plusUn); — la fonction se passe sans parenthèses." },
      { type: 'ecrire', enonce: `Appelle <code>faire</code> pour exécuter <code>plusUn</code> <b>5 fois</b> (n doit valoir 5).`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\n// appelle faire ici\n",
        solution: "let n = 0;\nfunction plusUn() { n = n + 1; }\nfunction faire(fois, action) {\n  for (let i = 0; i < fois; i++) action();\n}\nfaire(5, plusUn);",
        verifie: (v, code) => (v.n === 5 && /plusUn\s*\)/.test(code)) || "faire(5, plusUn) doit porter n à 5.",
        indice: "faire(5, plusUn);" }
    ],
    codeInitial: "// repete(n, fn) appelle la fonction fn, n fois de suite.\n// Passe-lui marche SANS parenthèses !\n\nrepete(3, marche());\n",
    indice: "repete(3, marche);  — sans parenthèses après marche : on passe la fonction elle-même, et c'est repete qui l'appellera.",
    solution: "repete(3, marche);",
    requis: [{ re: /repete\s*\(\s*\d+\s*,\s*marche\s*\)/, msg: "Passe la fonction marche sans parenthèses : repete(3, marche)" }],
    etang: etang(5, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0, 'mouche']]),
    api(sim){
      const marche = () => allerA(sim, sim.frog.x + 1, sim.frog.y);
      return {
        marche,
        repete: (n, fn) => { for (let i = 0; i < n; i++) fn(); }
      };
    },
    check(sim){
      if (sim.frog.x === 3 && sim.mangees > 0) return true;
      return `Le castor est sur la case ${sim.frog.x} au lieu de la case 3.`;
    },
    bravo(){ return "🎉 Les fonctions n'ont plus de secret : déclaration, paramètres, return, fléchées et callbacks ! Le barrage est solide. ⚙️🦫"; }
  }
  ]
},
{
  id: 5, piste: 'js', nom: "Les tableaux", emoji: "🗂️",
  description: "index, push, map, filter, reduce",
  mascotte: {
    emoji: '🐟', nom: 'le poisson', verbe: 'nage()', butin: '🦐',
    danger: '🦈',
    pouvoir: "Le poisson nage dans un banc — un tableau ! Index, push, map, filter, reduce : manipule des listes entières pour le mener aux crevettes 🦐 en évitant le brochet 🦈.",
    bulleMiam: 'Une crevette ! 🦐',
    bulleDanger: 'Le brochet ! 🦈',
    msgDanger: "🦈 Glups ! Le brochet guettait sur cette case et a gobé le poisson !",
    msgHorsLimites: "😱 Le poisson a sauté hors de l'étang ! Vérifie tes valeurs.",
    msgChute: x => `🦈 La case ${x} est en eau libre, là où rôde le brochet ! Le poisson doit rester dans les herbiers.`
  },
  niveaux: [
  {
    titre: "Index et length",
    lecon: `📖 Un <b>tableau</b> range plusieurs valeurs dans une seule variable :
      <code>let cases = [5, 2, 7];</code>
      On accède à un élément par son <b>index</b> (à partir de 0) : <code>cases[0]</code> vaut 5.
      <code>cases.length</code> donne le nombre d'éléments — le dernier est donc <code>cases[cases.length - 1]</code>.`,
    objectif: `Le tableau <code>cases</code> change à chaque situation. La crevette 🦐 attend toujours sur
      la case du <b>dernier élément</b> du tableau. Range-la dans <code>derniere</code> !`,
    decortiquer: [
      { titre: "Accéder par index", code:
`let cases = [5, 2, 7];   // trois éléments
cases[0]                 // 5  (l'index commence à 0)
cases.length             // 3  (nombre d'éléments)
cases[cases.length - 1]  // 7  (le dernier)` }
    ],
    exos: [
      { type: 'predire', enonce: `Que vaut <code>[10, 20, 30][1]</code> ?`,
        options: ["10", "20", "30"], bonne: 1,
        explication: "L'index 1 désigne le DEUXIÈME élément (on compte à partir de 0) : 20." },
      { type: 'completer', enonce: `Complète l'index pour lire le <b>premier</b> élément.`,
        extract: ['premier'],
        codeInitial: "let t = [4, 8, 15];\nlet premier = t[___];",
        solution: "let t = [4, 8, 15];\nlet premier = t[0];",
        verifie: v => v.premier === 4 || "Le premier élément est à l'index 0.",
        indice: "Le tout premier index est 0 : t[0]." },
      { type: 'bug', enonce: `Le joueur veut le <b>dernier</b> élément mais dépasse le tableau (undefined). Corrige.`,
        extract: ['dernier'],
        codeInitial: "let t = [3, 6, 9];\nlet dernier = t[t.length];",
        solution: "let t = [3, 6, 9];\nlet dernier = t[t.length - 1];",
        verifie: v => v.dernier === 9 || "t.length vaut 3, mais le dernier index est length - 1.",
        indice: "Le dernier index est t.length - 1, pas t.length." },
      { type: 'ecrire', enonce: `Range dans <code>taille</code> le <b>nombre d'éléments</b> de <code>[1, 2, 3, 4]</code>.`,
        extract: ['taille'],
        codeInitial: "// let taille = ...\n",
        solution: "let taille = [1, 2, 3, 4].length;",
        verifie: (v, code) => (v.taille === 4 && /\.length/.test(code)) || "Utilise .length pour compter les éléments.",
        indice: "let taille = [1, 2, 3, 4].length;" }
    ],
    codeInitial: "// La crevette est sur la case du DERNIER élément du tableau.\n// Attention : la taille du tableau change selon la situation !\n\nlet derniere = cases[0];\n",
    indice: "Le dernier index est length - 1 : cases[cases.length - 1].",
    solution: "let derniere = cases[cases.length - 1];",
    requis: [
      { re: /\.length/, msg: "Utilise cases.length pour trouver le dernier élément !" },
      { re: /cases\s*\[/, msg: "Accède au tableau avec les crochets : cases[...]" }
    ],
    scenarios: [
      { label: "cases vaut [5, 2, 7]", env: { cases: [5, 2, 7] },
        etang: etang(9, 1, 0, 0, [[0, 0], [7, 0, 'mouche']]) },
      { label: "cases vaut [3, 1]", env: { cases: [3, 1] },
        etang: etang(5, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) }
    ],
    extract: ['derniere'],
    after(v, sim){
      if (typeof v.derniere !== 'number') return "derniere doit contenir un nombre pris dans le tableau.";
      allerA(sim, v.derniere, 0);
    },
    check(sim, v, env){
      if (sim.mangees > 0) return true;
      return `Le poisson a nagé jusqu'à la case ${sim.frog.x}, mais le dernier élément du tableau est ${env.cases[env.cases.length - 1]}.`;
    }
  },
  {
    titre: "Ajouter avec push",
    lecon: `📖 Un tableau peut <b>grandir</b> : <code>tableau.push(valeur)</code> ajoute
      la valeur <b>à la fin</b> du tableau.
      <code>let sac = [1]; sac.push(2);</code> → sac vaut [1, 2].
      (À l'inverse, <code>tableau.pop()</code> retire le dernier élément.)`,
    objectif: `Le tableau <code>chemin</code> contient déjà la case 2. Ajoute les cases <b>4</b> puis <b>6</b>
      avec <code>push</code> : le poisson suivra le chemin complet et gobera les 3 crevettes !`,
    decortiquer: [
      { titre: "Faire grandir un tableau", code:
`let sac = [1];
sac.push(2);   // ajoute à la FIN → [1, 2]
sac.push(3);   // → [1, 2, 3]
sac.pop();     // retire le dernier → [1, 2]` }
    ],
    exos: [
      { type: 'predire', enonce: `Après <code>let a = [1, 2]; a.push(9);</code>, <code>a</code> vaut… ?`,
        options: ["[9, 1, 2]", "[1, 2, 9]", "[1, 9, 2]"], bonne: 1,
        explication: "push ajoute TOUJOURS à la fin : [1, 2, 9]." },
      { type: 'completer', enonce: `Complète pour ajouter <b>8</b> à la fin (liste doit valoir [5, 8]).`,
        extract: ['liste'],
        codeInitial: "let liste = [5];\nliste.push(___);",
        solution: "let liste = [5];\nliste.push(8);",
        verifie: v => JSON.stringify(v.liste) === '[5,8]' || "liste doit valoir [5, 8].",
        indice: "Passe 8 à push : liste.push(8);" },
      { type: 'bug', enonce: `Le joueur a écrit des crochets au lieu des parenthèses : rien n'est ajouté. Corrige.`,
        extract: ['liste'],
        codeInitial: "let liste = [1];\nliste.push[2];",
        solution: "let liste = [1];\nliste.push(2);",
        verifie: v => JSON.stringify(v.liste) === '[1,2]' || "push est une fonction : appelle-la avec des parenthèses.",
        indice: "push s'appelle avec des parenthèses : liste.push(2);" },
      { type: 'ecrire', enonce: `Pars de <code>[2]</code>, ajoute <b>4</b> puis <b>6</b> avec push (→ [2, 4, 6]).`,
        extract: ['chemin'],
        codeInitial: "let chemin = [2];\n// ajoute 4 puis 6\n",
        solution: "let chemin = [2];\nchemin.push(4);\nchemin.push(6);",
        verifie: (v, code) => (JSON.stringify(v.chemin) === '[2,4,6]' && /\.push/.test(code)) || "chemin doit devenir [2, 4, 6].",
        indice: "chemin.push(4); puis chemin.push(6);" }
    ],
    codeInitial: "// Le chemin contient déjà la case 2.\n// Ajoute 4 puis 6 à la fin du tableau.\n\n",
    indice: "chemin.push(4); puis chemin.push(6);  — l'ordre compte, le chemin doit être [2, 4, 6].",
    solution: "chemin.push(4);\nchemin.push(6);",
    requis: [{ re: /\.push\s*\(/, msg: "Utilise chemin.push(...) pour ajouter des cases au chemin !" }],
    etang: etang(8, 1, 0, 0, [[0, 0], [2, 0, 'mouche'], [4, 0, 'mouche'], [6, 0, 'mouche']]),
    api(sim){
      sim.chemin = [2];
      return { chemin: sim.chemin };
    },
    after(v, sim){
      if (JSON.stringify(sim.chemin) !== JSON.stringify([2, 4, 6]))
        return `Le chemin devrait être [2, 4, 6], mais il vaut [${sim.chemin.join(', ')}]. Ajoute 4 puis 6 avec push !`;
      for (const x of sim.chemin) allerA(sim, x, 0);
    },
    check(sim){
      if (sim.mangees === 3) return true;
      return "Le poisson n'a pas gobé les 3 crevettes du chemin.";
    }
  },
  {
    titre: "Transformer avec map",
    lecon: `📖 <code>map</code> fabrique un <b>nouveau tableau</b> en transformant chaque élément :
      <code>let doubles = [1, 2, 3].map(n =&gt; n * 2);</code> → [2, 4, 6]
      La fonction fléchée est appliquée à chaque élément, un par un.
      Le tableau d'origine n'est pas modifié.`,
    objectif: `Les crevettes 🦐 sont sur les cases <b>doubles</b> de celles du tableau <code>nombres</code>.
      Crée <code>doubles</code> avec <code>map</code> : le poisson visitera chaque case du résultat.`,
    decortiquer: [
      { titre: "Transformer chaque élément", code:
`let n = [1, 2, 3];
let d = n.map(x => x * 2);   // nouveau tableau [2, 4, 6]
// n reste [1, 2, 3] : l'original n'est pas modifié` }
    ],
    exos: [
      { type: 'predire', enonce: `Que donne <code>[1, 2, 3].map(x => x + 1)</code> ?`,
        options: ["[1, 2, 3]", "[2, 3, 4]", "6"], bonne: 1,
        explication: "map applique x + 1 à chaque élément : [2, 3, 4]." },
      { type: 'completer', enonce: `Complète l'opérateur pour <b>tripler</b> chaque élément (→ [3, 6, 9]).`,
        extract: ['triples'],
        codeInitial: "let t = [1, 2, 3];\nlet triples = t.map(x => x ___ 3);",
        solution: "let t = [1, 2, 3];\nlet triples = t.map(x => x * 3);",
        verifie: v => JSON.stringify(v.triples) === '[3,6,9]' || "triples doit valoir [3, 6, 9].",
        indice: "Multiplie par 3 : x => x * 3." },
      { type: 'bug', enonce: `Avec des accolades, la fléchée oublie le <code>return</code> : le résultat est vide. Corrige.`,
        extract: ['r'],
        codeInitial: "let t = [1, 2, 3];\nlet r = t.map(x => { x * 2 });",
        solution: "let t = [1, 2, 3];\nlet r = t.map(x => x * 2);",
        verifie: v => JSON.stringify(v.r) === '[2,4,6]' || "Avec des accolades il faudrait return ; enlève-les : x => x * 2.",
        indice: "Sans accolades, la fléchée renvoie directement : x => x * 2." },
      { type: 'ecrire', enonce: `Avec <code>map</code>, crée <code>carres</code> = le carré de chaque élément de <code>[2, 3, 4]</code> (→ [4, 9, 16]).`,
        extract: ['carres'],
        codeInitial: "// let carres = ...\n",
        solution: "let carres = [2, 3, 4].map(x => x * x);",
        verifie: (v, code) => (JSON.stringify(v.carres) === '[4,9,16]' && /\.map/.test(code)) || "carres doit valoir [4, 9, 16].",
        indice: "let carres = [2, 3, 4].map(x => x * x);" }
    ],
    codeInitial: "// Les crevettes sont sur les cases doubles des valeurs de nombres.\n// Crée le tableau doubles avec map !\n\nlet doubles = nombres;\n",
    indice: "let doubles = nombres.map(n => n * 2);  — chaque élément est multiplié par 2 dans le nouveau tableau.",
    solution: "let doubles = nombres.map(n => n * 2);",
    requis: [{ re: /\.map\s*\(/, msg: "Utilise la méthode map pour transformer le tableau !" }],
    scenarios: [
      { label: "nombres vaut [1, 2, 3]", env: { nombres: [1, 2, 3] },
        etang: etang(8, 1, 0, 0, [[0, 0], [2, 0, 'mouche'], [4, 0, 'mouche'], [6, 0, 'mouche']]) },
      { label: "nombres vaut [2, 3]", env: { nombres: [2, 3] },
        etang: etang(8, 1, 0, 0, [[0, 0], [4, 0, 'mouche'], [6, 0, 'mouche']]) }
    ],
    extract: ['doubles'],
    after(v, sim, env){
      const attendu = env.nombres.map(n => n * 2);
      if (!Array.isArray(v.doubles) || JSON.stringify(v.doubles) !== JSON.stringify(attendu))
        return `doubles devrait valoir [${attendu.join(', ')}]. Utilise map avec n => n * 2 !`;
      for (const x of v.doubles) allerA(sim, x, 0);
    },
    check(sim, v, env){
      if (sim.mangees === env.nombres.length) return true;
      return "Le poisson n'a pas visité toutes les cases du tableau transformé.";
    }
  },
  {
    titre: "Filtrer avec filter",
    lecon: `📖 <code>filter</code> fabrique un nouveau tableau en <b>gardant seulement</b>
      les éléments qui passent un test :
      <code>let petits = [3, 8, 1].filter(n =&gt; n &lt; 5);</code> → [3, 1]
      Au passage : <code>n % 2</code> donne le <b>reste</b> de la division par 2 — il vaut 0 si n est pair !`,
    objectif: `Seules les cases <b>paires</b> du tableau <code>nombres</code> ont un herbier avec une crevette 🦐.
      Crée le tableau <code>pairs</code> avec <code>filter</code> : le poisson visitera chaque case gardée.`,
    decortiquer: [
      { titre: "Garder certains éléments", code:
`let n = [3, 8, 1];
let petits = n.filter(x => x < 5);   // garde ceux qui passent le test → [3, 1]
8 % 2                                // 0 → pair ; 7 % 2 vaut 1 → impair` }
    ],
    exos: [
      { type: 'predire', enonce: `Que donne <code>[5, 2, 9, 1].filter(x => x &gt; 3)</code> ?`,
        options: ["[5, 9]", "[2, 1]", "[5, 2, 9, 1]"], bonne: 0,
        explication: "filter garde ceux dont le test est vrai : 5 et 9 sont > 3." },
      { type: 'predire', enonce: `Que vaut <code>6 % 2</code> ?`,
        options: ["0", "1", "3"], bonne: 0,
        explication: "6 est pair : le reste de sa division par 2 est 0." },
      { type: 'completer', enonce: `Complète le test pour garder les nombres <b>pairs</b> (reste nul).`,
        extract: ['pairs'],
        codeInitial: "let t = [3, 4, 7, 2];\nlet pairs = t.filter(x => x % 2 ___ 0);",
        solution: "let t = [3, 4, 7, 2];\nlet pairs = t.filter(x => x % 2 === 0);",
        verifie: v => JSON.stringify(v.pairs) === '[4,2]' || "Garde les x dont le reste par 2 vaut 0 : x % 2 === 0.",
        indice: "Teste l'égalité avec === : x % 2 === 0." },
      { type: 'ecrire', enonce: `Avec <code>filter</code>, garde dans <code>grands</code> les éléments de <code>[2, 9, 4, 7]</code> <b>&gt; 5</b> (→ [9, 7]).`,
        extract: ['grands'],
        codeInitial: "// let grands = ...\n",
        solution: "let grands = [2, 9, 4, 7].filter(x => x > 5);",
        verifie: (v, code) => (JSON.stringify(v.grands) === '[9,7]' && /\.filter/.test(code)) || "grands doit valoir [9, 7].",
        indice: "let grands = [2, 9, 4, 7].filter(x => x > 5);" }
    ],
    codeInitial: "// Garde seulement les nombres pairs (reste de la division par 2 égal à 0).\n\nlet pairs = nombres;\n",
    indice: "let pairs = nombres.filter(n => n % 2 === 0);  — le test n % 2 === 0 garde les nombres pairs.",
    solution: "let pairs = nombres.filter(n => n % 2 === 0);",
    requis: [
      { re: /\.filter\s*\(/, msg: "Utilise la méthode filter pour garder certains éléments !" },
      { re: /%/, msg: "Teste la parité avec le reste de division : n % 2 === 0" }
    ],
    scenarios: [
      { label: "nombres vaut [3, 4, 7, 2]", env: { nombres: [3, 4, 7, 2] },
        etang: etang(8, 1, 0, 0, [[0, 0], [4, 0, 'mouche'], [2, 0, 'mouche']]) },
      { label: "nombres vaut [5, 6, 1, 8]", env: { nombres: [5, 6, 1, 8] },
        etang: etang(10, 1, 0, 0, [[0, 0], [6, 0, 'mouche'], [8, 0, 'mouche']]) }
    ],
    extract: ['pairs'],
    after(v, sim, env){
      const attendu = env.nombres.filter(n => n % 2 === 0);
      if (!Array.isArray(v.pairs) || JSON.stringify(v.pairs) !== JSON.stringify(attendu))
        return `pairs devrait valoir [${attendu.join(', ')}]. Garde les éléments dont n % 2 === 0 !`;
      for (const x of v.pairs) allerA(sim, x, 0);
    },
    check(sim, v, env){
      if (sim.mangees === env.nombres.filter(n => n % 2 === 0).length) return true;
      return "Le poisson n'a pas visité toutes les cases paires.";
    }
  },
  {
    titre: "Résumer avec reduce",
    lecon: `📖 <code>reduce</code> <b>résume</b> un tableau en une seule valeur :
      <code>let total = [1, 2, 3].reduce((acc, n) =&gt; acc + n, 0);</code> → 6
      <code>acc</code> est l'accumulateur (il démarre à 0, le 2e argument),
      et à chaque élément, on renvoie sa nouvelle valeur.`,
    objectif: `Le tableau <code>nombres</code> contient les longueurs des coups de nageoire du poisson.
      Calcule <code>total</code> avec <code>reduce</code> : la crevette 🦐 attend sur la case du total !`,
    decortiquer: [
      { titre: "Résumer en une seule valeur", code:
`let n = [1, 2, 3];
let total = n.reduce((acc, x) => acc + x, 0);  // 6
// acc démarre à 0 (2e argument) et accumule à chaque élément` }
    ],
    exos: [
      { type: 'predire', enonce: `Que vaut <code>[1, 2, 3, 4].reduce((a, n) => a + n, 0)</code> ?`,
        options: ["4", "10", "24"], bonne: 1,
        explication: "reduce additionne tout : 1 + 2 + 3 + 4 = 10." },
      { type: 'completer', enonce: `Complète l'opérateur pour <b>additionner</b> le tableau (→ 9).`,
        extract: ['total'],
        codeInitial: "let t = [2, 3, 4];\nlet total = t.reduce((acc, n) => acc ___ n, 0);",
        solution: "let t = [2, 3, 4];\nlet total = t.reduce((acc, n) => acc + n, 0);",
        verifie: v => v.total === 9 || "La somme de [2, 3, 4] vaut 9.",
        indice: "Accumule avec + : acc + n." },
      { type: 'bug', enonce: `Le joueur voulait la somme mais a écrit <code>-</code> : le total est négatif. Corrige.`,
        extract: ['s'],
        codeInitial: "let t = [1, 2, 3];\nlet s = t.reduce((a, n) => a - n, 0);",
        solution: "let t = [1, 2, 3];\nlet s = t.reduce((a, n) => a + n, 0);",
        verifie: v => v.s === 6 || "Pour additionner, utilise + : 0 + 1 + 2 + 3 = 6.",
        indice: "Remplace le - par un + dans l'accumulateur." },
      { type: 'ecrire', enonce: `Avec <code>reduce</code>, calcule le <code>produit</code> de <code>[2, 3, 4]</code> (→ 24), en partant de <b>1</b>.`,
        extract: ['produit'],
        codeInitial: "// let produit = ...\n",
        solution: "let produit = [2, 3, 4].reduce((a, n) => a * n, 1);",
        verifie: (v, code) => (v.produit === 24 && /\.reduce/.test(code)) || "2 × 3 × 4 = 24 ; pense à démarrer l'accumulateur à 1.",
        indice: "let produit = [2, 3, 4].reduce((a, n) => a * n, 1);" }
    ],
    codeInitial: "// Additionne tous les éléments du tableau avec reduce.\n\nlet total = 0;\n",
    indice: "let total = nombres.reduce((acc, n) => acc + n, 0);  — acc accumule la somme, en partant de 0.",
    solution: "let total = nombres.reduce((acc, n) => acc + n, 0);",
    requis: [{ re: /\.reduce\s*\(/, msg: "Utilise la méthode reduce pour additionner le tableau !" }],
    scenarios: [
      { label: "nombres vaut [1, 2, 3]", env: { nombres: [1, 2, 3] },
        etang: etang(8, 1, 0, 0, [[0, 0], [6, 0, 'mouche']]) },
      { label: "nombres vaut [2, 2]", env: { nombres: [2, 2] },
        etang: etang(6, 1, 0, 0, [[0, 0], [4, 0, 'mouche']]) }
    ],
    extract: ['total'],
    after(v, sim){
      if (typeof v.total !== 'number') return "total doit contenir un nombre calculé avec reduce.";
      allerA(sim, v.total, 0);
    },
    check(sim, v, env){
      if (sim.mangees > 0) return true;
      const attendu = env.nombres.reduce((a, n) => a + n, 0);
      return `Le poisson a nagé jusqu'à la case ${sim.frog.x}, mais la somme du tableau vaut ${attendu}.`;
    },
    bravo(){ return "🎉 push, map, filter, reduce : tu manipules les tableaux comme un pro, et le brochet n'a rien vu passer ! 🗂️🐟"; }
  }
  ]
},
{
  id: 6, piste: 'js', nom: "Les objets", emoji: "🧩",
  description: "propriétés, objets imbriqués, méthodes, this, destructuring",
  mascotte: {
    emoji: '🦉', nom: 'la chouette', verbe: 'plane()', butin: '🗝️',
    pouvoir: "La chouette est la sage de l'étang : elle connaît les propriétés de chaque chose. Avec les objets, range x, y et energie dans une seule boîte bien organisée — et collecte les clés 🗝️ !",
    bulleMiam: 'Une clé ! 🗝️',
    msgHorsLimites: "😱 La chouette a plané hors de l'étang ! Vérifie tes valeurs.",
    msgChute: x => `💦 Splash ! La chouette a plongé dans l'eau (case ${x}). Elle ne peut se percher que sur les nénuphars !`
  },
  niveaux: [
  {
    titre: "Lire des propriétés",
    lecon: `📖 Un <b>objet</b> regroupe plusieurs valeurs nommées (des <b>propriétés</b>) :
      <code>let heros = { nom: "Minerve", age: 5 };</code>
      On lit une propriété avec un point : <code>heros.nom</code> → "Minerve".
      Parfait pour décrire une chose entière avec une seule variable !`,
    objectif: `L'objet <code>cle</code> contient la position de la clé 🗝️ : <code>{ x: ..., y: ... }</code>.
      Lis ses propriétés pour remplir les variables <code>x</code> et <code>y</code>.`,
    decortiquer: [
      { titre: "Lire une propriété avec le point", code:
`let heros = { nom: "Minerve", age: 5 };
heros.nom    // "Minerve"  (le point lit une propriété)
heros.age    // 5` }
    ],
    exos: [
      { type: 'predire', enonce: `Avec <code>let o = { a: 1, b: 2 };</code>, que vaut <code>o.b</code> ?`,
        options: ["1", "2", "b"], bonne: 1,
        explication: "o.b lit la propriété nommée b : elle vaut 2." },
      { type: 'completer', enonce: `Complète le nom de la propriété pour lire le nombre de <b>pattes</b>.`,
        extract: ['p'],
        codeInitial: "let chat = { nom: \"Félix\", pattes: 4 };\nlet p = chat.___;",
        solution: "let chat = { nom: \"Félix\", pattes: 4 };\nlet p = chat.pattes;",
        verifie: v => v.p === 4 || "Lis la propriété pattes : chat.pattes.",
        indice: "Après le point, écris le nom exact : chat.pattes." },
      { type: 'bug', enonce: `Le joueur a oublié le point : <code>ville</code> est pris pour une variable. Corrige.`,
        extract: ['v'],
        codeInitial: "let o = { ville: \"Lyon\" };\nlet v = o[ville];",
        solution: "let o = { ville: \"Lyon\" };\nlet v = o.ville;",
        verifie: v => v.v === "Lyon" || "Lis la propriété avec un point : o.ville.",
        indice: "Utilise le point : o.ville." },
      { type: 'ecrire', enonce: `Avec <code>let jeu = { titre: "Froggy", note: 5 };</code>, mets la <b>note</b> dans <code>n</code>.`,
        extract: ['n'],
        codeInitial: "let jeu = { titre: \"Froggy\", note: 5 };\n// let n = ...\n",
        solution: "let jeu = { titre: \"Froggy\", note: 5 };\nlet n = jeu.note;",
        verifie: (v, code) => (v.n === 5 && /jeu\.note/.test(code)) || "n doit recevoir jeu.note.",
        indice: "let n = jeu.note;" }
    ],
    codeInitial: "// L'objet cle contient les coordonnées de la clé.\n// Lis ses propriétés avec le point !\n\nlet x = 0;\nlet y = 0;\n",
    indice: "let x = cle.x; et let y = cle.y;  — le point permet de lire une propriété de l'objet.",
    solution: "let x = cle.x;\nlet y = cle.y;",
    requis: [
      { re: /cle\s*\.\s*x/, msg: "Lis la propriété x de l'objet : cle.x" },
      { re: /cle\s*\.\s*y/, msg: "Lis la propriété y de l'objet : cle.y" }
    ],
    scenarios: [
      { label: "la clé est en (4, 2)", env: { cle: { x: 4, y: 2 } },
        etang: etang(6, 4, 0, 0, [[0, 0], [4, 2, 'mouche']]) },
      { label: "la clé est en (1, 3)", env: { cle: { x: 1, y: 3 } },
        etang: etang(5, 4, 0, 0, [[0, 0], [1, 3, 'mouche']]) }
    ],
    extract: ['x', 'y'],
    after(v, sim){
      if (typeof v.x !== 'number' || typeof v.y !== 'number')
        return "x et y doivent contenir les nombres lus dans l'objet cle.";
      allerA(sim, v.x, v.y);
    },
    check(sim, v, env){
      if (sim.mangees > 0) return true;
      return `La chouette est en (${sim.frog.x},${sim.frog.y}), mais la clé est en (${env.cle.x},${env.cle.y}).`;
    }
  },
  {
    titre: "Créer un objet",
    lecon: `📖 On crée un objet avec des <b>accolades</b> et des paires <code>nom: valeur</code> :
      <code>let point = { x: 2, y: 7 };</code>
      Chaque propriété est séparée par une virgule.
      On peut aussi modifier après coup : <code>point.x = 3;</code>`,
    objectif: `La clé 🗝️ est sur la case <b>(5, 1)</b>. Crée un objet <code>cible</code>
      avec les deux propriétés <code>x</code> et <code>y</code> qui donnent cette position.`,
    decortiquer: [
      { titre: "Fabriquer un objet", code:
`let point = { x: 2, y: 7 };   // propriétés séparées par des virgules
point.x = 3;                  // on peut modifier après coup
// point vaut { x: 3, y: 7 }` }
    ],
    exos: [
      { type: 'predire', enonce: `Dans un objet, on sépare deux propriétés par… ?`,
        options: ["un point-virgule ;", "une virgule ,", "un deux-points :"], bonne: 1,
        explication: "Les propriétés sont séparées par des virgules ; le deux-points relie un nom à sa valeur." },
      { type: 'completer', enonce: `Complète la valeur pour que le personnage se nomme <b>"Zoe"</b>.`,
        extract: ['perso'],
        codeInitial: "let perso = { nom: ___, pv: 100 };",
        solution: "let perso = { nom: \"Zoe\", pv: 100 };",
        verifie: v => (v.perso && v.perso.nom === "Zoe") || "La propriété nom doit valoir \"Zoe\".",
        indice: "Mets le texte entre guillemets : nom: \"Zoe\"." },
      { type: 'bug', enonce: `Le joueur a utilisé <code>=</code> au lieu de <code>:</code> dans l'objet. Corrige.`,
        extract: ['o'],
        codeInitial: "let o = { x = 5 };",
        solution: "let o = { x: 5 };",
        verifie: v => (v.o && v.o.x === 5) || "Dans un objet, on relie nom et valeur par deux-points : x: 5.",
        indice: "Remplace le = par : → { x: 5 }." },
      { type: 'ecrire', enonce: `Crée un objet <code>cible</code> avec <code>x</code> = <b>5</b> et <code>y</code> = <b>1</b>.`,
        extract: ['cible'],
        codeInitial: "// let cible = ...\n",
        solution: "let cible = { x: 5, y: 1 };",
        verifie: (v, code) => (v.cible && v.cible.x === 5 && v.cible.y === 1 && /\{/.test(code)) || "cible doit valoir { x: 5, y: 1 }.",
        indice: "let cible = { x: 5, y: 1 };" }
    ],
    codeInitial: "// Crée un objet avec deux propriétés, x et y,\n// pour viser la case (5, 1).\n\nlet cible = null;\n",
    indice: "let cible = { x: 5, y: 1 };  — deux propriétés entre accolades, séparées par une virgule.",
    solution: "let cible = { x: 5, y: 1 };",
    requis: [
      { re: /\{[\s\S]*x\s*:/, msg: "Crée un objet avec une propriété x : { x: ..., y: ... }" },
      { re: /y\s*:/, msg: "Ajoute la propriété y à ton objet !" }
    ],
    etang: etang(7, 3, 0, 0, [[0, 0], [5, 1, 'mouche']]),
    extract: ['cible'],
    after(v, sim){
      if (!v.cible || typeof v.cible !== 'object')
        return "cible doit être un objet créé avec des accolades : { x: ..., y: ... }";
      if (typeof v.cible.x !== 'number' || typeof v.cible.y !== 'number')
        return "L'objet cible doit avoir deux propriétés nombres : x et y.";
      allerA(sim, v.cible.x, v.cible.y);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return `La chouette est en (${sim.frog.x},${sim.frog.y}), mais la clé est en (5,1).`;
    }
  },
  {
    titre: "Objets imbriqués",
    lecon: `📖 Une propriété peut elle-même être un <b>objet</b> : on parle d'objets <b>imbriqués</b>.
      <code>let heros = { sac: { or: 10 } };</code>
      Pour descendre jusqu'à la valeur, on <b>enchaîne les points</b> :
      <code>heros.sac.or</code> → 10. Autant de points que de niveaux à traverser !`,
    objectif: `L'objet <code>carte</code> cache la clé 🗝️ dans un sous-objet <code>tresor</code> :
      <code>{ tresor: { x: ..., y: ... } }</code>. Descends jusqu'à <code>carte.tresor.x</code>
      et <code>carte.tresor.y</code> pour remplir <code>x</code> et <code>y</code>.`,
    decortiquer: [
      { titre: "Enchaîner les points", code:
`let heros = { sac: { or: 10 } };
heros.sac        // { or: 10 }  (une propriété qui est un objet)
heros.sac.or     // 10  (un point par niveau à traverser)` }
    ],
    exos: [
      { type: 'predire', enonce: `Avec <code>let o = { a: { b: 7 } };</code>, que vaut <code>o.a.b</code> ?`,
        options: ["{ b: 7 }", "7", "undefined"], bonne: 1,
        explication: "o.a est l'objet { b: 7 }, et o.a.b descend jusqu'à 7." },
      { type: 'completer', enonce: `Complète pour lire le <b>score</b> imbriqué (→ 42).`,
        extract: ['s'],
        codeInitial: "let jeu = { joueur: { score: 42 } };\nlet s = jeu.joueur.___;",
        solution: "let jeu = { joueur: { score: 42 } };\nlet s = jeu.joueur.score;",
        verifie: v => v.s === 42 || "Descends jusqu'à jeu.joueur.score.",
        indice: "jeu.joueur.score." },
      { type: 'bug', enonce: `Le joueur a sauté un niveau (<code>tresor</code>) : il obtient undefined. Corrige.`,
        extract: ['px'],
        codeInitial: "let o = { carte: { tresor: { x: 3 } } };\nlet px = o.carte.x;",
        solution: "let o = { carte: { tresor: { x: 3 } } };\nlet px = o.carte.tresor.x;",
        verifie: v => v.px === 3 || "Il faut traverser tresor aussi : o.carte.tresor.x.",
        indice: "Ajoute .tresor : o.carte.tresor.x." },
      { type: 'ecrire', enonce: `Avec <code>let boite = { interieur: { valeur: 9 } };</code>, mets <b>9</b> dans <code>n</code>.`,
        extract: ['n'],
        codeInitial: "let boite = { interieur: { valeur: 9 } };\n// let n = ...\n",
        solution: "let boite = { interieur: { valeur: 9 } };\nlet n = boite.interieur.valeur;",
        verifie: (v, code) => (v.n === 9 && /interieur\.valeur/.test(code)) || "n doit valoir boite.interieur.valeur.",
        indice: "let n = boite.interieur.valeur;" }
    ],
    codeInitial: "// La position est cachée dans carte.tresor : { tresor: { x, y } }.\n// Enchaîne les points pour descendre jusqu'à x et y !\n\nlet x = 0;\nlet y = 0;\n",
    indice: "let x = carte.tresor.x; et let y = carte.tresor.y;  — deux points pour traverser les deux objets.",
    solution: "let x = carte.tresor.x;\nlet y = carte.tresor.y;",
    requis: [
      { re: /carte\s*\.\s*tresor\s*\.\s*x/, msg: "Descends jusqu'à la propriété imbriquée : carte.tresor.x" },
      { re: /carte\s*\.\s*tresor\s*\.\s*y/, msg: "Et carte.tresor.y pour la profondeur !" }
    ],
    scenarios: [
      { label: "le trésor est en (4, 2)", env: { carte: { tresor: { x: 4, y: 2 } } },
        etang: etang(6, 4, 0, 0, [[0, 0], [4, 2, 'mouche']]) },
      { label: "le trésor est en (2, 1)", env: { carte: { tresor: { x: 2, y: 1 } } },
        etang: etang(5, 3, 0, 0, [[0, 0], [2, 1, 'mouche']]) }
    ],
    extract: ['x', 'y'],
    after(v, sim){
      if (typeof v.x !== 'number' || typeof v.y !== 'number')
        return "x et y doivent contenir les nombres lus dans carte.tresor.";
      allerA(sim, v.x, v.y);
    },
    check(sim, v, env){
      if (sim.mangees > 0) return true;
      return `La chouette est en (${sim.frog.x},${sim.frog.y}), mais la clé est en (${env.carte.tresor.x},${env.carte.tresor.y}).`;
    }
  },
  {
    titre: "Méthodes et this",
    lecon: `📖 Une propriété peut être une fonction : c'est une <b>méthode</b>.
      À l'intérieur, <code>this</code> désigne <b>l'objet lui-même</b> :
      <code>let compteur = { n: 0, ajouter() { this.n = this.n + 1; } };</code>
      <code>compteur.ajouter();</code> → compteur.n vaut 1.`,
    objectif: `Complète la méthode <code>plane(n)</code> : elle doit <b>ajouter n</b> à <code>this.position</code>.
      Après <code>plane(2)</code> et <code>plane(3)</code>, la chouette sera sur la case 5 — la clé 🗝️ !`,
    decortiquer: [
      { titre: "Une méthode et this", code:
`let compteur = {
  n: 0,
  ajouter() { this.n = this.n + 1; }  // this = l'objet lui-même
};
compteur.ajouter();   // compteur.n vaut 1` }
    ],
    exos: [
      { type: 'predire', enonce: `Dans une méthode, <code>this</code> désigne… ?`,
        options: ["la fonction", "l'objet lui-même", "rien du tout"], bonne: 1,
        explication: "this pointe vers l'objet sur lequel la méthode est appelée." },
      { type: 'completer', enonce: `Complète pour ajouter <code>n</code> à l'or de l'objet (sac.or doit valoir 8).`,
        extract: ['sac'],
        codeInitial: "let sac = {\n  or: 5,\n  gagner(n) { this.or = this.___ + n; }\n};\nsac.gagner(3);",
        solution: "let sac = {\n  or: 5,\n  gagner(n) { this.or = this.or + n; }\n};\nsac.gagner(3);",
        verifie: v => (v.sac && v.sac.or === 8) || "this.or + n doit donner 8 après gagner(3).",
        indice: "Relis l'or actuel avec this.or : this.or = this.or + n." },
      { type: 'bug', enonce: `La méthode oublie <code>this</code> : <code>n</code> n'existe pas. Corrige.`,
        extract: ['c'],
        codeInitial: "let c = { n: 0, inc() { n = n + 1; } };\nc.inc();",
        solution: "let c = { n: 0, inc() { this.n = this.n + 1; } };\nc.inc();",
        verifie: v => (v.c && v.c.n === 1) || "Pour toucher la propriété de l'objet, écris this.n.",
        indice: "Ajoute this. devant n : this.n = this.n + 1." },
      { type: 'ecrire', enonce: `Complète la méthode <code>double()</code> pour qu'elle fasse <code>this.v = this.v * 2</code>.`,
        extract: ['obj'],
        codeInitial: "let obj = {\n  v: 5,\n  double() {\n    // ...\n  }\n};\nobj.double();",
        solution: "let obj = {\n  v: 5,\n  double() {\n    this.v = this.v * 2;\n  }\n};\nobj.double();",
        verifie: (v, code) => (v.obj && v.obj.v === 10 && /this\.v/.test(code)) || "Après double(), obj.v doit valoir 10.",
        indice: "this.v = this.v * 2;" }
    ],
    codeInitial: "const chouette = {\n  position: 0,\n  plane(n) {\n    // ajoute n à la position de l'objet (utilise this !)\n  }\n};\n\nchouette.plane(2);\nchouette.plane(3);\n",
    indice: "Dans la méthode : this.position = this.position + n;  — this désigne l'objet chouette.",
    solution: "const chouette = {\n  position: 0,\n  plane(n) {\n    this.position = this.position + n;\n  }\n};\n\nchouette.plane(2);\nchouette.plane(3);",
    requis: [{ re: /this\s*\.\s*position/, msg: "Utilise this.position pour modifier la position de l'objet !" }],
    etang: etang(7, 1, 0, 0, [[0, 0], [5, 0, 'mouche']]),
    extract: ['chouette'],
    after(v, sim){
      if (!v.chouette || typeof v.chouette.plane !== 'function')
        return "L'objet chouette doit garder sa méthode plane(n) !";
      if (v.chouette.position !== 5)
        return `Après plane(2) et plane(3), position devrait valoir 5, mais elle vaut ${v.chouette.position}.`;
      allerA(sim, v.chouette.position, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "La chouette n'a pas atteint la clé de la case 5.";
    }
  },
  {
    titre: "Le destructuring",
    lecon: `📖 Le <b>destructuring</b> extrait plusieurs propriétés d'un coup :
      <code>const { x, y } = point;</code>
      crée les variables <code>x</code> et <code>y</code> à partir de <code>point.x</code> et <code>point.y</code>.
      Une ligne au lieu de deux — les pros ne font plus autrement !`,
    objectif: `L'objet <code>point</code> contient la position de la clé 🗝️.
      Extrais <code>x</code> et <code>y</code> en <b>une seule ligne</b> grâce au destructuring.`,
    decortiquer: [
      { titre: "Extraire plusieurs propriétés d'un coup", code:
`const point = { x: 3, y: 7 };
const { x, y } = point;   // crée x (3) et y (7) en une ligne
// équivaut à const x = point.x; const y = point.y;` }
    ],
    exos: [
      { type: 'predire', enonce: `Avec <code>const { a } = { a: 5, b: 9 };</code>, que vaut <code>a</code> ?`,
        options: ["5", "9", "{ a: 5, b: 9 }"], bonne: 0,
        explication: "Le destructuring crée une variable a qui prend la propriété a de l'objet : 5." },
      { type: 'completer', enonce: `Complète pour extraire la propriété <code>nom</code> (→ "Zoe").`,
        extract: ['nom'],
        codeInitial: "const perso = { nom: \"Zoe\", pv: 100 };\nconst { ___ } = perso;",
        solution: "const perso = { nom: \"Zoe\", pv: 100 };\nconst { nom } = perso;",
        verifie: v => v.nom === "Zoe" || "Mets le nom de la propriété entre accolades : { nom }.",
        indice: "const { nom } = perso;" },
      { type: 'bug', enonce: `Le joueur a utilisé des crochets <code>[ ]</code> (pour tableaux) au lieu des accolades. Corrige.`,
        extract: ['x', 'y'],
        codeInitial: "const [ x, y ] = { x: 2, y: 3 };",
        solution: "const { x, y } = { x: 2, y: 3 };",
        verifie: v => (v.x === 2 && v.y === 3) || "Pour un objet, le destructuring utilise des accolades { }.",
        indice: "Remplace [ ] par { } : const { x, y } = ...;" },
      { type: 'ecrire', enonce: `Avec <code>const p = { x: 4, y: 1 };</code>, extrais <code>x</code> et <code>y</code> en <b>une ligne</b> (destructuring).`,
        extract: ['x', 'y'],
        codeInitial: "const p = { x: 4, y: 1 };\n// const { ... } = p;\n",
        solution: "const p = { x: 4, y: 1 };\nconst { x, y } = p;",
        verifie: (v, code) => (v.x === 4 && v.y === 1 && /\{[^}]*\}\s*=/.test(code)) || "Extrais les deux d'un coup : const { x, y } = p.",
        indice: "const { x, y } = p;" }
    ],
    codeInitial: "// Extrais x et y de l'objet point en UNE ligne,\n// avec la syntaxe du destructuring.\n\nlet x = 0;\nlet y = 0;\n",
    indice: "const { x, y } = point;  — les accolades à gauche du = font le destructuring.",
    solution: "const { x, y } = point;",
    requis: [{ re: /(const|let)\s*\{/, msg: "Utilise le destructuring : const { x, y } = point;" }],
    scenarios: [
      { label: "point vaut { x: 3, y: 2 }", env: { point: { x: 3, y: 2 } },
        etang: etang(5, 3, 0, 0, [[0, 0], [3, 2, 'mouche']]) },
      { label: "point vaut { x: 2, y: 0 }", env: { point: { x: 2, y: 0 } },
        etang: etang(4, 2, 0, 0, [[0, 0], [2, 0, 'mouche']]) }
    ],
    extract: ['x', 'y'],
    after(v, sim){
      if (typeof v.x !== 'number' || typeof v.y !== 'number')
        return "x et y doivent contenir les valeurs extraites de point.";
      allerA(sim, v.x, v.y);
    },
    check(sim, v, env){
      if (sim.mangees > 0) return true;
      return `La chouette est en (${sim.frog.x},${sim.frog.y}), mais la clé est en (${env.point.x},${env.point.y}).`;
    },
    bravo(){ return "🎉 Propriétés, méthodes, this, destructuring : les objets sont à toi, dit la sage chouette ! 🧩🦉"; }
  }
  ]
},
{
  id: 7, piste: 'js', nom: "DOM & événements", emoji: "🖱️",
  description: "addEventListener, écouteurs, objet événement",
  mascotte: {
    emoji: '🦆', nom: 'le canard', verbe: 'nage()', butin: '🍞',
    pouvoir: "Le canard réagit à tout ! Branche des écouteurs avec addEventListener : chaque clic et chaque touche du clavier le font nager vers les miettes de pain 🍞.",
    bulleMiam: 'Une miette ! 🍞',
    msgHorsLimites: "😱 Le canard a nagé hors de l'étang ! Vérifie tes valeurs.",
    msgChute: x => `🪤 Le canard s'est emmêlé dans les roseaux (case ${x}) ! Il ne peut nager que sur les cases dégagées.`
  },
  niveaux: [
  {
    titre: "Écouter un événement",
    lecon: `📖 Sur une page web, le code réagit aux <b>événements</b> : clics, touches, souris…
      On <b>branche une fonction</b> sur un événement avec :
      <code>bouton.addEventListener("clic", maFonction);</code>
      À chaque événement, la fonction est appelée. ⚠️ On la passe <b>sans parenthèses</b> —
      c'est le bouton qui l'appellera ! (Sur une vraie page, l'événement s'appelle <code>"click"</code>.)`,
    objectif: `Le public va cliquer <b>3 fois</b> sur le bouton. Branche la fonction <code>nage</code>
      sur l'événement <code>"clic"</code> du <code>bouton</code> : le canard avancera à chaque clic,
      jusqu'à la miette de pain 🍞 de la case 3.`,
    decortiquer: [
      { titre: "Brancher un écouteur", code:
`bouton.addEventListener("clic", maFonction);
// à chaque clic, le bouton appelle maFonction
// on la passe SANS parenthèses (sinon on passerait son résultat)` }
    ],
    exos: [
      { type: 'predire', enonce: `Dans <code>bouton.addEventListener("clic", nage)</code>, on passe <code>nage</code>… ?`,
        options: ["avec des parenthèses", "sans parenthèses"], bonne: 1,
        explication: "On passe la fonction elle-même (sans ()) ; c'est le bouton qui l'appellera à chaque clic." },
      { type: 'completer', enonce: `Complète pour brancher <code>avance</code> sur les clics (n doit valoir 2 après 2 clics).`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener(\"clic\", ___);\nbouton.cliquer();\nbouton.cliquer();",
        solution: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener(\"clic\", avance);\nbouton.cliquer();\nbouton.cliquer();",
        verifie: v => v.n === 2 || "Branche avance : chaque clic doit faire n + 1.",
        indice: "Passe avance sans parenthèses : addEventListener(\"clic\", avance)." },
      { type: 'bug', enonce: `Le joueur a mis des parenthèses à <code>avance</code> : il passe son résultat, pas la fonction. Corrige.`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener(\"clic\", avance());\nbouton.cliquer();\nbouton.cliquer();",
        solution: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener(\"clic\", avance);\nbouton.cliquer();\nbouton.cliquer();",
        verifie: (v, code) => (v.n === 2 && /avance\s*\)/.test(code)) || "Enlève les () : passe la fonction avance, pas avance().",
        indice: "addEventListener(\"clic\", avance) — sans parenthèses après avance." },
      { type: 'ecrire', enonce: `Branche toi-même <code>avance</code> sur l'événement <code>"clic"</code> (n doit valoir 3 après 3 clics).`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\n// branche avance sur \"clic\" ici\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();",
        solution: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener(\"clic\", avance);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();",
        verifie: (v, code) => (v.n === 3 && /addEventListener/.test(code)) || "Après 3 clics, n doit valoir 3.",
        indice: "bouton.addEventListener(\"clic\", avance);" }
    ],
    codeInitial: "// bouton.addEventListener(type, fonction) branche une fonction sur un événement.\n// nage() avance le canard d'une case. Le public va cliquer 3 fois !\n\nnage();\n",
    indice: "bouton.addEventListener(\"clic\", nage);  — sans parenthèses après nage : le bouton appellera la fonction à chaque clic.",
    solution: "bouton.addEventListener(\"clic\", nage);",
    requis: [{ re: /addEventListener\s*\(\s*["']clic["']\s*,\s*nage\s*\)/, msg: "Branche la fonction sans parenthèses : bouton.addEventListener(\"clic\", nage);" }],
    etang: etang(5, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0, 'mouche']]),
    api(sim){
      sim.bouton = cibleEvenements();
      return {
        bouton: sim.bouton,
        nage: () => allerA(sim, sim.frog.x + 1, sim.frog.y)
      };
    },
    after(v, sim){
      try {
        for (let i = 0; i < 3; i++) sim.bouton._declencher('clic');
      } catch (e){ return traduireErreur(e); }
    },
    check(sim){
      if (sim.frog.x === 3 && sim.mangees > 0) return true;
      return `Après les 3 clics, le canard est sur la case ${sim.frog.x} au lieu de la case 3.`;
    }
  },
  {
    titre: "Un écouteur sur mesure",
    lecon: `📖 L'écouteur peut être une <b>fonction fléchée</b> écrite sur place :
      <code>bouton.addEventListener("clic", () =&gt; { ... });</code>
      Pratique quand la réaction n'existe pas toute prête :
      tu écris exactement ce qui doit se passer à chaque événement.`,
    objectif: `Cette fois, le public ne cliquera que <b>2 fois</b>, mais la miette 🍞 est sur la case 4 !
      Branche un écouteur fléché qui appelle <code>nage()</code> <b>deux fois</b> par clic.`,
    decortiquer: [
      { titre: "Un écouteur écrit sur place", code:
`bouton.addEventListener("clic", () => {
  // ce bloc s'exécute à CHAQUE clic
});` }
    ],
    exos: [
      { type: 'predire', enonce: `Un écouteur fléché <code>() => { ... }</code> s'exécute… ?`,
        options: ["une seule fois tout de suite", "à chaque événement"], bonne: 1,
        explication: "Le bloc de l'écouteur est rejoué à chaque fois que l'événement se produit." },
      { type: 'completer', enonce: `Complète pour nager <b>deux fois</b> par clic (n doit valoir 4 après 2 clics).`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener(\"clic\", () => {\n  avance();\n  ___;\n});\nbouton.cliquer();\nbouton.cliquer();",
        solution: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener(\"clic\", () => {\n  avance();\n  avance();\n});\nbouton.cliquer();\nbouton.cliquer();",
        verifie: v => v.n === 4 || "Deux appels à avance() par clic × 2 clics = 4.",
        indice: "Ajoute un second avance(); dans le bloc de l'écouteur." },
      { type: 'bug', enonce: `Il manque la flèche <code>=&gt;</code> : ce n'est pas une fonction valide. Corrige.`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener(\"clic\", () {\n  avance();\n  avance();\n});\nbouton.cliquer();\nbouton.cliquer();",
        solution: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener(\"clic\", () => {\n  avance();\n  avance();\n});\nbouton.cliquer();\nbouton.cliquer();",
        verifie: (v, code) => (v.n === 4 && /=>/.test(code)) || "Une fléchée a besoin de => entre () et { }.",
        indice: "Ajoute la flèche : () => { ... }." },
      { type: 'ecrire', enonce: `Écris un écouteur fléché qui nage <b>3 fois</b> par clic (n doit valoir 3 après 1 clic).`,
        extract: ['n'],
        codeInitial: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\n// écris ton écouteur fléché ici\nbouton.cliquer();",
        solution: "let n = 0;\nfunction avance() { n = n + 1; }\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } };\nbouton.addEventListener(\"clic\", () => {\n  avance();\n  avance();\n  avance();\n});\nbouton.cliquer();",
        verifie: (v, code) => (v.n === 3 && /=>/.test(code) && /addEventListener/.test(code)) || "Un clic doit déclencher 3 nages.",
        indice: "bouton.addEventListener(\"clic\", () => { avance(); avance(); avance(); });" }
    ],
    codeInitial: "// 2 clics seulement, mais 4 cases à franchir...\n// Écris un écouteur fléché qui nage DEUX fois par clic !\n\nbouton.addEventListener(\"clic\", nage);\n",
    indice: "bouton.addEventListener(\"clic\", () => { nage(); nage(); });  — la fléchée est appelée à chaque clic.",
    solution: "bouton.addEventListener(\"clic\", () => {\n  nage();\n  nage();\n});",
    requis: [
      { re: /addEventListener\s*\(\s*["']clic["']/, msg: "Branche un écouteur sur l'événement \"clic\" du bouton !" },
      { re: /=>/, msg: "Écris l'écouteur en fonction fléchée : () => { ... }" }
    ],
    etang: etang(6, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0, 'mouche']]),
    api(sim){
      sim.bouton = cibleEvenements();
      return {
        bouton: sim.bouton,
        nage: () => allerA(sim, sim.frog.x + 1, sim.frog.y)
      };
    },
    after(v, sim){
      try {
        for (let i = 0; i < 2; i++) sim.bouton._declencher('clic');
      } catch (e){ return traduireErreur(e); }
    },
    check(sim){
      if (sim.frog.x === 4 && sim.mangees > 0) return true;
      return `Après les 2 clics, le canard est sur la case ${sim.frog.x} au lieu de la case 4. Chaque clic doit le faire nager DEUX fois !`;
    }
  },
  {
    titre: "L'objet événement",
    lecon: `📖 L'écouteur reçoit un <b>objet événement</b> qui décrit ce qui s'est passé :
      <code>clavier.addEventListener("touche", e =&gt; { ... });</code>
      Ici, <code>e.touche</code> contient le nom de la touche pressée.
      (Sur une vraie page : l'événement <code>"keydown"</code> et la propriété <code>e.key</code>.)`,
    objectif: `Le public va pianoter ! À chaque touche pressée, <code>e.touche</code> vaut
      <code>"droite"</code> ou <code>"bas"</code>. Fais nager le canard dans la bonne direction
      avec <code>droite()</code> ou <code>bas()</code> — la suite de touches change à chaque situation !`,
    decortiquer: [
      { titre: "L'écouteur reçoit un objet événement", code:
`clavier.addEventListener("touche", e => {
  // e décrit l'événement
  // e.touche contient le nom de la touche pressée
});` }
    ],
    exos: [
      { type: 'predire', enonce: `L'écouteur reçoit un paramètre qui décrit l'événement. On le nomme souvent… ?`,
        options: ["e", "clic", "touche"], bonne: 0,
        explication: "Par convention on l'appelle e (pour « event ») ; il porte les détails de l'événement." },
      { type: 'completer', enonce: `Complète pour lire le nom de la touche pressée (dir doit valoir "droite").`,
        extract: ['dir'],
        codeInitial: "let dir = \"\";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\nclavier.addEventListener(\"touche\", e => {\n  dir = e.___;\n});\nclavier.presser({ touche: \"droite\" });",
        solution: "let dir = \"\";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\nclavier.addEventListener(\"touche\", e => {\n  dir = e.touche;\n});\nclavier.presser({ touche: \"droite\" });",
        verifie: v => v.dir === "droite" || "Lis la propriété touche de l'événement : e.touche.",
        indice: "dir = e.touche;" },
      { type: 'bug', enonce: `Le joueur range <code>e</code> entier au lieu de la propriété. Corrige pour obtenir le texte de la touche.`,
        extract: ['dir'],
        codeInitial: "let dir = \"\";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\nclavier.addEventListener(\"touche\", e => {\n  dir = e;\n});\nclavier.presser({ touche: \"bas\" });",
        solution: "let dir = \"\";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\nclavier.addEventListener(\"touche\", e => {\n  dir = e.touche;\n});\nclavier.presser({ touche: \"bas\" });",
        verifie: v => v.dir === "bas" || "e est l'objet entier ; ce qu'il te faut est e.touche.",
        indice: "Ajoute .touche : dir = e.touche." },
      { type: 'ecrire', enonce: `Écris l'écouteur pour ranger <code>e.touche</code> dans <code>dir</code> (attendu : "haut").`,
        extract: ['dir'],
        codeInitial: "let dir = \"\";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\n// écris ton écouteur \"touche\" ici\nclavier.presser({ touche: \"haut\" });",
        solution: "let dir = \"\";\nconst clavier = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, presser(e) { this.fns.forEach(f => f(e)); } };\nclavier.addEventListener(\"touche\", e => {\n  dir = e.touche;\n});\nclavier.presser({ touche: \"haut\" });",
        verifie: (v, code) => (v.dir === "haut" && /e\.touche/.test(code)) || "dir doit recevoir e.touche.",
        indice: "clavier.addEventListener(\"touche\", e => { dir = e.touche; });" }
    ],
    codeInitial: "// e.touche vaut \"droite\" ou \"bas\".\n// droite() et bas() font nager le canard d'une case.\n\nclavier.addEventListener(\"touche\", e => {\n  droite();\n});\n",
    indice: "Dans l'écouteur : if (e.touche === \"droite\") { droite(); } else { bas(); }",
    solution: "clavier.addEventListener(\"touche\", e => {\n  if (e.touche === \"droite\") {\n    droite();\n  } else {\n    bas();\n  }\n});",
    requis: [
      { re: /addEventListener\s*\(\s*["']touche["']/, msg: "Branche un écouteur sur l'événement \"touche\" du clavier !" },
      { re: /\bif\s*\(/, msg: "Teste e.touche avec un if pour choisir la direction !" }
    ],
    scenarios: [
      { label: "touches pressées : droite, droite, bas", env: { touches: ["droite", "droite", "bas"] },
        etang: etang(4, 2, 0, 0, [[0, 0], [1, 0], [2, 0], [2, 1, 'mouche']]) },
      { label: "touches pressées : bas, droite", env: { touches: ["bas", "droite"] },
        etang: etang(3, 2, 0, 0, [[0, 0], [0, 1], [1, 1, 'mouche']]) }
    ],
    api(sim){
      sim.clavier = cibleEvenements();
      return {
        clavier: sim.clavier,
        droite: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
        bas: () => allerA(sim, sim.frog.x, sim.frog.y + 1)
      };
    },
    after(v, sim, env){
      try {
        for (const t of env.touches) sim.clavier._declencher('touche', { touche: t });
      } catch (e){ return traduireErreur(e); }
    },
    check(sim, v, env){
      if (sim.mangees > 0) return true;
      return `Le canard est en (${sim.frog.x},${sim.frog.y}) : il n'a pas suivi les touches jusqu'à la miette. Lis bien e.touche !`;
    }
  },
  {
    titre: "Plusieurs écouteurs",
    lecon: `📖 Une page peut avoir <b>plusieurs éléments</b> qui écoutent chacun leurs événements :
      chaque bouton a SES écouteurs, et seul le bouton cliqué appelle les siens.
      <code>boutonA.addEventListener("clic", faireA);</code>
      <code>boutonB.addEventListener("clic", faireB);</code>`,
    objectif: `Deux boutons commandent le canard : branche <code>droite</code> sur <code>boutonDroite</code>
      et <code>bas</code> sur <code>boutonBas</code>. Le public cliquera sur les deux,
      dans un ordre qui change à chaque situation !`,
    decortiquer: [
      { titre: "Chaque élément a ses écouteurs", code:
`boutonA.addEventListener("clic", faireA);
boutonB.addEventListener("clic", faireB);
// seul le bouton réellement cliqué appelle SES écouteurs` }
    ],
    exos: [
      { type: 'predire', enonce: `<code>boutonA</code> écoute <code>faireA</code>. Si on clique sur <code>boutonB</code>… ?`,
        options: ["faireA s'exécute", "faireA ne s'exécute pas"], bonne: 1,
        explication: "Seul le bouton cliqué déclenche ses propres écouteurs : boutonB n'appelle pas faireA." },
      { type: 'completer', enonce: `Complète pour brancher le 2e écouteur sur <code>boutonB</code> (a = 1, b = 2 attendus).`,
        extract: ['a', 'b'],
        codeInitial: "let a = 0, b = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonA = fab(), boutonB = fab();\nboutonA.addEventListener(\"clic\", () => { a = a + 1; });\n___.addEventListener(\"clic\", () => { b = b + 1; });\nboutonA.cliquer();\nboutonB.cliquer();\nboutonB.cliquer();",
        solution: "let a = 0, b = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonA = fab(), boutonB = fab();\nboutonA.addEventListener(\"clic\", () => { a = a + 1; });\nboutonB.addEventListener(\"clic\", () => { b = b + 1; });\nboutonA.cliquer();\nboutonB.cliquer();\nboutonB.cliquer();",
        verifie: v => (v.a === 1 && v.b === 2) || "Le 2e écouteur va sur boutonB : a = 1, b = 2.",
        indice: "Remplace ___ par boutonB." },
      { type: 'bug', enonce: `Les deux écouteurs sont branchés sur <code>boutonA</code> : <code>boutonB</code> ne fait rien. Corrige.`,
        extract: ['a', 'b'],
        codeInitial: "let a = 0, b = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonA = fab(), boutonB = fab();\nboutonA.addEventListener(\"clic\", () => { a = a + 1; });\nboutonA.addEventListener(\"clic\", () => { b = b + 1; });\nboutonA.cliquer();\nboutonB.cliquer();\nboutonB.cliquer();",
        solution: "let a = 0, b = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonA = fab(), boutonB = fab();\nboutonA.addEventListener(\"clic\", () => { a = a + 1; });\nboutonB.addEventListener(\"clic\", () => { b = b + 1; });\nboutonA.cliquer();\nboutonB.cliquer();\nboutonB.cliquer();",
        verifie: v => (v.a === 1 && v.b === 2) || "Le 2e écouteur doit être sur boutonB, sinon b ne bouge pas (a = 1, b = 2).",
        indice: "Branche le second écouteur sur boutonB, pas boutonA." },
      { type: 'ecrire', enonce: `Branche sur <code>boutonBas</code> un écouteur qui fait <code>y = y + 1</code> (attendu x = 1, y = 1).`,
        extract: ['x', 'y'],
        codeInitial: "let x = 0, y = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonDroite = fab(), boutonBas = fab();\nboutonDroite.addEventListener(\"clic\", () => { x = x + 1; });\n// branche un écouteur sur boutonBas ici\nboutonDroite.cliquer();\nboutonBas.cliquer();",
        solution: "let x = 0, y = 0;\nconst fab = () => ({ fns: [], addEventListener(t, fn) { this.fns.push(fn); }, cliquer() { this.fns.forEach(f => f()); } });\nconst boutonDroite = fab(), boutonBas = fab();\nboutonDroite.addEventListener(\"clic\", () => { x = x + 1; });\nboutonBas.addEventListener(\"clic\", () => { y = y + 1; });\nboutonDroite.cliquer();\nboutonBas.cliquer();",
        verifie: (v, code) => (v.x === 1 && v.y === 1 && /boutonBas\.addEventListener/.test(code)) || "Branche un écouteur sur boutonBas qui fait y + 1.",
        indice: "boutonBas.addEventListener(\"clic\", () => { y = y + 1; });" }
    ],
    codeInitial: "// Deux boutons, deux directions... mais un seul est branché !\n\nboutonDroite.addEventListener(\"clic\", droite);\n",
    indice: "Ajoute la deuxième ligne : boutonBas.addEventListener(\"clic\", bas);",
    solution: "boutonDroite.addEventListener(\"clic\", droite);\nboutonBas.addEventListener(\"clic\", bas);",
    requis: [
      { re: /boutonDroite\s*\.\s*addEventListener/, msg: "Branche un écouteur sur boutonDroite !" },
      { re: /boutonBas\s*\.\s*addEventListener/, msg: "Branche aussi un écouteur sur boutonBas !" }
    ],
    scenarios: [
      { label: "clics : droite, bas, droite", env: { clics: ["droite", "bas", "droite"] },
        etang: etang(4, 2, 0, 0, [[0, 0], [1, 0], [1, 1], [2, 1, 'mouche']]) },
      { label: "clics : bas, droite", env: { clics: ["bas", "droite"] },
        etang: etang(3, 2, 0, 0, [[0, 0], [0, 1], [1, 1, 'mouche']]) }
    ],
    api(sim){
      sim.boutons = { droite: cibleEvenements(), bas: cibleEvenements() };
      return {
        boutonDroite: sim.boutons.droite,
        boutonBas: sim.boutons.bas,
        droite: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
        bas: () => allerA(sim, sim.frog.x, sim.frog.y + 1)
      };
    },
    after(v, sim, env){
      try {
        for (const c of env.clics) sim.boutons[c]._declencher('clic');
      } catch (e){ return traduireErreur(e); }
    },
    check(sim, v, env){
      if (sim.mangees > 0) return true;
      return `Le canard est en (${sim.frog.x},${sim.frog.y}) : chaque clic doit le faire nager dans la direction de SON bouton !`;
    }
  },
  {
    titre: "Débrancher un écouteur",
    lecon: `📖 <code>removeEventListener(type, fonction)</code> <b>débranche</b> un écouteur :
      l'événement ne l'appellera plus. ⚠️ Il faut passer <b>exactement la même fonction</b>
      qu'au branchement — c'est pour ça qu'on lui donne un nom au lieu d'une fléchée anonyme !`,
    objectif: `Le public va cliquer <b>5 fois</b>… mais la miette 🍞 est sur la case 3, et après,
      ce sont les roseaux ! Exécute le code pour voir le problème, puis complète <code>surClic</code> :
      quand <code>position()</code> vaut 3, débranche l'écouteur pour que le canard s'arrête.`,
    decortiquer: [
      { titre: "Débrancher un écouteur", code:
`bouton.addEventListener("clic", surClic);
bouton.removeEventListener("clic", surClic);  // il faut LA MÊME fonction
// → on nomme la fonction (pas de fléchée anonyme, impossible à retrouver)` }
    ],
    exos: [
      { type: 'predire', enonce: `Pour débrancher un écouteur, on doit passer à <code>removeEventListener</code>… ?`,
        options: ["n'importe quelle fonction", "exactement la même fonction"], bonne: 1,
        explication: "removeEventListener ne retire que si on lui redonne LA MÊME fonction (même référence)." },
      { type: 'completer', enonce: `Complète pour débrancher après le 2e clic (n doit s'arrêter à 2).`,
        extract: ['n'],
        codeInitial: "let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  if (n === 2) bouton.___(\"clic\", surClic);\n}\nbouton.addEventListener(\"clic\", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();",
        solution: "let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  if (n === 2) bouton.removeEventListener(\"clic\", surClic);\n}\nbouton.addEventListener(\"clic\", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();",
        verifie: v => v.n === 2 || "Débranche avec removeEventListener quand n vaut 2.",
        indice: "bouton.removeEventListener(\"clic\", surClic);" },
      { type: 'bug', enonce: `Le joueur passe une <b>nouvelle</b> fléchée à removeEventListener : rien n'est débranché. Corrige.`,
        extract: ['n'],
        codeInitial: "let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  if (n === 2) bouton.removeEventListener(\"clic\", () => {});\n}\nbouton.addEventListener(\"clic\", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();",
        solution: "let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  if (n === 2) bouton.removeEventListener(\"clic\", surClic);\n}\nbouton.addEventListener(\"clic\", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();",
        verifie: (v, code) => (v.n === 2 && /removeEventListener\s*\(\s*["']clic["']\s*,\s*surClic\s*\)/.test(code)) || "Passe la MÊME fonction surClic, pas une nouvelle fléchée.",
        indice: "Redonne la fonction nommée : removeEventListener(\"clic\", surClic)." },
      { type: 'ecrire', enonce: `Complète <code>surClic</code> pour se débrancher quand <code>n</code> vaut <b>3</b> (5 clics, n doit s'arrêter à 3).`,
        extract: ['n'],
        codeInitial: "let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  // quand n vaut 3, débranche surClic\n}\nbouton.addEventListener(\"clic\", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();",
        solution: "let n = 0;\nconst bouton = { fns: [], addEventListener(t, fn) { this.fns.push(fn); }, removeEventListener(t, fn) { this.fns = this.fns.filter(f => f !== fn); }, cliquer() { this.fns.slice().forEach(f => f()); } };\nfunction surClic() {\n  n = n + 1;\n  if (n === 3) bouton.removeEventListener(\"clic\", surClic);\n}\nbouton.addEventListener(\"clic\", surClic);\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();\nbouton.cliquer();",
        verifie: (v, code) => (v.n === 3 && /removeEventListener/.test(code)) || "n doit s'arrêter à 3 grâce au débranchement.",
        indice: "if (n === 3) bouton.removeEventListener(\"clic\", surClic);" }
    ],
    codeInitial: "// 5 clics, mais l'étang s'arrête après la case 3 !\n// Complète surClic : à la case 3, débranche l'écouteur\n// avec bouton.removeEventListener(\"clic\", surClic);\n\nfunction surClic() {\n  nage();\n}\n\nbouton.addEventListener(\"clic\", surClic);\n",
    indice: "Dans surClic, après nage() : if (position() === 3) { bouton.removeEventListener(\"clic\", surClic); }",
    solution: "function surClic() {\n  nage();\n  if (position() === 3) {\n    bouton.removeEventListener(\"clic\", surClic);\n  }\n}\n\nbouton.addEventListener(\"clic\", surClic);",
    requis: [{ re: /function\s+surClic/, msg: "Garde la fonction nommée surClic — on ne peut débrancher qu'une fonction qui a un nom !" }],
    etang: etang(5, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0, 'mouche']]),
    api(sim){
      sim.bouton = cibleEvenements();
      return {
        bouton: sim.bouton,
        nage: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
        position: () => sim.frog.x
      };
    },
    after(v, sim){
      try {
        for (let i = 0; i < 5; i++) sim.bouton._declencher('clic');
      } catch (e){ return traduireErreur(e); }
    },
    check(sim){
      if (sim.frog.x === 3 && sim.mangees > 0) return true;
      return `Le canard est sur la case ${sim.frog.x} : il devait s'arrêter pile sur la miette de la case 3 !`;
    },
    bravo(){ return "🎉 Clics, touches, objet événement, removeEventListener : le canard réagit au quart de tour — exactement comme une vraie page web ! 🦆🖱️"; }
  }
  ]
},
{
  id: 8, piste: 'js', nom: "Avancé", emoji: "🚀",
  description: "classes, héritage, closures, promesses, async/await",
  mascotte: {
    emoji: '🐉', nom: "le dragon d'eau", verbe: 'fonce()', butin: '💎',
    pouvoir: "Le boss final ! Avec les classes, crée tes propres créatures ; avec les promesses et async/await, dompte ses attaques qui se chargent avec délai. Collecte les gemmes 💎 de l'étang !",
    bulleMiam: 'Une gemme ! 💎',
    msgHorsLimites: "😱 Le dragon a foncé hors de l'étang ! Vérifie tes valeurs.",
    msgChute: x => `🌊 Le dragon a plongé dans les abysses (case ${x}) ! Il ne peut émerger que sur les nénuphars géants.`
  },
  niveaux: [
  {
    titre: "Les classes",
    lecon: `📖 Une <b>classe</b> est un moule à objets :
      <code>class Animal { constructor(nom) { this.nom = nom; } }</code>
      <code>const a = new Animal("Léo");</code> fabrique un objet grâce au <b>constructeur</b>.
      Les méthodes s'écrivent directement dans la classe, sans le mot function.`,
    objectif: `Crée ta propre créature ! Complète la classe <code>Dragon</code> : ajoute la méthode <code>fonce(n)</code>
      qui ajoute n à <code>this.position</code>. Après <code>vague.fonce(4)</code>, direction la gemme 💎 de la case 4 !`,
    decortiquer: [
      { titre: "Un moule à objets", code:
`class Animal {
  constructor(nom) { this.nom = nom; }   // appelé par new
  crier() { return this.nom + " crie"; } // méthode (sans le mot function)
}
const a = new Animal("Léo");   // a.nom vaut "Léo"` }
    ],
    exos: [
      { type: 'predire', enonce: `On fabrique un objet à partir d'une classe avec le mot-clé… ?`,
        options: ["make", "new", "class"], bonne: 1,
        explication: "new Classe(...) appelle le constructeur et fabrique un nouvel objet." },
      { type: 'completer', enonce: `Complète le constructeur pour enregistrer le <code>nom</code>.`,
        extract: ['c'],
        codeInitial: "class Chat {\n  constructor(nom) {\n    this.___ = nom;\n  }\n}\nconst c = new Chat(\"Félix\");",
        solution: "class Chat {\n  constructor(nom) {\n    this.nom = nom;\n  }\n}\nconst c = new Chat(\"Félix\");",
        verifie: v => (v.c && v.c.nom === "Félix") || "Range le paramètre dans this.nom.",
        indice: "this.nom = nom;" },
      { type: 'bug', enonce: `Le joueur a oublié <code>new</code> : appeler la classe directement plante. Corrige.`,
        extract: ['c'],
        codeInitial: "class Chat {\n  constructor(nom) { this.nom = nom; }\n}\nconst c = Chat(\"Félix\");",
        solution: "class Chat {\n  constructor(nom) { this.nom = nom; }\n}\nconst c = new Chat(\"Félix\");",
        verifie: v => (v.c && v.c.nom === "Félix") || "Fabrique l'objet avec new Chat(...).",
        indice: "Ajoute new : const c = new Chat(\"Félix\");" },
      { type: 'ecrire', enonce: `Crée une classe <code>Point</code> dont le constructeur range <code>x</code> dans <code>this.x</code>, puis <code>const p = new Point(7)</code>.`,
        extract: ['p'],
        codeInitial: "// class Point { ... }\n// const p = new Point(7);\n",
        solution: "class Point {\n  constructor(x) { this.x = x; }\n}\nconst p = new Point(7);",
        verifie: (v, code) => (v.p && v.p.x === 7 && /class/.test(code) && /new/.test(code)) || "p.x doit valoir 7.",
        indice: "class Point { constructor(x) { this.x = x; } } puis const p = new Point(7);" }
    ],
    codeInitial: "// Ajoute la méthode fonce(n) : elle ajoute n à this.position.\n\nclass Dragon {\n  constructor(nom) {\n    this.nom = nom;\n    this.position = 0;\n  }\n}\n\nconst vague = new Dragon(\"Vague\");\nvague.fonce(4);\n",
    indice: "Dans la classe, après le constructeur :  fonce(n) { this.position = this.position + n; }",
    solution: "class Dragon {\n  constructor(nom) {\n    this.nom = nom;\n    this.position = 0;\n  }\n  fonce(n) {\n    this.position = this.position + n;\n  }\n}\n\nconst vague = new Dragon(\"Vague\");\nvague.fonce(4);",
    requis: [
      { re: /class\s+Dragon/, msg: "Garde la classe Dragon !" },
      { re: /new\s+Dragon/, msg: "Crée la créature avec new Dragon(...) !" }
    ],
    etang: etang(6, 1, 0, 0, [[0, 0], [4, 0, 'mouche']]),
    extract: ['vague'],
    after(v, sim){
      if (!v.vague || typeof v.vague !== 'object') return "vague doit être un objet créé avec new Dragon(...).";
      if (v.vague.position !== 4)
        return `Après fonce(4), la position de vague devrait être 4, mais elle vaut ${v.vague.position}.`;
      allerA(sim, v.vague.position, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "Le dragon n'a pas atteint la gemme de la case 4.";
    }
  },
  {
    titre: "L'héritage : extends",
    lecon: `📖 Une classe peut <b>hériter</b> d'une autre avec <code>extends</code> :
      <code>class Ninja extends Animal { ... }</code>
      La classe fille récupère tout (constructeur, méthodes) et peut
      <b>redéfinir</b> une méthode pour changer son comportement.`,
    objectif: `Crée la classe <code>DragonCeleste</code> qui hérite de <code>Dragon</code>,
      et redéfinis <code>fonce(n)</code> pour avancer de <b>n * 2</b>. Avec <code>eclair.fonce(3)</code>, hop, la gemme de la case 6 !`,
    decortiquer: [
      { titre: "Hériter et redéfinir", code:
`class Animal { son() { return "..."; } }
class Chien extends Animal {   // hérite de Animal
  son() { return "Wouf"; }     // redéfinit la méthode
}
new Chien().son()   // "Wouf"` }
    ],
    exos: [
      { type: 'predire', enonce: `Pour faire hériter une classe d'une autre, on utilise… ?`,
        options: ["inherits", "extends", "super"], bonne: 1,
        explication: "class Fille extends Mere { } fait hériter Fille de tout ce que possède Mere." },
      { type: 'completer', enonce: `Complète le mot-clé pour hériter de <code>Animal</code>.`,
        extract: ['mot'],
        codeInitial: "class Animal {\n  parler() { return \"...\"; }\n}\nclass Chien ___ Animal {\n  parler() { return \"Wouf\"; }\n}\nlet mot = new Chien().parler();",
        solution: "class Animal {\n  parler() { return \"...\"; }\n}\nclass Chien extends Animal {\n  parler() { return \"Wouf\"; }\n}\nlet mot = new Chien().parler();",
        verifie: (v, code) => (v.mot === "Wouf" && /extends/.test(code)) || "Fais hériter avec extends.",
        indice: "class Chien extends Animal { ... }" },
      { type: 'bug', enonce: `La sous-classe n'hérite pas : la méthode <code>salut</code> est introuvable. Corrige.`,
        extract: ['r'],
        codeInitial: "class Base {\n  salut() { return \"hey\"; }\n}\nclass Sous {\n}\nlet r = new Sous().salut();",
        solution: "class Base {\n  salut() { return \"hey\"; }\n}\nclass Sous extends Base {\n}\nlet r = new Sous().salut();",
        verifie: v => v.r === "hey" || "Sans extends, Sous n'a pas la méthode salut de Base.",
        indice: "class Sous extends Base { }" },
      { type: 'ecrire', enonce: `Crée <code>Amelioree</code> qui hérite de <code>Base</code> et redéfinit <code>valeur()</code> pour renvoyer <b>10</b>.`,
        extract: ['n'],
        codeInitial: "class Base {\n  valeur() { return 5; }\n}\n// class Amelioree extends Base { valeur() ... }\nlet n = new Amelioree().valeur();",
        solution: "class Base {\n  valeur() { return 5; }\n}\nclass Amelioree extends Base {\n  valeur() { return 10; }\n}\nlet n = new Amelioree().valeur();",
        verifie: (v, code) => (v.n === 10 && /extends/.test(code)) || "Amelioree doit hériter de Base et renvoyer 10.",
        indice: "class Amelioree extends Base { valeur() { return 10; } }" }
    ],
    codeInitial: "class Dragon {\n  constructor(nom) {\n    this.nom = nom;\n    this.position = 0;\n  }\n  fonce(n) {\n    this.position = this.position + n;\n  }\n}\n\n// Crée ici DragonCeleste : il hérite de Dragon\n// et sa méthode fonce(n) avance de n * 2.\n\nconst eclair = new DragonCeleste(\"Eclair\");\neclair.fonce(3);\n",
    indice: "class DragonCeleste extends Dragon { fonce(n) { this.position = this.position + n * 2; } }",
    solution: "class Dragon {\n  constructor(nom) {\n    this.nom = nom;\n    this.position = 0;\n  }\n  fonce(n) {\n    this.position = this.position + n;\n  }\n}\n\nclass DragonCeleste extends Dragon {\n  fonce(n) {\n    this.position = this.position + n * 2;\n  }\n}\n\nconst eclair = new DragonCeleste(\"Eclair\");\neclair.fonce(3);",
    requis: [{ re: /extends\s+Dragon/, msg: "Fais hériter ta classe : class DragonCeleste extends Dragon { ... }" }],
    etang: etang(8, 1, 0, 0, [[0, 0], [6, 0, 'mouche']]),
    extract: ['eclair'],
    after(v, sim){
      if (!v.eclair || typeof v.eclair !== 'object') return "eclair doit être un objet créé avec new DragonCeleste(...).";
      if (v.eclair.nom !== "Eclair") return "Le constructeur hérité doit toujours enregistrer le nom !";
      if (v.eclair.position !== 6)
        return `Après fonce(3), la position d'eclair devrait être 6 (3 * 2), mais elle vaut ${v.eclair.position}.`;
      allerA(sim, v.eclair.position, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "Le dragon céleste n'a pas atteint la gemme de la case 6.";
    }
  },
  {
    titre: "Les closures",
    lecon: `📖 Une fonction peut en <b>renvoyer une autre</b> — et la fonction renvoyée
      <b>se souvient</b> des variables qui l'entouraient : c'est une <b>closure</b>.
      <code>function creerAjout(n) { return function(x) { return x + n; }; }</code>
      <code>const ajoute5 = creerAjout(5);</code> → <code>ajoute5(2)</code> vaut 7 : le <code>n</code> est mémorisé !`,
    objectif: `Complète <code>creerSort(puissance)</code> : il doit <b>renvoyer une fonction</b>
      qui, une fois appelée, fait <code>fonce(puissance)</code>. Deux sorts de puissances 2 et 3
      mèneront le dragon à la gemme 💎 de la case 5.`,
    decortiquer: [
      { titre: "Une fonction qui se souvient", code:
`function creerAjout(n) {
  return function(x) { return x + n; };  // se souvient de n
}
const ajoute5 = creerAjout(5);
ajoute5(2)   // 7  (le n = 5 est mémorisé)` }
    ],
    exos: [
      { type: 'predire', enonce: `Avec <code>creerAjout(n) { return x => x + n; }</code>, que vaut <code>creerAjout(5)(2)</code> ?`,
        options: ["2", "5", "7"], bonne: 2,
        explication: "creerAjout(5) renvoie une fonction qui se souvient de n = 5 ; appelée avec 2, elle rend 7." },
      { type: 'completer', enonce: `Complète l'opérateur de la fonction renvoyée (triple(4) doit valoir 12).`,
        extract: ['r'],
        codeInitial: "function multiplieur(facteur) {\n  return function(x) { return x ___ facteur; };\n}\nconst triple = multiplieur(3);\nlet r = triple(4);",
        solution: "function multiplieur(facteur) {\n  return function(x) { return x * facteur; };\n}\nconst triple = multiplieur(3);\nlet r = triple(4);",
        verifie: v => v.r === 12 || "La fonction renvoyée multiplie x par facteur : x * facteur.",
        indice: "Multiplie : return x * facteur;" },
      { type: 'bug', enonce: `<code>creerAjout</code> renvoie un nombre au lieu d'une fonction : impossible de l'appeler. Corrige.`,
        extract: ['r'],
        codeInitial: "function creerAjout(n) {\n  return n;\n}\nconst ajoute5 = creerAjout(5);\nlet r = ajoute5(2);",
        solution: "function creerAjout(n) {\n  return function(x) { return x + n; };\n}\nconst ajoute5 = creerAjout(5);\nlet r = ajoute5(2);",
        verifie: v => v.r === 7 || "creerAjout doit RENVOYER une fonction, pas n directement.",
        indice: "return function(x) { return x + n; };" },
      { type: 'ecrire', enonce: `Écris <code>creerSalut(prefixe)</code> qui renvoie une fonction : <code>creerSalut("Salut ")("Zoe")</code> vaut <b>"Salut Zoe"</b>.`,
        extract: ['m'],
        codeInitial: "// function creerSalut(prefixe) { return ... }\nconst bonjour = creerSalut(\"Salut \");\nlet m = bonjour(\"Zoe\");",
        solution: "function creerSalut(prefixe) {\n  return function(nom) { return prefixe + nom; };\n}\nconst bonjour = creerSalut(\"Salut \");\nlet m = bonjour(\"Zoe\");",
        verifie: (v, code) => (v.m === "Salut Zoe" && /return/.test(code)) || "La fonction renvoyée doit combiner prefixe + nom.",
        indice: "return function(nom) { return prefixe + nom; };" }
    ],
    codeInitial: "// creerSort(n) doit RENVOYER une fonction qui se souvient de n.\n// Une fois appelée, cette fonction avance le dragon de n cases.\n\nfunction creerSort(puissance) {\n  // renvoie ici une fonction qui appelle fonce avec puissance\n}\n\nconst eclair = creerSort(2);\nconst vague = creerSort(3);\neclair();\nvague();\n",
    indice: "Dans creerSort : return function() { fonce(puissance); };  — la fonction renvoyée se souvient de puissance.",
    solution: "function creerSort(puissance) {\n  return function() {\n    fonce(puissance);\n  };\n}\n\nconst eclair = creerSort(2);\nconst vague = creerSort(3);\neclair();\nvague();",
    requis: [
      { re: /return\s+function/, msg: "creerSort doit RENVOYER une fonction : return function() { ... }" },
      { re: /fonce\s*\(/, msg: "La fonction renvoyée doit appeler fonce(puissance) !" }
    ],
    etang: etang(7, 1, 0, 0, [[0, 0], [2, 0], [5, 0, 'mouche']]),
    api(sim){
      return { fonce: n => allerA(sim, sim.frog.x + n, 0) };
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return `Le dragon est sur la case ${sim.frog.x}, mais la gemme est sur la case 5. Chaque sort doit se souvenir de sa puissance !`;
    }
  },
  {
    titre: "Les promesses",
    lecon: `📖 Certaines valeurs n'arrivent <b>pas tout de suite</b> : c'est une <b>promesse</b> (Promise).
      Impossible de l'utiliser comme un nombre ! On branche la suite avec <code>.then</code> :
      <code>promesse.then(valeur =&gt; { ... });</code>
      — « QUAND la valeur arrivera, fais ceci avec elle ».`,
    objectif: `Le souffle du dragon met du temps à se charger : <code>chargerSouffle()</code> renvoie
      une <b>promesse</b> de puissance, pas un nombre ! Branche <code>.then</code> sur la promesse,
      et appelle <code>fonceA(...)</code> avec la puissance une fois qu'elle est arrivée.`,
    decortiquer: [
      { titre: "Une valeur qui arrive plus tard", code:
`promesse.then(valeur => {
  // s'exécute QUAND la valeur arrive
});
// une promesse n'est pas un nombre : impossible de l'utiliser directement` }
    ],
    exos: [
      { type: 'predire', enonce: `Une promesse donne sa valeur… ?`,
        options: ["tout de suite, comme un nombre", "plus tard (dans un .then ou avec await)"], bonne: 1,
        explication: "La valeur n'est pas encore là : on la récupère dans un .then, ou plus tard avec await." },
      { type: 'predire', enonce: `<code>.then(v => { ... })</code> sert à… ?`,
        options: ["exécuter du code quand la valeur arrive", "annuler la promesse"], bonne: 0,
        explication: ".then branche la suite : « quand la valeur sera prête, fais ceci avec elle »." },
      { type: 'completer', enonce: `Complète la méthode pour récupérer la valeur de la promesse (r doit valoir 5).`,
        extract: ['r'],
        codeInitial: "let r = 0;\nawait Promise.resolve(5).___(v => { r = v; });",
        solution: "let r = 0;\nawait Promise.resolve(5).then(v => { r = v; });",
        verifie: (v, code) => (v.r === 5 && /\.then/.test(code)) || "Récupère la valeur avec .then.",
        indice: "Promise.resolve(5).then(v => { r = v; })." },
      { type: 'bug', enonce: `Sans <code>await</code>, l'extraction a lieu <b>avant</b> l'arrivée de la valeur : r reste 0. Corrige.`,
        extract: ['r'],
        codeInitial: "let r = 0;\nPromise.resolve(9).then(v => { r = v; });",
        solution: "let r = 0;\nawait Promise.resolve(9).then(v => { r = v; });",
        verifie: (v, code) => (v.r === 9 && /await/.test(code)) || "Le .then s'exécute trop tard : attends-le avec await.",
        indice: "Ajoute await devant : await Promise.resolve(9).then(...)." }
    ],
    codeInitial: "// chargerSouffle() renvoie une PROMESSE : la puissance arrive plus tard !\n// fonceA(n) fait foncer le dragon sur la case n.\n\nconst puissance = chargerSouffle();\nfonceA(puissance);\n",
    indice: "chargerSouffle().then(puissance => { fonceA(puissance); });  — le code du then s'exécute quand la valeur arrive.",
    solution: "chargerSouffle().then(puissance => {\n  fonceA(puissance);\n});",
    requis: [{ re: /\.then\s*\(/, msg: "Branche la suite avec .then(...) sur la promesse !" }],
    scenarios: [
      { label: "le souffle se charge à la puissance 5", env: { puissance: 5 },
        etang: etang(7, 1, 0, 0, [[0, 0], [5, 0, 'mouche']]) },
      { label: "le souffle se charge à la puissance 3", env: { puissance: 3 },
        etang: etang(5, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) }
    ],
    api(sim, env){
      return {
        chargerSouffle: () => Promise.resolve(env.puissance),
        fonceA: n => allerA(sim, n, 0)
      };
    },
    check(sim, v, env){
      if (sim.mangees > 0) return true;
      return `Le dragon est sur la case ${sim.frog.x}, mais la gemme est sur la case ${env.puissance}. La puissance n'existe que dans le .then !`;
    }
  },
  {
    titre: "async / await",
    lecon: `📖 <code>await</code> met le code <b>en pause</b> jusqu'à ce que la promesse soit tenue,
      puis donne directement la valeur :
      <code>const valeur = await promesse;</code>
      Plus simple à lire que .then ! (Ici tu peux utiliser await directement ;
      dans un vrai programme, on l'écrit dans une fonction <code>async</code>.)`,
    objectif: `Le dragon charge <b>deux attaques</b> : <code>chargerAttaque(1)</code> puis
      <code>chargerAttaque(2)</code> renvoient chacune une <b>promesse</b> de puissance.
      Attends chaque promesse avec <code>await</code>, puis <code>fonceA(...)</code> sur la somme des deux puissances !`,
    decortiquer: [
      { titre: "Attendre proprement avec await", code:
`const valeur = await promesse;  // met le code en pause jusqu'à la valeur
// plus lisible que .then
// (dans un vrai programme, await vit dans une fonction async)` }
    ],
    exos: [
      { type: 'predire', enonce: `Le mot-clé <code>await</code> sert à… ?`,
        options: ["accélérer le code", "attendre qu'une promesse soit tenue"], bonne: 1,
        explication: "await suspend le code jusqu'à ce que la promesse livre sa valeur, puis la renvoie." },
      { type: 'completer', enonce: `Complète pour <b>attendre</b> la promesse (a doit valoir 5).`,
        extract: ['a'],
        codeInitial: "let a = ___ Promise.resolve(5);",
        solution: "let a = await Promise.resolve(5);",
        verifie: (v, code) => (v.a === 5 && /await/.test(code)) || "Attends la valeur avec await.",
        indice: "let a = await Promise.resolve(5);" },
      { type: 'bug', enonce: `Sans <code>await</code>, <code>a</code> est une promesse, pas un nombre : l'addition dérape. Corrige.`,
        extract: ['b'],
        codeInitial: "let a = Promise.resolve(6);\nlet b = a + 1;",
        solution: "let a = await Promise.resolve(6);\nlet b = a + 1;",
        verifie: (v, code) => (v.b === 7 && /await/.test(code)) || "a est une promesse : attends-la avec await avant d'additionner.",
        indice: "let a = await Promise.resolve(6);" },
      { type: 'ecrire', enonce: `Attends <code>p1</code> et <code>p2</code> avec <code>await</code>, puis mets leur <b>somme</b> dans <code>total</code> (→ 5).`,
        extract: ['total'],
        codeInitial: "const p1 = Promise.resolve(2);\nconst p2 = Promise.resolve(3);\nlet total = 0;\n// attends p1 et p2, puis total = somme\n",
        solution: "const p1 = Promise.resolve(2);\nconst p2 = Promise.resolve(3);\nlet a = await p1;\nlet b = await p2;\nlet total = a + b;",
        verifie: (v, code) => (v.total === 5 && /await/.test(code)) || "Attends les deux promesses, puis additionne.",
        indice: "let a = await p1; let b = await p2; let total = a + b;" }
    ],
    codeInitial: "// chargerAttaque(n) renvoie une PROMESSE de puissance.\n// Sans await, a et b ne sont pas des nombres !\n\nconst a = chargerAttaque(1);\nconst b = chargerAttaque(2);\nfonceA(a + b);\n",
    indice: "const a = await chargerAttaque(1);  — await met le code en pause jusqu'à l'arrivée de la valeur. Pareil pour b.",
    solution: "const a = await chargerAttaque(1);\nconst b = await chargerAttaque(2);\nfonceA(a + b);",
    requis: [{ re: /\bawait\b/, msg: "Attends les promesses avec le mot-clé await !" }],
    scenarios: [
      { label: "les attaques se chargent à pleine puissance", env: { facteur: 2 },
        etang: etang(8, 1, 0, 0, [[0, 0], [6, 0, 'mouche']]) },
      { label: "les attaques se chargent à moitié", env: { facteur: 1 },
        etang: etang(5, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) }
    ],
    api(sim, env){
      return {
        chargerAttaque: n => Promise.resolve(n * env.facteur),
        fonceA: n => allerA(sim, n, 0)
      };
    },
    check(sim, v, env){
      if (sim.mangees > 0) return true;
      return `Le dragon est sur la case ${sim.frog.x}, mais la gemme est sur la case ${3 * env.facteur}. As-tu bien attendu les DEUX promesses avec await ?`;
    }
  },
  {
    titre: "Promise.all : le sort final",
    lecon: `📖 Pour attendre <b>plusieurs promesses à la fois</b> :
      <code>const [a, b] = await Promise.all([p1, p2]);</code>
      Promise.all lance tout en parallèle et renvoie le <b>tableau des résultats</b>,
      dans le même ordre. Destructuring + await + tableaux : le grand final !`,
    objectif: `Le sort final combine l'eau 💧 et la foudre ⚡ : <code>sortEau()</code> et <code>sortFoudre()</code>
      renvoient chacun une promesse de puissance. Attends les deux avec <code>Promise.all</code>,
      puis <code>fonceA(...)</code> sur la somme des deux puissances — la dernière gemme t'attend !`,
    decortiquer: [
      { titre: "Attendre plusieurs promesses à la fois", code:
`const [a, b] = await Promise.all([p1, p2]);  // les deux en parallèle
// renvoie le tableau des résultats, dans le même ordre` }
    ],
    exos: [
      { type: 'predire', enonce: `<code>await Promise.all([p1, p2])</code> renvoie… ?`,
        options: ["la 1re promesse", "un tableau des deux résultats", "rien"], bonne: 1,
        explication: "Promise.all attend tout et renvoie le tableau des résultats, dans l'ordre des promesses." },
      { type: 'completer', enonce: `Complète pour attendre les deux promesses ensemble (total doit valoir 5).`,
        extract: ['total'],
        codeInitial: "const p1 = Promise.resolve(2);\nconst p2 = Promise.resolve(3);\nconst [a, b] = await Promise.___([p1, p2]);\nlet total = a + b;",
        solution: "const p1 = Promise.resolve(2);\nconst p2 = Promise.resolve(3);\nconst [a, b] = await Promise.all([p1, p2]);\nlet total = a + b;",
        verifie: (v, code) => (v.total === 5 && /Promise\.all/.test(code)) || "Attends les deux avec Promise.all([...]).",
        indice: "await Promise.all([p1, p2]);" },
      { type: 'bug', enonce: `Le joueur a oublié les crochets du tableau : Promise.all veut une <b>liste</b>. Corrige.`,
        extract: ['total'],
        codeInitial: "const p1 = Promise.resolve(4);\nconst p2 = Promise.resolve(1);\nconst [a, b] = await Promise.all(p1, p2);\nlet total = a + b;",
        solution: "const p1 = Promise.resolve(4);\nconst p2 = Promise.resolve(1);\nconst [a, b] = await Promise.all([p1, p2]);\nlet total = a + b;",
        verifie: (v, code) => (v.total === 5 && /Promise\.all\s*\(\s*\[/.test(code)) || "Passe un tableau : Promise.all([p1, p2]).",
        indice: "Entoure les promesses de crochets : Promise.all([p1, p2])." },
      { type: 'ecrire', enonce: `Avec <code>Promise.all</code>, additionne <code>pA</code> et <code>pB</code> dans <code>total</code> (→ 8).`,
        extract: ['total'],
        codeInitial: "const pA = Promise.resolve(6);\nconst pB = Promise.resolve(2);\nlet total = 0;\n// total = somme via Promise.all\n",
        solution: "const pA = Promise.resolve(6);\nconst pB = Promise.resolve(2);\nconst [a, b] = await Promise.all([pA, pB]);\nlet total = a + b;",
        verifie: (v, code) => (v.total === 8 && /Promise\.all/.test(code)) || "6 + 2 = 8, via Promise.all([pA, pB]).",
        indice: "const [a, b] = await Promise.all([pA, pB]); let total = a + b;" }
    ],
    codeInitial: "// Les deux sorts doivent se charger EN MÊME TEMPS.\n// Attends-les avec Promise.all, puis additionne les puissances.\n\nconst eau = sortEau();\nconst foudre = sortFoudre();\nfonceA(eau + foudre);\n",
    indice: "const [eau, foudre] = await Promise.all([sortEau(), sortFoudre()]);  puis fonceA(eau + foudre);",
    solution: "const [eau, foudre] = await Promise.all([sortEau(), sortFoudre()]);\nfonceA(eau + foudre);",
    requis: [{ re: /Promise\s*\.\s*all/, msg: "Attends les deux sorts ensemble avec Promise.all([...]) !" }],
    scenarios: [
      { label: "sort d'eau 2, sort de foudre 3", env: { eau: 2, foudre: 3 },
        etang: etang(7, 1, 0, 0, [[0, 0], [5, 0, 'mouche']]) },
      { label: "sort d'eau 4, sort de foudre 2", env: { eau: 4, foudre: 2 },
        etang: etang(8, 1, 0, 0, [[0, 0], [6, 0, 'mouche']]) }
    ],
    api(sim, env){
      return {
        sortEau: () => Promise.resolve(env.eau),
        sortFoudre: () => Promise.resolve(env.foudre),
        fonceA: n => allerA(sim, n, 0)
      };
    },
    check(sim, v, env){
      if (sim.mangees > 0) return true;
      return `Le dragon est sur la case ${sim.frog.x}, mais la gemme est sur la case ${env.eau + env.foudre}.`;
    },
    bravo(){ return "🏆 <b>Piste JavaScript terminée !</b> Classes, héritage, promesses, async/await : le dragon d'eau s'incline devant toi. Passe à la piste <b>Algo</b> pour devenir un maître complet ! 🐉💎"; }
  }
  ]
},

// ================================================================
// PISTE ALGORITHMIQUE
// ================================================================
{
  id: 9, piste: 'algo', nom: "Pas à pas", emoji: "👣",
  description: "instructions, ordre, trace, échange",
  mascotte: grenouille("Un algorithme, c'est une recette : des instructions précises, dans le bon ordre. La grenouille exécute exactement ce que tu écris — ni plus, ni moins !"),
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
      { titre: "Des instructions, dans l'ordre", code:
`let pas = 0;
pas = pas + 1;   // 1
pas = pas + 1;   // 2
pas = pas + 1;   // 3
// l'ordinateur exécute EXACTEMENT ce qui est écrit` }
    ],
    exos: [
      { type: 'predire', enonce: `Un algorithme exécute ses instructions… ?`,
        options: ["dans le désordre", "de haut en bas, dans l'ordre"], bonne: 1,
        explication: "L'ordinateur suit les instructions une par une, de haut en bas, exactement comme écrites." },
      { type: 'completer', enonce: `Complète l'instruction manquante pour que <code>pas</code> vaille <b>3</b>.`,
        extract: ['pas'],
        codeInitial: "let pas = 0;\npas = pas + 1;\n___;\npas = pas + 1;",
        solution: "let pas = 0;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;",
        verifie: v => v.pas === 3 || "Il faut trois fois pas = pas + 1 pour atteindre 3.",
        indice: "L'instruction manquante est pas = pas + 1;" },
      { type: 'bug', enonce: `Il y a <b>une instruction de trop</b> : pas atteint 4 au lieu de 3. Corrige.`,
        extract: ['pas'],
        codeInitial: "let pas = 0;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;",
        solution: "let pas = 0;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;",
        verifie: v => v.pas === 3 || "Enlève une instruction : pas doit valoir 3, pas 4.",
        indice: "Supprime une ligne pas = pas + 1;" },
      { type: 'ecrire', enonce: `Écris juste ce qu'il faut pour que <code>pas</code> vaille <b>4</b> (pars de 0, +1 par instruction).`,
        extract: ['pas'],
        codeInitial: "let pas = 0;\n// ajoute des instructions jusqu'à 4\n",
        solution: "let pas = 0;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;\npas = pas + 1;",
        verifie: v => v.pas === 4 || "Il faut exactement quatre instructions pour atteindre 4.",
        indice: "Répète pas = pas + 1; quatre fois." }
    ],
    codeInitial: "// Chaque saute() avance d'UNE case.\n// La mouche est sur la case 3...\n\nsaute();\n",
    indice: "Il faut exactement 3 instructions saute(); l'une sous l'autre, pour passer de la case 0 à la case 3.",
    solution: "saute();\nsaute();\nsaute();",
    etang: etang(5, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0, 'mouche']]),
    api(sim){
      return { saute: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
    },
    check(sim){
      if (sim.frog.x === 3 && sim.mangees > 0) return true;
      if (sim.frog.x < 3) return `La grenouille s'est arrêtée sur la case ${sim.frog.x} : il manque des instructions !`;
      return "Trop de sauts ! La grenouille a dépassé la mouche.";
    }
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
      { titre: "L'ordre change le résultat", code:
`let x = 2;
x = x * 3;   // 6
x = x + 1;   // 7
// dans l'AUTRE ordre (+1 puis *3), on obtiendrait 9 !` }
    ],
    exos: [
      { type: 'predire', enonce: `Avec <code>let x = 2; x = x * 3; x = x + 1;</code>, que vaut <code>x</code> ?`,
        options: ["7", "9", "6"], bonne: 0,
        explication: "2 × 3 = 6, puis 6 + 1 = 7." },
      { type: 'predire', enonce: `Et avec <code>let x = 2; x = x + 1; x = x * 3;</code> ?`,
        options: ["7", "9", "6"], bonne: 1,
        explication: "2 + 1 = 3, puis 3 × 3 = 9 : l'ordre inversé donne un autre résultat !" },
      { type: 'bug', enonce: `Le joueur voulait <b>doubler puis ajouter 3</b> (résultat 13), mais l'ordre est inversé. Corrige.`,
        extract: ['x'],
        codeInitial: "let x = 5;\nx = x + 3;\nx = x * 2;",
        solution: "let x = 5;\nx = x * 2;\nx = x + 3;",
        verifie: v => v.x === 13 || "Double d'abord (5 × 2 = 10), puis ajoute 3 → 13.",
        indice: "Mets x = x * 2; avant x = x + 3;" },
      { type: 'ecrire', enonce: `Pars de <code>x = 4</code> : écris deux instructions pour obtenir <b>10</b> (d'abord ×2, puis +2).`,
        extract: ['x'],
        codeInitial: "let x = 4;\n// double x, puis ajoute 2\n",
        solution: "let x = 4;\nx = x * 2;\nx = x + 2;",
        verifie: v => v.x === 10 || "4 × 2 = 8, puis 8 + 2 = 10.",
        indice: "x = x * 2; puis x = x + 2;" }
    ],
    codeInitial: "// Ces instructions sont dans le MAUVAIS ordre : plouf garanti !\n\nbas();\ndroite();\ndroite();\n",
    indice: "Descendre en premier mène dans l'eau : il faut droite(); droite(); puis bas(); en dernier.",
    solution: "droite();\ndroite();\nbas();",
    etang: etang(3, 2, 0, 0, [[0, 0], [1, 0], [2, 0], [2, 1, 'mouche']]),
    api(sim){
      return {
        droite: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
        bas: () => allerA(sim, sim.frog.x, sim.frog.y + 1)
      };
    },
    check(sim){
      if (sim.frog.x === 2 && sim.frog.y === 1 && sim.mangees > 0) return true;
      return "La grenouille n'est pas arrivée en (2,1). Vérifie l'ordre de tes instructions !";
    }
  },
  {
    titre: "Suivre un programme à la trace",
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
      { titre: "Suivre les variables à la trace", code:
`let a = 1;      // a vaut 1
a = a + 2;      // a vaut 3
let b = a * 2;  // b vaut 6
a = b - 1;      // a vaut 5` }
    ],
    exos: [
      { type: 'predire', enonce: `Après <code>let a = 2; a = a + 3;</code>, que vaut <code>a</code> ?`,
        options: ["2", "5", "3"], bonne: 1,
        explication: "a part de 2, puis a = a + 3 le fait passer à 5." },
      { type: 'predire', enonce: `Trace : <code>let a = 4; a = a * 2; a = a - 3;</code> → <code>a</code> vaut… ?`,
        options: ["5", "8", "11"], bonne: 0,
        explication: "4 × 2 = 8, puis 8 − 3 = 5." },
      { type: 'completer', enonce: `Complète avec la <b>valeur finale de a</b> tracée ci-dessous.`,
        extract: ['position'],
        codeInitial: "let a = 10;\na = a - 4;\na = a / 2;\nlet position = ___;",
        solution: "let a = 10;\na = a - 4;\na = a / 2;\nlet position = 3;",
        verifie: v => v.position === 3 || "10 − 4 = 6, puis 6 / 2 = 3.",
        indice: "a passe à 6 (10 − 4), puis à 3 (6 / 2)." },
      { type: 'ecrire', enonce: `Trace ce programme et mets la valeur finale de <code>a</code> dans <code>r</code> : <code>a = 3; a = a + a; a = a - 1;</code>.`,
        extract: ['r'],
        codeInitial: "// valeur finale de : a = 3; a = a + a; a = a - 1;\n// let r = ...\n",
        solution: "let r = 5;",
        verifie: v => v.r === 5 || "a = 3, puis 6 (3 + 3), puis 5 (6 − 1).",
        indice: "3, puis 6, puis 5 : let r = 5;" }
    ],
    codeInitial: "// Trace le programme de l'objectif ligne par ligne,\n// puis écris la valeur finale de a.\n\nlet position = 0;\n",
    indice: "a vaut 1, puis 3 (1+2). b vaut 6 (3*2). Enfin a devient b - 1…",
    solution: "let position = 5;",
    etang: etang(7, 1, 0, 0, [[0, 0], [5, 0, 'mouche']]),
    extract: ['position'],
    after(v, sim){
      if (typeof v.position !== 'number') return "position doit contenir un nombre : la valeur finale de a.";
      allerA(sim, v.position, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return `La grenouille est sur la case ${sim.frog.x}… Refais la trace : a = 1, puis a = 3, puis b = 6, puis a = ?`;
    }
  },
  {
    titre: "Échanger deux variables",
    lecon: `📖 Grand classique de l'algorithmique : <b>échanger</b> le contenu de deux variables.
      ⚠️ <code>a = b; b = a;</code> ne marche PAS : la valeur de a est écrasée avant d'être sauvée !
      La bonne méthode utilise une <b>troisième variable</b> :
      <code>let temp = a; a = b; b = temp;</code>`,
    objectif: `Les variables <code>a</code> et <code>b</code> contiennent deux cases.
      Échange leurs valeurs avec une variable temporaire — la grenouille sautera ensuite sur la <b>nouvelle</b> valeur de <code>a</code>.`,
    decortiquer: [
      { titre: "Échanger avec une variable temporaire", code:
`let a = 1, b = 2;
let temp = a;   // sauve a (1)
a = b;          // a vaut 2
b = temp;       // b vaut 1  → échangés !` }
    ],
    exos: [
      { type: 'predire', enonce: `Pour échanger, <code>a = b; b = a;</code>… ?`,
        options: ["marche parfaitement", "écrase la valeur de a"], bonne: 1,
        explication: "Dès a = b, l'ancienne valeur de a est perdue : b = a ne récupère alors que la valeur de b." },
      { type: 'completer', enonce: `Complète pour terminer l'échange (a doit valoir 9, b doit valoir 5).`,
        extract: ['a', 'b'],
        codeInitial: "let a = 5, b = 9;\nlet temp = a;\na = b;\nb = ___;",
        solution: "let a = 5, b = 9;\nlet temp = a;\na = b;\nb = temp;",
        verifie: v => (v.a === 9 && v.b === 5) || "b doit récupérer l'ancienne valeur de a, sauvée dans temp.",
        indice: "b = temp;" },
      { type: 'bug', enonce: `Cet échange sans variable temporaire perd une valeur. Corrige-le.`,
        extract: ['a', 'b'],
        codeInitial: "let a = 3, b = 7;\na = b;\nb = a;",
        solution: "let a = 3, b = 7;\nlet temp = a;\na = b;\nb = temp;",
        verifie: v => (v.a === 7 && v.b === 3) || "Sauve d'abord a dans temp, sinon les deux finissent à 7.",
        indice: "let temp = a; a = b; b = temp;" },
      { type: 'ecrire', enonce: `Échange <code>a</code> et <code>b</code> (attendu : a = 8, b = 2) avec une variable temporaire.`,
        extract: ['a', 'b'],
        codeInitial: "let a = 2, b = 8;\n// échange a et b avec une variable temporaire\n",
        solution: "let a = 2, b = 8;\nlet temp = a;\na = b;\nb = temp;",
        verifie: v => (v.a === 8 && v.b === 2) || "Après l'échange, a = 8 et b = 2.",
        indice: "let temp = a; a = b; b = temp;" }
    ],
    codeInitial: "// ⚠️ Cet échange est FAUX : la valeur de a est perdue !\n// Corrige-le avec une variable temporaire.\n\na = b;\nb = a;\n",
    indice: "let temp = a;  sauve la valeur de a. Ensuite a = b; puis b = temp;",
    solution: "let temp = a;\na = b;\nb = temp;",
    requis: [{ re: /(let|const)\s+\w+\s*=\s*a\s*;/, msg: "Commence par sauver a dans une variable temporaire : let temp = a;" }],
    scenarios: [
      { label: "a vaut 2 et b vaut 5", env: { a: 2, b: 5 },
        etang: etang(7, 1, 0, 0, [[0, 0], [5, 0, 'mouche']]) },
      { label: "a vaut 6 et b vaut 1", env: { a: 6, b: 1 },
        etang: etang(8, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) }
    ],
    extract: ['a', 'b'],
    after(v, sim, env){
      if (v.a !== env.b || v.b !== env.a)
        return `Après l'échange, a devrait valoir ${env.b} et b devrait valoir ${env.a} — mais a vaut ${v.a} et b vaut ${v.b}. Une valeur a été écrasée !`;
      allerA(sim, v.a, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "L'échange n'a pas mené la grenouille à la mouche.";
    },
    bravo(){ return "🎉 Instructions, ordre, trace, échange : tu penses désormais comme un algorithme ! 👣🐸"; }
  }
  ]
},
{
  id: 10, piste: 'algo', nom: "Les accumulateurs", emoji: "➕",
  description: "compteurs, sommes, moyenne, maximum",
  mascotte: grenouille("Compter, additionner, trouver le plus grand… La grenouille accumule les résultats case après case dans une variable-tirelire."),
  niveaux: [
  {
    titre: "Le compteur",
    lecon: `📖 Pour <b>compter</b>, on utilise un <b>accumulateur</b> : une variable qui démarre à 0
      et qu'on augmente à chaque fois qu'on rencontre ce qu'on cherche :
      <code>let compteur = 0;</code> … puis dans une boucle :
      <code>if (condition) { compteur = compteur + 1; }</code>`,
    objectif: `Le tableau <code>cases</code> décrit l'étang : chaque élément vaut <code>"mouche"</code> ou <code>"vide"</code>.
      Compte les mouches dans <code>compteur</code> — la vraie mouche attend sur la case de ce nombre !`,
    decortiquer: [
      { titre: "Une variable-tirelire", code:
`let compteur = 0;
for (const c of ["mouche", "vide", "mouche"]) {
  if (c === "mouche") compteur = compteur + 1;
}
// compteur vaut 2` }
    ],
    exos: [
      { type: 'predire', enonce: `Un accumulateur qui <b>compte</b> démarre à… ?`,
        options: ["0", "1", "le dernier élément"], bonne: 0,
        explication: "On part de 0, puis on ajoute 1 à chaque élément trouvé." },
      { type: 'completer', enonce: `Complète pour compter les nombres <b>&gt; 5</b> (attendu : 2).`,
        extract: ['compteur'],
        codeInitial: "let compteur = 0;\nfor (const n of [3, 8, 6, 2]) {\n  if (n > 5) compteur = compteur ___ 1;\n}",
        solution: "let compteur = 0;\nfor (const n of [3, 8, 6, 2]) {\n  if (n > 5) compteur = compteur + 1;\n}",
        verifie: v => v.compteur === 2 || "Ajoute 1 au compteur : compteur = compteur + 1.",
        indice: "compteur = compteur + 1;" },
      { type: 'bug', enonce: `Le <code>+ 1</code> est <b>hors</b> du if : tout est compté. Remets-le dans le if.`,
        extract: ['compteur'],
        codeInitial: "let compteur = 0;\nfor (const c of [\"a\", \"b\", \"a\"]) {\n  if (c === \"a\") {\n  }\n  compteur = compteur + 1;\n}",
        solution: "let compteur = 0;\nfor (const c of [\"a\", \"b\", \"a\"]) {\n  if (c === \"a\") {\n    compteur = compteur + 1;\n  }\n}",
        verifie: v => v.compteur === 2 || "Ne compte que les \"a\" : mets l'incrément DANS le if.",
        indice: "Déplace compteur = compteur + 1; à l'intérieur des accolades du if." },
      { type: 'ecrire', enonce: `Compte combien de <b>0</b> il y a dans <code>[0, 3, 0, 0, 5]</code> (→ 3).`,
        extract: ['compteur'],
        codeInitial: "let compteur = 0;\n// compte les 0 de [0, 3, 0, 0, 5]\n",
        solution: "let compteur = 0;\nfor (const n of [0, 3, 0, 0, 5]) {\n  if (n === 0) compteur = compteur + 1;\n}",
        verifie: (v, code) => (v.compteur === 3 && /\bfor\b/.test(code)) || "Il y a trois 0 dans le tableau.",
        indice: "Parcours le tableau et fais +1 quand n === 0." }
    ],
    codeInitial: "// Compte combien d'éléments du tableau valent \"mouche\".\n\nlet compteur = 0;\n",
    indice: "Parcours le tableau avec for...of, et pour chaque élément égal à \"mouche\", fais compteur = compteur + 1.",
    solution: "let compteur = 0;\nfor (const c of cases) {\n  if (c === \"mouche\") {\n    compteur = compteur + 1;\n  }\n}",
    requis: [
      { re: /\bfor\b/, msg: "Parcours le tableau avec une boucle !" },
      { re: /\bif\b/, msg: "Teste chaque élément avec un if !" }
    ],
    scenarios: [
      { label: "3 mouches dans le tableau", env: { cases: ["mouche", "vide", "mouche", "mouche"] },
        etang: etang(5, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) },
      { label: "1 mouche dans le tableau", env: { cases: ["vide", "mouche", "vide"] },
        etang: etang(3, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) }
    ],
    extract: ['compteur'],
    after(v, sim, env){
      const attendu = env.cases.filter(c => c === "mouche").length;
      if (v.compteur !== attendu)
        return `Le tableau contient ${attendu} mouche(s), mais compteur vaut ${v.compteur}. N'oublie pas d'augmenter le compteur dans le if !`;
      allerA(sim, v.compteur, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "Le compte n'y est pas encore !";
    }
  },
  {
    titre: "La somme",
    lecon: `📖 Même idée pour <b>additionner</b> : l'accumulateur démarre à 0
      et on lui <b>ajoute</b> chaque élément :
      <code>let somme = 0;</code>
      <code>for (const n of nombres) { somme += n; }</code>
      (<code>somme += n</code> est le raccourci de <code>somme = somme + n</code>.)`,
    objectif: `Le tableau <code>bonds</code> contient les longueurs des bonds prévus.
      Calcule leur <b>somme</b> : c'est la case exacte où la grenouille retombera — et où la mouche attend.`,
    decortiquer: [
      { titre: "Accumuler une somme", code:
`let somme = 0;
for (const n of [2, 3, 1]) {
  somme += n;   // raccourci de somme = somme + n
}
// somme vaut 6` }
    ],
    exos: [
      { type: 'predire', enonce: `<code>somme += n</code> est le raccourci de… ?`,
        options: ["somme = n", "somme = somme + n", "somme + n"], bonne: 1,
        explication: "+= ajoute n à somme et range le résultat dans somme." },
      { type: 'completer', enonce: `Complète le raccourci pour additionner (attendu : 15).`,
        extract: ['somme'],
        codeInitial: "let somme = 0;\nfor (const n of [4, 5, 6]) {\n  somme ___ n;\n}",
        solution: "let somme = 0;\nfor (const n of [4, 5, 6]) {\n  somme += n;\n}",
        verifie: v => v.somme === 15 || "Ajoute chaque n : somme += n.",
        indice: "Utilise += : somme += n;" },
      { type: 'bug', enonce: `La somme est <b>remise à zéro</b> à chaque tour : seul le dernier compte. Corrige.`,
        extract: ['somme'],
        codeInitial: "let somme = 0;\nfor (const n of [1, 2, 3]) {\n  somme = 0;\n  somme += n;\n}",
        solution: "let somme = 0;\nfor (const n of [1, 2, 3]) {\n  somme += n;\n}",
        verifie: v => v.somme === 6 || "Enlève somme = 0; du corps : il efface le total à chaque tour.",
        indice: "Supprime la ligne somme = 0; qui est DANS la boucle." },
      { type: 'ecrire', enonce: `Additionne <code>[10, 20, 5]</code> dans <code>somme</code> (→ 35).`,
        extract: ['somme'],
        codeInitial: "let somme = 0;\n// additionne [10, 20, 5]\n",
        solution: "let somme = 0;\nfor (const n of [10, 20, 5]) {\n  somme += n;\n}",
        verifie: (v, code) => (v.somme === 35 && /\bfor\b/.test(code)) || "10 + 20 + 5 = 35.",
        indice: "Parcours le tableau et fais somme += n." }
    ],
    codeInitial: "// Additionne tous les éléments du tableau bonds.\n\nlet somme = 0;\n",
    indice: "for (const b of bonds) { somme += b; }  — chaque élément est ajouté à la somme.",
    solution: "let somme = 0;\nfor (const b of bonds) {\n  somme += b;\n}",
    requis: [
      { re: /\bfor\b/, msg: "Parcours le tableau avec une boucle !" },
      { re: /\+=|somme\s*=\s*somme\s*\+/, msg: "Ajoute chaque élément à la somme : somme += b;" }
    ],
    scenarios: [
      { label: "bonds vaut [2, 3, 1]", env: { bonds: [2, 3, 1] },
        etang: etang(8, 1, 0, 0, [[0, 0], [6, 0, 'mouche']]) },
      { label: "bonds vaut [1, 1]", env: { bonds: [1, 1] },
        etang: etang(4, 1, 0, 0, [[0, 0], [2, 0, 'mouche']]) }
    ],
    extract: ['somme'],
    after(v, sim, env){
      const attendu = env.bonds.reduce((a, n) => a + n, 0);
      if (v.somme !== attendu)
        return `La somme des bonds vaut ${attendu}, mais somme vaut ${v.somme}.`;
      allerA(sim, v.somme, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "La somme n'a pas mené la grenouille à la mouche.";
    }
  },
  {
    titre: "La moyenne",
    lecon: `📖 La <b>moyenne</b> combine deux outils que tu connais :
      la <b>somme</b> de tous les éléments, divisée par leur <b>nombre</b> :
      <code>moyenne = somme / tableau.length</code>
      C'est l'algorithme derrière toutes les moyennes de notes ! 📝`,
    objectif: `Le tableau <code>notes</code> contient les notes de saut de la grenouille.
      Calcule la <b>moyenne</b> : la mouche du jury attend sur cette case.`,
    decortiquer: [
      { titre: "Somme divisée par le nombre", code:
`let notes = [4, 8, 6];
let somme = 0;
for (const n of notes) somme += n;   // 18
let moyenne = somme / notes.length;  // 18 / 3 = 6` }
    ],
    exos: [
      { type: 'predire', enonce: `La moyenne, c'est… ?`,
        options: ["la somme", "la somme divisée par le nombre d'éléments", "le maximum"], bonne: 1,
        explication: "On additionne tout, puis on divise par combien il y a d'éléments." },
      { type: 'completer', enonce: `Complète pour diviser par le <b>nombre d'éléments</b> (attendu : 4).`,
        extract: ['moyenne'],
        codeInitial: "let t = [2, 4, 6];\nlet somme = 12;\nlet moyenne = somme / t.___;",
        solution: "let t = [2, 4, 6];\nlet somme = 12;\nlet moyenne = somme / t.length;",
        verifie: v => v.moyenne === 4 || "Divise par t.length (3) : 12 / 3 = 4.",
        indice: "Le nombre d'éléments, c'est t.length." },
      { type: 'bug', enonce: `Le joueur divise par <b>3</b> en dur, mais le tableau a 4 éléments. Corrige.`,
        extract: ['moyenne'],
        codeInitial: "let notes = [3, 5, 4, 8];\nlet somme = 0;\nfor (const n of notes) somme += n;\nlet moyenne = somme / 3;",
        solution: "let notes = [3, 5, 4, 8];\nlet somme = 0;\nfor (const n of notes) somme += n;\nlet moyenne = somme / notes.length;",
        verifie: v => v.moyenne === 5 || "Divise par notes.length (4), pas par 3 : 20 / 4 = 5.",
        indice: "Remplace / 3 par / notes.length." },
      { type: 'ecrire', enonce: `Calcule la <b>moyenne</b> de <code>[10, 20, 30]</code> dans <code>moyenne</code> (→ 20).`,
        extract: ['moyenne'],
        codeInitial: "let notes = [10, 20, 30];\n// let moyenne = ...\n",
        solution: "let notes = [10, 20, 30];\nlet somme = 0;\nfor (const n of notes) somme += n;\nlet moyenne = somme / notes.length;",
        verifie: (v, code) => (v.moyenne === 20 && /\.length/.test(code)) || "(10 + 20 + 30) / 3 = 20.",
        indice: "Fais la somme, puis divise par notes.length." }
    ],
    codeInitial: "// Calcule la moyenne : la somme divisée par le nombre d'éléments.\n\nlet moyenne = 0;\n",
    indice: "Fais d'abord la somme avec une boucle, puis divise : let moyenne = somme / notes.length;",
    solution: "let somme = 0;\nfor (const n of notes) {\n  somme += n;\n}\nlet moyenne = somme / notes.length;",
    requis: [
      { re: /\.length/, msg: "Divise par le nombre d'éléments : notes.length !" },
      { re: /\//, msg: "La moyenne demande une division !" }
    ],
    scenarios: [
      { label: "notes vaut [4, 8, 6]", env: { notes: [4, 8, 6] },
        etang: etang(8, 1, 0, 0, [[0, 0], [6, 0, 'mouche']]) },
      { label: "notes vaut [2, 4]", env: { notes: [2, 4] },
        etang: etang(5, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) }
    ],
    extract: ['moyenne'],
    after(v, sim, env){
      const attendu = env.notes.reduce((a, n) => a + n, 0) / env.notes.length;
      if (v.moyenne !== attendu)
        return `La moyenne de [${env.notes.join(', ')}] vaut ${attendu}, mais moyenne vaut ${v.moyenne}.`;
      allerA(sim, v.moyenne, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "La moyenne n'est pas encore la bonne !";
    }
  },
  {
    titre: "Le maximum",
    lecon: `📖 Pour trouver le <b>plus grand élément</b>, l'accumulateur est un « record » :
      on part du premier élément, puis on compare chaque élément au record —
      s'il est plus grand, il devient le nouveau record :
      <code>let max = t[0];</code> … <code>if (n &gt; max) { max = n; }</code>`,
    objectif: `Le tableau <code>positions</code> contient des cases de l'étang.
      Trouve la <b>plus grande</b> avec une boucle et un if — sans <code>Math.max</code>, c'est toi l'algorithme !`,
    decortiquer: [
      { titre: "Garder le record", code:
`let t = [3, 7, 2];
let max = t[0];          // record de départ = 1er élément
for (const n of t) {
  if (n > max) max = n;  // bat le record
}
// max vaut 7` }
    ],
    exos: [
      { type: 'predire', enonce: `Pour trouver le maximum, le « record » démarre à… ?`,
        options: ["0", "le premier élément", "le dernier élément"], bonne: 1,
        explication: "Partir du 1er élément marche toujours, même avec des nombres négatifs." },
      { type: 'completer', enonce: `Complète la comparaison pour garder le plus grand (attendu : 9).`,
        extract: ['max'],
        codeInitial: "let t = [4, 9, 1, 6];\nlet max = t[0];\nfor (const n of t) {\n  if (n ___ max) max = n;\n}",
        solution: "let t = [4, 9, 1, 6];\nlet max = t[0];\nfor (const n of t) {\n  if (n > max) max = n;\n}",
        verifie: v => v.max === 9 || "Garde n s'il est plus grand : if (n > max).",
        indice: "Compare avec > : if (n > max)." },
      { type: 'bug', enonce: `Le record démarre à <b>0</b> : avec des nombres négatifs, ça échoue. Corrige.`,
        extract: ['max'],
        codeInitial: "let t = [-3, -7, -2];\nlet max = 0;\nfor (const n of t) {\n  if (n > max) max = n;\n}",
        solution: "let t = [-3, -7, -2];\nlet max = t[0];\nfor (const n of t) {\n  if (n > max) max = n;\n}",
        verifie: v => v.max === -2 || "Démarre le record à t[0] (pas 0) : le plus grand ici est -2.",
        indice: "let max = t[0];" },
      { type: 'ecrire', enonce: `Trouve le <b>maximum</b> de <code>[5, 2, 9, 4]</code> dans <code>max</code> (→ 9).`,
        extract: ['max'],
        codeInitial: "let t = [5, 2, 9, 4];\n// let max = ...\n",
        solution: "let t = [5, 2, 9, 4];\nlet max = t[0];\nfor (const n of t) {\n  if (n > max) max = n;\n}",
        verifie: (v, code) => (v.max === 9 && /\bfor\b/.test(code) && /\bif\b/.test(code)) || "Le plus grand est 9.",
        indice: "Pars de t[0], puis if (n > max) max = n;" }
    ],
    codeInitial: "// Trouve la plus grande valeur du tableau positions,\n// avec une boucle et une comparaison.\n\nlet max = 0;\n",
    indice: "let max = positions[0]; puis pour chaque p du tableau : if (p > max) { max = p; }",
    solution: "let max = positions[0];\nfor (const p of positions) {\n  if (p > max) {\n    max = p;\n  }\n}",
    requis: [
      { re: /\bfor\b/, msg: "Parcours le tableau avec une boucle !" },
      { re: /\bif\b/, msg: "Compare chaque élément au record avec un if !" },
      { re: /[<>]/, msg: "Il faut une comparaison avec < ou > !" }
    ],
    scenarios: [
      { label: "positions vaut [3, 7, 2]", env: { positions: [3, 7, 2] },
        etang: etang(9, 1, 0, 0, [[0, 0], [7, 0, 'mouche']]) },
      { label: "positions vaut [5, 1, 4]", env: { positions: [5, 1, 4] },
        etang: etang(7, 1, 0, 0, [[0, 0], [5, 0, 'mouche']]) }
    ],
    extract: ['max'],
    after(v, sim, env){
      const attendu = Math.max(...env.positions);
      if (v.max !== attendu)
        return `Le plus grand élément est ${attendu}, mais max vaut ${v.max}.`;
      allerA(sim, v.max, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "Le record n'est pas encore battu !";
    },
    bravo(){ return "🎉 Compteur, somme, moyenne, maximum : les accumulateurs sont la base de mille algorithmes ! ➕🐸"; }
  }
  ]
},
{
  id: 11, piste: 'algo', nom: "La recherche", emoji: "🔍",
  description: "recherche linéaire, drapeaux, recherche binaire",
  mascotte: grenouille("Où est la mouche ? La grenouille scanne l'étang : recherche linéaire, drapeaux booléens et la redoutable recherche binaire."),
  niveaux: [
  {
    titre: "La recherche linéaire",
    lecon: `📖 Comment trouver un élément dans une liste ? La <b>recherche linéaire</b> :
      on examine les cases une par une, avec l'index <code>i</code>, jusqu'à trouver.
      <code>for (let i = 0; i &lt; t.length; i++) { if (t[i] === cherche) { ... } }</code>
      C'est l'algorithme de recherche le plus simple — et le plus utilisé !`,
    objectif: `Le tableau <code>cases</code> contient des <code>"vide"</code> et UNE <code>"mouche"</code>.
      Trouve <b>l'index</b> de la mouche et range-le dans <code>position</code>.`,
    decortiquer: [
      { titre: "Examiner les cases une par une", code:
`let cases = ["vide", "mouche", "vide"];
let position = -1;
for (let i = 0; i < cases.length; i++) {
  if (cases[i] === "mouche") position = i;   // on garde l'INDEX
}
// position vaut 1` }
    ],
    exos: [
      { type: 'predire', enonce: `La recherche linéaire examine les éléments… ?`,
        options: ["tous en même temps", "un par un"], bonne: 1,
        explication: "On parcourt le tableau élément par élément jusqu'à trouver ce qu'on cherche." },
      { type: 'completer', enonce: `Complète pour garder l'<b>index</b> de l'élément 30 (attendu : 2).`,
        extract: ['position'],
        codeInitial: "let t = [10, 20, 30, 40];\nlet position = -1;\nfor (let i = 0; i < t.length; i++) {\n  if (t[i] === 30) position = ___;\n}",
        solution: "let t = [10, 20, 30, 40];\nlet position = -1;\nfor (let i = 0; i < t.length; i++) {\n  if (t[i] === 30) position = i;\n}",
        verifie: v => v.position === 2 || "Range l'index i, pas la valeur : position = i.",
        indice: "position = i;" },
      { type: 'bug', enonce: `Le joueur range la <b>valeur</b> au lieu de l'<b>index</b>. Corrige.`,
        extract: ['position'],
        codeInitial: "let t = [\"a\", \"b\", \"c\"];\nlet position = -1;\nfor (let i = 0; i < t.length; i++) {\n  if (t[i] === \"b\") position = t[i];\n}",
        solution: "let t = [\"a\", \"b\", \"c\"];\nlet position = -1;\nfor (let i = 0; i < t.length; i++) {\n  if (t[i] === \"b\") position = i;\n}",
        verifie: v => v.position === 1 || "On veut l'index (1), pas la valeur \"b\" : position = i.",
        indice: "Range i : position = i;" },
      { type: 'ecrire', enonce: `Trouve l'<b>index</b> de <b>7</b> dans <code>[3, 5, 7, 9]</code> (→ 2).`,
        extract: ['position'],
        codeInitial: "let t = [3, 5, 7, 9];\nlet position = -1;\n// trouve l'index de 7\n",
        solution: "let t = [3, 5, 7, 9];\nlet position = -1;\nfor (let i = 0; i < t.length; i++) {\n  if (t[i] === 7) position = i;\n}",
        verifie: (v, code) => (v.position === 2 && /\bfor\b/.test(code)) || "7 est à l'index 2.",
        indice: "Boucle avec i, et si t[i] === 7, position = i." }
    ],
    codeInitial: "// À quel index du tableau se cache la \"mouche\" ?\n\nlet position = -1;\n",
    indice: "Boucle avec l'index i, et si cases[i] === \"mouche\", range i dans position.",
    solution: "let position = -1;\nfor (let i = 0; i < cases.length; i++) {\n  if (cases[i] === \"mouche\") {\n    position = i;\n  }\n}",
    requis: [
      { re: /\bfor\b/, msg: "Parcours le tableau avec une boucle !" },
      { re: /cases\s*\[\s*i\s*\]/, msg: "Examine chaque élément avec son index : cases[i]" }
    ],
    scenarios: [
      { label: "la mouche est à l'index 2", env: { cases: ["vide", "vide", "mouche", "vide"] },
        etang: etang(5, 1, 0, 0, [[0, 0], [2, 0, 'mouche']]) },
      { label: "la mouche est à l'index 3", env: { cases: ["vide", "vide", "vide", "mouche", "vide"] },
        etang: etang(6, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) }
    ],
    extract: ['position'],
    after(v, sim, env){
      const attendu = env.cases.indexOf("mouche");
      if (v.position !== attendu)
        return `La mouche est à l'index ${attendu}, mais position vaut ${v.position}.`;
      allerA(sim, v.position, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "La recherche n'a pas trouvé la mouche !";
    }
  },
  {
    titre: "Le drapeau booléen",
    lecon: `📖 Parfois on veut juste savoir si un élément <b>existe</b> : vrai ou faux.
      On utilise un <b>drapeau</b> (flag) : un booléen qui démarre à <code>false</code>
      et passe à <code>true</code> dès qu'on trouve — il ne redescend jamais :
      <code>let trouve = false;</code> … <code>if (condition) { trouve = true; }</code>`,
    objectif: `Le tableau <code>cases</code> cache peut-être un <code>"serpent"</code> 🐍…
      Mets <code>danger</code> à <code>true</code> s'il y en a un, sinon laisse-le à <code>false</code>.
      Si ta réponse est juste, la grenouille saute vers la mouche du refuge !`,
    decortiquer: [
      { titre: "Un drapeau vrai/faux", code:
`let trouve = false;
for (const c of ["vide", "serpent", "vide"]) {
  if (c === "serpent") trouve = true;   // passe à true, ne redescend jamais
}
// trouve vaut true` }
    ],
    exos: [
      { type: 'predire', enonce: `Un drapeau (flag) booléen démarre à… ?`,
        options: ["true", "false"], bonne: 1,
        explication: "On part de false (« pas encore trouvé ») et on passe à true dès qu'on trouve." },
      { type: 'completer', enonce: `Complète pour lever le drapeau quand on trouve <b>2</b> (attendu : true).`,
        extract: ['present'],
        codeInitial: "let present = false;\nfor (const n of [1, 2, 3]) {\n  if (n === 2) present = ___;\n}",
        solution: "let present = false;\nfor (const n of [1, 2, 3]) {\n  if (n === 2) present = true;\n}",
        verifie: v => v.present === true || "Lève le drapeau : present = true.",
        indice: "present = true;" },
      { type: 'bug', enonce: `Le drapeau <b>redescend</b> à false quand l'élément suivant ne correspond pas. Corrige.`,
        extract: ['trouve'],
        codeInitial: "let trouve = false;\nfor (const c of [\"serpent\", \"vide\"]) {\n  if (c === \"serpent\") {\n    trouve = true;\n  } else {\n    trouve = false;\n  }\n}",
        solution: "let trouve = false;\nfor (const c of [\"serpent\", \"vide\"]) {\n  if (c === \"serpent\") {\n    trouve = true;\n  }\n}",
        verifie: v => v.trouve === true || "Un drapeau ne redescend jamais : enlève le else qui le remet à false.",
        indice: "Supprime le bloc else qui remet trouve à false." },
      { type: 'ecrire', enonce: `Mets <code>aZero</code> à <b>true</b> si <code>[3, 0, 5]</code> contient un <b>0</b>.`,
        extract: ['aZero'],
        codeInitial: "let aZero = false;\n// lève le drapeau si un 0 est présent dans [3, 0, 5]\n",
        solution: "let aZero = false;\nfor (const n of [3, 0, 5]) {\n  if (n === 0) aZero = true;\n}",
        verifie: (v, code) => (v.aZero === true && /\bfor\b/.test(code)) || "Le tableau contient un 0 : aZero doit valoir true.",
        indice: "Parcours le tableau et fais aZero = true si n === 0." }
    ],
    codeInitial: "// Y a-t-il un \"serpent\" dans le tableau cases ?\n// danger doit valoir true ou false selon le cas.\n\nlet danger = false;\n",
    indice: "Parcours le tableau : si un élément vaut \"serpent\", mets danger à true. Ne le remets jamais à false !",
    solution: "let danger = false;\nfor (const c of cases) {\n  if (c === \"serpent\") {\n    danger = true;\n  }\n}",
    requis: [
      { re: /\bfor\b/, msg: "Parcours le tableau avec une boucle !" },
      { re: /\bif\b/, msg: "Teste chaque élément avec un if !" }
    ],
    scenarios: [
      { label: "un serpent se cache dans le tableau", env: { cases: ["vide", "serpent", "vide"], refuge: 1 },
        etang: etang(4, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) },
      { label: "aucun serpent dans le tableau", env: { cases: ["vide", "vide"], refuge: 3 },
        etang: etang(5, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) }
    ],
    extract: ['danger'],
    after(v, sim, env){
      const attendu = env.cases.includes("serpent");
      if (v.danger !== attendu)
        return attendu
          ? "Il y a un serpent dans le tableau, mais danger vaut false ! Le drapeau doit passer à true dès qu'on le trouve."
          : "Pas de serpent ici, pourtant danger vaut true. Le drapeau ne doit passer à true QUE si on trouve un serpent.";
      allerA(sim, env.refuge, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "Le drapeau n'est pas encore correct.";
    }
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
      { titre: "Garder le meilleur index", code:
`let t = [3, 9, 5];
let meilleur = 0;                          // on garde l'INDEX, pas la valeur
for (let i = 1; i < t.length; i++) {
  if (t[i] > t[meilleur]) meilleur = i;    // compare via le tableau
}
// meilleur vaut 1 (l'index de 9)` }
    ],
    exos: [
      { type: 'predire', enonce: `Ici, on cherche… ?`,
        options: ["la plus grande valeur", "l'index de la plus grande valeur"], bonne: 1,
        explication: "On veut la POSITION du plus grand élément, pas sa valeur." },
      { type: 'completer', enonce: `Complète pour comparer au meilleur via le tableau (attendu : 1).`,
        extract: ['meilleur'],
        codeInitial: "let t = [2, 8, 4, 8];\nlet meilleur = 0;\nfor (let i = 1; i < t.length; i++) {\n  if (t[i] > t[___]) meilleur = i;\n}",
        solution: "let t = [2, 8, 4, 8];\nlet meilleur = 0;\nfor (let i = 1; i < t.length; i++) {\n  if (t[i] > t[meilleur]) meilleur = i;\n}",
        verifie: v => v.meilleur === 1 || "Compare t[i] au meilleur actuel : t[i] > t[meilleur].",
        indice: "Utilise t[meilleur] dans la comparaison." },
      { type: 'bug', enonce: `Le joueur range la <b>valeur</b> dans <code>meilleur</code> au lieu de l'<b>index</b>. Corrige.`,
        extract: ['meilleur'],
        codeInitial: "let t = [5, 2, 9, 4];\nlet meilleur = 0;\nfor (let i = 1; i < t.length; i++) {\n  if (t[i] > t[meilleur]) meilleur = t[i];\n}",
        solution: "let t = [5, 2, 9, 4];\nlet meilleur = 0;\nfor (let i = 1; i < t.length; i++) {\n  if (t[i] > t[meilleur]) meilleur = i;\n}",
        verifie: v => v.meilleur === 2 || "Range l'index i, pas la valeur : meilleur = i. (Réponse : 2)",
        indice: "meilleur = i;" },
      { type: 'ecrire', enonce: `Trouve l'<b>index du plus grand</b> dans <code>[4, 1, 7, 3]</code> (→ 2).`,
        extract: ['meilleur'],
        codeInitial: "let t = [4, 1, 7, 3];\nlet meilleur = 0;\n// trouve l'index du plus grand\n",
        solution: "let t = [4, 1, 7, 3];\nlet meilleur = 0;\nfor (let i = 1; i < t.length; i++) {\n  if (t[i] > t[meilleur]) meilleur = i;\n}",
        verifie: (v, code) => (v.meilleur === 2 && /\bfor\b/.test(code)) || "Le plus grand (7) est à l'index 2.",
        indice: "if (t[i] > t[meilleur]) meilleur = i;" }
    ],
    codeInitial: "// Quelle case porte la plus grosse mouche ?\n// Il faut l'INDEX de la plus grande valeur, pas la valeur !\n\nlet position = 0;\n",
    indice: "Boucle avec i à partir de 1 : if (mouches[i] > mouches[position]) { position = i; }",
    solution: "let position = 0;\nfor (let i = 1; i < mouches.length; i++) {\n  if (mouches[i] > mouches[position]) {\n    position = i;\n  }\n}",
    requis: [
      { re: /\bfor\b/, msg: "Parcours le tableau avec une boucle !" },
      { re: /\bif\b/, msg: "Compare les tailles avec un if !" },
      { re: />/, msg: "Il faut comparer avec > pour trouver la plus grosse !" }
    ],
    scenarios: [
      { label: "mouches vaut [3, 9, 5]", env: { mouches: [3, 9, 5] },
        etang: etang(4, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) },
      { label: "mouches vaut [2, 4, 8, 1]", env: { mouches: [2, 4, 8, 1] },
        etang: etang(5, 1, 0, 0, [[0, 0], [2, 0, 'mouche']]) }
    ],
    extract: ['position'],
    after(v, sim, env){
      let attendu = 0;
      env.mouches.forEach((m, i) => { if (m > env.mouches[attendu]) attendu = i; });
      if (v.position !== attendu)
        return `La plus grosse mouche (taille ${env.mouches[attendu]}) est à l'index ${attendu}, mais position vaut ${v.position}.`;
      allerA(sim, v.position, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "Ce n'est pas la case de la plus grosse mouche !";
    }
  },
  {
    titre: "La recherche binaire",
    lecon: `📖 Si le tableau est <b>trié</b>, on peut chercher bien plus vite !
      La <b>recherche binaire</b> regarde l'élément du <b>milieu</b> :
      trop petit ? on cherche à droite. Trop grand ? à gauche. On recommence
      sur la moitié restante. 1 000 000 d'éléments → 20 comparaisons seulement !`,
    objectif: `Le tableau trié <code>triee</code> et la valeur <code>valeur</code> te sont donnés.
      Trouve l'<b>index</b> de la valeur par recherche binaire (avec <code>while</code> et <code>Math.floor</code> pour le milieu).`,
    decortiquer: [
      { titre: "Diviser pour trouver plus vite", code:
`let debut = 0, fin = t.length - 1;
while (debut <= fin) {
  const milieu = Math.floor((debut + fin) / 2);  // index du centre
  if (t[milieu] < cible) debut = milieu + 1;      // trop petit → à droite
  else fin = milieu - 1;                          // trop grand → à gauche
}` }
    ],
    exos: [
      { type: 'predire', enonce: `La recherche binaire ne marche que si le tableau est… ?`,
        options: ["trié", "vide", "très court"], bonne: 0,
        explication: "Elle s'appuie sur l'ordre pour éliminer une moitié à chaque étape : le tableau doit être trié." },
      { type: 'predire', enonce: `À chaque étape, elle regarde l'élément… ?`,
        options: ["du début", "du milieu", "de la fin"], bonne: 1,
        explication: "On compare la cible à l'élément du milieu, puis on garde la moitié utile." },
      { type: 'completer', enonce: `Complète pour calculer l'index du <b>milieu</b> (attendu : 3).`,
        extract: ['milieu'],
        codeInitial: "let debut = 0;\nlet fin = 6;\nlet milieu = Math.___((debut + fin) / 2);",
        solution: "let debut = 0;\nlet fin = 6;\nlet milieu = Math.floor((debut + fin) / 2);",
        verifie: (v, code) => (v.milieu === 3 && /Math\.floor/.test(code)) || "Arrondis vers le bas avec Math.floor : (0 + 6) / 2 = 3.",
        indice: "Math.floor((debut + fin) / 2)." },
      { type: 'ecrire', enonce: `Recherche binaire : trouve l'<b>index</b> de <b>9</b> dans <code>[1, 3, 5, 7, 9, 11]</code> (→ 4).`,
        extract: ['position'],
        codeInitial: "let triee = [1, 3, 5, 7, 9, 11];\nlet valeur = 9;\nlet debut = 0;\nlet fin = triee.length - 1;\nlet position = -1;\n// recherche binaire avec while (debut <= fin)\n",
        solution: "let triee = [1, 3, 5, 7, 9, 11];\nlet valeur = 9;\nlet debut = 0;\nlet fin = triee.length - 1;\nlet position = -1;\nwhile (debut <= fin) {\n  const milieu = Math.floor((debut + fin) / 2);\n  if (triee[milieu] === valeur) {\n    position = milieu;\n    break;\n  }\n  if (triee[milieu] < valeur) {\n    debut = milieu + 1;\n  } else {\n    fin = milieu - 1;\n  }\n}",
        verifie: (v, code) => (v.position === 4 && /\bwhile\b/.test(code) && /Math\.floor/.test(code)) || "9 est à l'index 4.",
        indice: "while (debut <= fin) { milieu = Math.floor((debut+fin)/2); compare triee[milieu] à valeur… }" }
    ],
    codeInitial: "// Recherche binaire : debut, fin, et on regarde le milieu !\n\nlet debut = 0;\nlet fin = triee.length - 1;\nlet position = -1;\n\n// Tant que debut <= fin :\n//   milieu = l'index au centre (Math.floor de la moyenne)\n//   trouvé ? => range milieu dans position et arrête (break)\n//   trop petit ? => debut = milieu + 1\n//   trop grand ? => fin = milieu - 1\n",
    indice: "const milieu = Math.floor((debut + fin) / 2); puis compare triee[milieu] à valeur pour resserrer debut ou fin.",
    solution: "let debut = 0;\nlet fin = triee.length - 1;\nlet position = -1;\n\nwhile (debut <= fin) {\n  const milieu = Math.floor((debut + fin) / 2);\n  if (triee[milieu] === valeur) {\n    position = milieu;\n    break;\n  }\n  if (triee[milieu] < valeur) {\n    debut = milieu + 1;\n  } else {\n    fin = milieu - 1;\n  }\n}",
    requis: [
      { re: /\bwhile\s*\(/, msg: "La recherche binaire s'écrit avec une boucle while !" },
      { re: /Math\.floor/, msg: "Calcule l'index du milieu avec Math.floor !" }
    ],
    scenarios: [
      { label: "chercher 7 dans [1, 3, 5, 7, 9, 11]", env: { triee: [1, 3, 5, 7, 9, 11], valeur: 7 },
        etang: etang(6, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) },
      { label: "chercher 4 dans [2, 4, 6, 8, 10, 12, 14]", env: { triee: [2, 4, 6, 8, 10, 12, 14], valeur: 4 },
        etang: etang(4, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) }
    ],
    extract: ['position'],
    after(v, sim, env){
      const attendu = env.triee.indexOf(env.valeur);
      if (v.position !== attendu)
        return `${env.valeur} est à l'index ${attendu} du tableau trié, mais position vaut ${v.position}.`;
      allerA(sim, v.position, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "La recherche binaire n'a pas trouvé la bonne case.";
    },
    bravo(){ return "🏆 La recherche binaire, l'algorithme préféré des entretiens d'embauche… et tu l'as écrit toi-même ! 🔍🐸"; }
  }
  ]
},
{
  id: 12, piste: 'algo', nom: "Le tri", emoji: "📊",
  description: "comparer, échanger, tri à bulles",
  mascotte: grenouille("Remettre l'étang en ordre ! La grenouille compare, échange et trie les nénuphars comme un vrai algorithme de tri."),
  niveaux: [
  {
    titre: "Comparer et échanger",
    lecon: `📖 Tous les algorithmes de tri reposent sur UNE brique :
      <b>comparer deux valeurs, et les échanger si elles sont dans le mauvais ordre</b>.
      <code>if (b &lt; a) { let temp = a; a = b; b = temp; }</code>
      Après ça, a contient forcément la plus petite des deux. C'est tout !`,
    objectif: `Les variables <code>a</code> et <code>b</code> contiennent deux cases.
      Si <code>b</code> est plus petite que <code>a</code>, échange-les : à la fin,
      <code>a</code> doit contenir la <b>plus petite</b> valeur — et la grenouille y sautera.`,
    decortiquer: [
      { titre: "Comparer, échanger si besoin", code:
`let a = 7, b = 3;
if (b < a) {                       // dans le mauvais ordre ?
  let temp = a; a = b; b = temp;   // on échange
}
// a vaut 3 (la plus petite), b vaut 7` }
    ],
    exos: [
      { type: 'predire', enonce: `La brique de base de tout tri, c'est… ?`,
        options: ["additionner deux valeurs", "comparer deux valeurs et les échanger si mal ordonnées"], bonne: 1,
        explication: "Tous les tris répètent : comparer une paire, et l'échanger si elle est à l'envers." },
      { type: 'completer', enonce: `Complète la comparaison pour mettre la plus petite dans <code>a</code> (attendu a = 2).`,
        extract: ['a', 'b'],
        codeInitial: "let a = 8, b = 2;\nif (b ___ a) {\n  let temp = a; a = b; b = temp;\n}",
        solution: "let a = 8, b = 2;\nif (b < a) {\n  let temp = a; a = b; b = temp;\n}",
        verifie: v => (v.a === 2 && v.b === 8) || "Échange si b est plus petit que a : if (b < a).",
        indice: "Compare avec < : if (b < a)." },
      { type: 'bug', enonce: `L'échange se fait <b>toujours</b>, même quand c'est déjà en ordre. Ajoute la condition.`,
        extract: ['a', 'b'],
        codeInitial: "let a = 2, b = 9;\nlet temp = a; a = b; b = temp;",
        solution: "let a = 2, b = 9;\nif (b < a) {\n  let temp = a; a = b; b = temp;\n}",
        verifie: v => (v.a === 2 && v.b === 9) || "N'échange que si b < a, sinon tu casses un ordre déjà bon.",
        indice: "Entoure l'échange d'un if (b < a) { ... }." },
      { type: 'ecrire', enonce: `Mets la plus petite valeur dans <code>a</code> (a = 6, b = 1 → attendu a = 1, b = 6).`,
        extract: ['a', 'b'],
        codeInitial: "let a = 6, b = 1;\n// mets la plus petite dans a (échange conditionnel)\n",
        solution: "let a = 6, b = 1;\nif (b < a) {\n  let temp = a; a = b; b = temp;\n}",
        verifie: (v, code) => (v.a === 1 && v.b === 6 && /\bif\b/.test(code)) || "À la fin, a = 1 et b = 6.",
        indice: "if (b < a) { let temp = a; a = b; b = temp; }" }
    ],
    codeInitial: "// Mets la plus petite valeur dans a et la plus grande dans b.\n// (Ne les échange QUE si elles sont dans le mauvais ordre !)\n\n",
    indice: "if (b < a) { let temp = a; a = b; b = temp; }  — l'échange sous condition.",
    solution: "if (b < a) {\n  let temp = a;\n  a = b;\n  b = temp;\n}",
    requis: [
      { re: /\bif\b/, msg: "N'échange que si nécessaire : il faut un if !" },
      { re: /[<>]/, msg: "Compare a et b avec < ou > !" }
    ],
    scenarios: [
      { label: "a vaut 7 et b vaut 3 (mauvais ordre)", env: { a: 7, b: 3 },
        etang: etang(5, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) },
      { label: "a vaut 2 et b vaut 9 (déjà en ordre)", env: { a: 2, b: 9 },
        etang: etang(4, 1, 0, 0, [[0, 0], [2, 0, 'mouche']]) }
    ],
    extract: ['a', 'b'],
    after(v, sim, env){
      const petit = Math.min(env.a, env.b), grand = Math.max(env.a, env.b);
      if (v.a !== petit || v.b !== grand)
        return `À la fin, a devrait valoir ${petit} et b devrait valoir ${grand} — mais a vaut ${v.a} et b vaut ${v.b}.`;
      allerA(sim, v.a, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "L'ordre n'est pas encore bon !";
    }
  },
  {
    titre: "Une passe de bulles",
    lecon: `📖 Le <b>tri à bulles</b> parcourt le tableau et compare chaque élément
      avec son <b>voisin de droite</b> : <code>t[i]</code> et <code>t[i + 1]</code>.
      Mauvais ordre ? On les échange ! En une passe, la plus grande valeur
      « remonte » tout au bout, comme une bulle. 🫧`,
    objectif: `Fais <b>UNE passe</b> de tri à bulles sur le tableau <code>nombres</code> :
      compare chaque paire de voisins et échange-les si besoin. Attention à ne pas dépasser la fin du tableau !`,
    decortiquer: [
      { titre: "Comparer chaque voisin", code:
`let t = [4, 2, 5, 1];
for (let i = 0; i < t.length - 1; i++) {
  if (t[i] > t[i + 1]) {   // voisin de droite
    let temp = t[i]; t[i] = t[i + 1]; t[i + 1] = temp;
  }
}
// après une passe : [2, 4, 1, 5] (le plus grand a « bullé » au bout)` }
    ],
    exos: [
      { type: 'predire', enonce: `En UNE passe de bulles, quelle valeur arrive sûrement au bout ?`,
        options: ["la plus petite", "la plus grande"], bonne: 1,
        explication: "La plus grande valeur « remonte » jusqu'au bout à chaque passe, comme une bulle." },
      { type: 'completer', enonce: `Complète l'index du <b>voisin de droite</b>.`,
        extract: ['t'],
        codeInitial: "let t = [3, 1, 2];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i ___ 1]) {\n    let temp = t[i]; t[i] = t[i + 1]; t[i + 1] = temp;\n  }\n}",
        solution: "let t = [3, 1, 2];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) {\n    let temp = t[i]; t[i] = t[i + 1]; t[i + 1] = temp;\n  }\n}",
        verifie: v => JSON.stringify(v.t) === '[1,2,3]' || "Le voisin de droite est t[i + 1].",
        indice: "t[i + 1] est l'élément juste à droite." },
      { type: 'bug', enonce: `L'échange oublie la variable <b>temp</b> : les valeurs se perdent. Corrige.`,
        extract: ['t'],
        codeInitial: "let t = [4, 2, 5, 1];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) {\n    t[i] = t[i + 1];\n    t[i + 1] = t[i];\n  }\n}",
        solution: "let t = [4, 2, 5, 1];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) {\n    let temp = t[i];\n    t[i] = t[i + 1];\n    t[i + 1] = temp;\n  }\n}",
        verifie: v => JSON.stringify(v.t) === '[2,4,1,5]' || "Sans temp, t[i] est écrasé avant d'être sauvé.",
        indice: "let temp = t[i]; t[i] = t[i + 1]; t[i + 1] = temp;" },
      { type: 'ecrire', enonce: `Fais <b>une passe</b> de bulles sur <code>[5, 3, 4]</code> (→ [3, 4, 5]).`,
        extract: ['t'],
        codeInitial: "let t = [5, 3, 4];\n// une passe de bulles\n",
        solution: "let t = [5, 3, 4];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) {\n    let temp = t[i]; t[i] = t[i + 1]; t[i + 1] = temp;\n  }\n}",
        verifie: (v, code) => (JSON.stringify(v.t) === '[3,4,5]' && /\bfor\b/.test(code)) || "Après une passe, t vaut [3, 4, 5].",
        indice: "Parcours i de 0 à length-2 et échange les voisins mal ordonnés." }
    ],
    codeInitial: "// Une passe : compare chaque élément avec son voisin de droite,\n// et échange-les s'ils sont dans le mauvais ordre.\n\n",
    indice: "Boucle i de 0 à nombres.length - 2. Si nombres[i] > nombres[i + 1], échange-les avec une variable temp.",
    solution: "for (let i = 0; i < nombres.length - 1; i++) {\n  if (nombres[i] > nombres[i + 1]) {\n    let temp = nombres[i];\n    nombres[i] = nombres[i + 1];\n    nombres[i + 1] = temp;\n  }\n}",
    requis: [
      { re: /\bfor\b/, msg: "Parcours le tableau avec une boucle !" },
      { re: /\bif\b/, msg: "Compare les voisins avec un if !" },
      { re: /nombres\s*\[\s*i\s*\]/, msg: "Accède aux éléments avec leur index : nombres[i] et nombres[i + 1]" }
    ],
    scenarios: [
      { label: "nombres vaut [4, 2, 5, 1]", env: { depart: [4, 2, 5, 1], refuge: 5 },
        etang: etang(7, 1, 0, 0, [[0, 0], [5, 0, 'mouche']]) },
      { label: "nombres vaut [3, 1, 2]", env: { depart: [3, 1, 2], refuge: 3 },
        etang: etang(5, 1, 0, 0, [[0, 0], [3, 0, 'mouche']]) }
    ],
    api(sim, env){
      sim.tab = env.depart.slice();
      return { nombres: sim.tab };
    },
    after(v, sim, env){
      const attendu = env.depart.slice();
      for (let i = 0; i < attendu.length - 1; i++){
        if (attendu[i] > attendu[i + 1]){
          const t = attendu[i]; attendu[i] = attendu[i + 1]; attendu[i + 1] = t;
        }
      }
      if (JSON.stringify(sim.tab) !== JSON.stringify(attendu))
        return `Après une passe, le tableau devrait être [${attendu.join(', ')}], mais il vaut [${sim.tab.join(', ')}].`;
      allerA(sim, env.refuge, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "La passe de bulles n'est pas encore correcte.";
    }
  },
  {
    titre: "Le tri à bulles complet",
    lecon: `📖 Une passe ne suffit pas à tout trier — seule la plus grande valeur
      est garantie à sa place ! La solution : <b>répéter la passe</b> autant de fois
      qu'il y a d'éléments, avec une <b>deuxième boucle autour</b> de la première.
      Deux boucles imbriquées : voilà le tri à bulles complet. 🫧🫧`,
    objectif: `Trie <b>complètement</b> le tableau <code>nombres</code> du plus petit au plus grand,
      avec deux boucles imbriquées. La grenouille sautera sur la case du <b>premier</b> élément trié (le plus petit).`,
    decortiquer: [
      { titre: "Répéter la passe", code:
`for (let p = 0; p < t.length; p++) {       // répète la passe
  for (let j = 0; j < t.length - 1; j++) { // la passe elle-même
    if (t[j] > t[j + 1]) { /* échange */ }
  }
}
// deux boucles imbriquées → tableau entièrement trié` }
    ],
    exos: [
      { type: 'predire', enonce: `Pourquoi UNE seule passe ne suffit-elle pas à tout trier ?`,
        options: ["elle ne place que le plus grand", "elle inverse le tableau"], bonne: 0,
        explication: "Une passe ne garantit que la position du plus grand ; il faut répéter pour trier le reste." },
      { type: 'predire', enonce: `Le tri à bulles complet utilise… ?`,
        options: ["une seule boucle", "deux boucles imbriquées"], bonne: 1,
        explication: "Une boucle externe répète la passe (elle-même une boucle) autant de fois que nécessaire." },
      { type: 'completer', enonce: `Complète le voisin de droite pour trier complètement (→ [1, 2, 3]).`,
        extract: ['t'],
        codeInitial: "let t = [3, 1, 2];\nfor (let p = 0; p < t.length; p++) {\n  for (let j = 0; j < t.length - 1; j++) {\n    if (t[j] > t[j ___ 1]) {\n      let temp = t[j]; t[j] = t[j + 1]; t[j + 1] = temp;\n    }\n  }\n}",
        solution: "let t = [3, 1, 2];\nfor (let p = 0; p < t.length; p++) {\n  for (let j = 0; j < t.length - 1; j++) {\n    if (t[j] > t[j + 1]) {\n      let temp = t[j]; t[j] = t[j + 1]; t[j + 1] = temp;\n    }\n  }\n}",
        verifie: v => JSON.stringify(v.t) === '[1,2,3]' || "Le voisin est t[j + 1].",
        indice: "t[j + 1]." },
      { type: 'ecrire', enonce: `Trie <b>complètement</b> <code>[4, 2, 5, 1]</code> (→ [1, 2, 4, 5]) avec deux boucles imbriquées.`,
        extract: ['t'],
        codeInitial: "let t = [4, 2, 5, 1];\n// trie complètement (deux boucles imbriquées)\n",
        solution: "let t = [4, 2, 5, 1];\nfor (let p = 0; p < t.length; p++) {\n  for (let j = 0; j < t.length - 1; j++) {\n    if (t[j] > t[j + 1]) {\n      let temp = t[j]; t[j] = t[j + 1]; t[j + 1] = temp;\n    }\n  }\n}",
        verifie: (v, code) => (JSON.stringify(v.t) === '[1,2,4,5]' && /for[\s\S]*for/.test(code)) || "Le tableau trié est [1, 2, 4, 5].",
        indice: "Enveloppe la passe (boucle j) dans une boucle p qui la répète." }
    ],
    codeInitial: "// Le tri complet : répète la passe de bulles avec une boucle\n// AUTOUR de celle que tu connais déjà.\n\nfor (let i = 0; i < nombres.length - 1; i++) {\n  if (nombres[i] > nombres[i + 1]) {\n    let temp = nombres[i];\n    nombres[i] = nombres[i + 1];\n    nombres[i + 1] = temp;\n  }\n}\n",
    indice: "Enveloppe la passe dans une boucle de plus : for (let p = 0; p < nombres.length; p++) { ...la passe avec j... }",
    solution: "for (let p = 0; p < nombres.length; p++) {\n  for (let j = 0; j < nombres.length - 1; j++) {\n    if (nombres[j] > nombres[j + 1]) {\n      let temp = nombres[j];\n      nombres[j] = nombres[j + 1];\n      nombres[j + 1] = temp;\n    }\n  }\n}",
    requis: [{ re: /for[\s\S]+for/, msg: "Il faut DEUX boucles imbriquées : une passe ne suffit pas à tout trier !" }],
    scenarios: [
      { label: "nombres vaut [4, 2, 5, 1, 3]", env: { depart: [4, 2, 5, 1, 3] },
        etang: etang(3, 1, 0, 0, [[0, 0], [1, 0, 'mouche']]) },
      { label: "nombres vaut [9, 7, 8]", env: { depart: [9, 7, 8] },
        etang: etang(9, 1, 0, 0, [[0, 0], [7, 0, 'mouche']]) }
    ],
    api(sim, env){
      sim.tab = env.depart.slice();
      return { nombres: sim.tab };
    },
    after(v, sim, env){
      const attendu = env.depart.slice().sort((x, y) => x - y);
      if (JSON.stringify(sim.tab) !== JSON.stringify(attendu))
        return `Le tableau trié devrait être [${attendu.join(', ')}], mais il vaut [${sim.tab.join(', ')}]. Une seule passe ne suffit pas !`;
      allerA(sim, sim.tab[0], 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "Le tableau n'est pas complètement trié.";
    }
  },
  {
    titre: "Vérifier qu'un tableau est trié",
    lecon: `📖 Dernier outil du parfait trieur : <b>vérifier</b> qu'un tableau est en ordre.
      L'idée : le tableau est trié si <b>aucun élément n'est plus grand que son voisin de droite</b>.
      On part du principe que c'est vrai (<code>true</code>), et on passe à <code>false</code>
      à la moindre paire dans le mauvais ordre — encore un drapeau !`,
    objectif: `Le tableau <code>valeurs</code> est peut-être trié, peut-être pas.
      Mets <code>estTrie</code> à <code>true</code> ou <code>false</code> selon le cas.
      Bonne réponse = la grenouille rejoint la mouche du refuge !`,
    decortiquer: [
      { titre: "Un drapeau pour le verdict", code:
`let estTrie = true;
for (let i = 0; i < t.length - 1; i++) {
  if (t[i] > t[i + 1]) estTrie = false;   // une paire à l'envers → pas trié
}` }
    ],
    exos: [
      { type: 'predire', enonce: `Un tableau est trié (croissant) si… ?`,
        options: ["aucun élément n'est plus grand que son voisin de droite", "le premier est le plus grand"], bonne: 0,
        explication: "Trié croissant = chaque élément ≤ son voisin de droite ; une seule paire à l'envers suffit à dire « non »." },
      { type: 'completer', enonce: `Complète pour baisser le drapeau dès qu'une paire est à l'envers (attendu : false).`,
        extract: ['estTrie'],
        codeInitial: "let t = [1, 5, 3];\nlet estTrie = true;\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) estTrie = ___;\n}",
        solution: "let t = [1, 5, 3];\nlet estTrie = true;\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) estTrie = false;\n}",
        verifie: v => v.estTrie === false || "5 > 3 : ce tableau n'est pas trié, estTrie = false.",
        indice: "estTrie = false;" },
      { type: 'bug', enonce: `La comparaison est inversée : un tableau <b>trié</b> est déclaré « pas trié ». Corrige.`,
        extract: ['estTrie'],
        codeInitial: "let t = [1, 2, 3];\nlet estTrie = true;\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] < t[i + 1]) estTrie = false;\n}",
        solution: "let t = [1, 2, 3];\nlet estTrie = true;\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) estTrie = false;\n}",
        verifie: (v, code) => (v.estTrie === true && />/.test(code)) || "Il faut détecter t[i] > t[i + 1] (mauvais ordre), pas l'inverse.",
        indice: "Remplace < par > : if (t[i] > t[i + 1])." },
      { type: 'ecrire', enonce: `Détermine si <code>[4, 1, 6]</code> est trié dans <code>estTrie</code> (→ false).`,
        extract: ['estTrie'],
        codeInitial: "let t = [4, 1, 6];\nlet estTrie = true;\n// vérifie si t est trié\n",
        solution: "let t = [4, 1, 6];\nlet estTrie = true;\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) estTrie = false;\n}",
        verifie: (v, code) => (v.estTrie === false && /\bfor\b/.test(code)) || "4 > 1 : le tableau n'est pas trié.",
        indice: "Parcours les voisins : si t[i] > t[i + 1], estTrie = false." }
    ],
    codeInitial: "// Le tableau est-il trié du plus petit au plus grand ?\n\nlet estTrie = true;\n",
    indice: "Boucle sur les index 0 à length - 2 : si valeurs[i] > valeurs[i + 1], alors estTrie = false;",
    solution: "let estTrie = true;\nfor (let i = 0; i < valeurs.length - 1; i++) {\n  if (valeurs[i] > valeurs[i + 1]) {\n    estTrie = false;\n  }\n}",
    requis: [
      { re: /\bfor\b/, msg: "Parcours le tableau avec une boucle !" },
      { re: /\bif\b/, msg: "Compare chaque paire de voisins avec un if !" }
    ],
    scenarios: [
      { label: "valeurs vaut [1, 3, 5] (trié)", env: { valeurs: [1, 3, 5], refuge: 4 },
        etang: etang(6, 1, 0, 0, [[0, 0], [4, 0, 'mouche']]) },
      { label: "valeurs vaut [2, 5, 4] (pas trié)", env: { valeurs: [2, 5, 4], refuge: 2 },
        etang: etang(4, 1, 0, 0, [[0, 0], [2, 0, 'mouche']]) }
    ],
    extract: ['estTrie'],
    after(v, sim, env){
      const attendu = env.valeurs.every((n, i) => i === 0 || env.valeurs[i - 1] <= n);
      if (v.estTrie !== attendu)
        return attendu
          ? "Ce tableau EST trié : estTrie devrait valoir true."
          : "Ce tableau n'est PAS trié : une paire de voisins est dans le mauvais ordre, estTrie devrait valoir false.";
      allerA(sim, env.refuge, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "Le verdict n'est pas encore correct.";
    },
    bravo(){ return "🎉 Comparer, échanger, trier, vérifier : les algorithmes de tri n'ont plus de secret ! 📊🐸"; }
  }
  ]
},
{
  id: 13, piste: 'algo', nom: "La récursivité", emoji: "🌀",
  description: "cas de base, factorielle, fibonacci",
  mascotte: grenouille("Pour avancer, la grenouille s'appelle elle-même… Attention au cas de base, sinon elle saute pour toujours !"),
  niveaux: [
  {
    titre: "Le cas de base",
    lecon: `📖 Une fonction <b>récursive</b> s'appelle elle-même pour répéter une action.
      Mais sans <b>cas de base</b> — la condition qui l'arrête — elle s'appelle à l'infini
      et tout s'écroule ! Toute fonction récursive commence donc par :
      <code>if (condition d'arrêt) { return; }</code>`,
    objectif: `La fonction <code>descendre(n)</code> saute puis s'appelle avec <code>n - 1</code>…
      mais <b>il manque le cas de base</b> ! Exécute le code pour voir, puis ajoute l'arrêt :
      si <code>n</code> vaut 0, on <code>return</code> sans sauter.`,
    decortiquer: [
      { titre: "Le cas de base arrête tout", code:
`function compte(n) {
  if (n === 0) return 0;   // CAS DE BASE : sans lui, appels infinis !
  return compte(n - 1);    // se rapproche du cas de base à chaque appel
}` }
    ],
    exos: [
      { type: 'predire', enonce: `Sans cas de base, une fonction récursive… ?`,
        options: ["renvoie 0", "s'appelle à l'infini et plante"], bonne: 1,
        explication: "Sans condition d'arrêt, elle ne cesse jamais de s'appeler : la pile déborde." },
      { type: 'completer', enonce: `Complète la valeur du <b>cas de base</b> pour s'arrêter (appels doit valoir 4).`,
        extract: ['appels'],
        codeInitial: "let appels = 0;\nfunction descendre(n) {\n  if (n === ___) return;\n  appels = appels + 1;\n  descendre(n - 1);\n}\ndescendre(4);",
        solution: "let appels = 0;\nfunction descendre(n) {\n  if (n === 0) return;\n  appels = appels + 1;\n  descendre(n - 1);\n}\ndescendre(4);",
        verifie: v => v.appels === 4 || "Le cas de base est n === 0 : descendre(4) fait alors 4 appels.",
        indice: "On s'arrête quand n vaut 0 : if (n === 0) return;" },
      { type: 'bug', enonce: `Il manque le <b>cas de base</b> : la fonction s'appelle sans fin. Ajoute-le.`,
        extract: ['appels'],
        codeInitial: "let appels = 0;\nfunction descendre(n) {\n  appels = appels + 1;\n  descendre(n - 1);\n}\ndescendre(4);",
        solution: "let appels = 0;\nfunction descendre(n) {\n  if (n === 0) return;\n  appels = appels + 1;\n  descendre(n - 1);\n}\ndescendre(4);",
        verifie: v => v.appels === 4 || "Ajoute if (n === 0) return; au début, sinon la récursion est infinie.",
        indice: "Commence la fonction par if (n === 0) return;" },
      { type: 'ecrire', enonce: `Écris <code>descendre(n)</code> (arrêt à 0, sinon +1 et <code>descendre(n - 1)</code>) et appelle <code>descendre(5)</code> (appels → 5).`,
        extract: ['appels'],
        codeInitial: "let appels = 0;\n// function descendre(n) { ... }\n// descendre(5);\n",
        solution: "let appels = 0;\nfunction descendre(n) {\n  if (n === 0) return;\n  appels = appels + 1;\n  descendre(n - 1);\n}\ndescendre(5);",
        verifie: (v, code) => (v.appels === 5 && /function/.test(code) && /descendre\s*\(\s*n\s*-\s*1/.test(code)) || "descendre(5) doit faire 5 appels avant de s'arrêter.",
        indice: "if (n === 0) return; sinon appels++ et descendre(n - 1)." }
    ],
    codeInitial: "// ⚠️ Il manque le cas de base : la fonction ne s'arrête JAMAIS.\n// Ajoute au début : si n vaut 0, return !\n\nfunction descendre(n) {\n  saute();\n  descendre(n - 1);\n}\n\ndescendre(4);\n",
    indice: "Au tout début de la fonction : if (n === 0) { return; }  — sans ça, elle s'appelle pour toujours !",
    solution: "function descendre(n) {\n  if (n === 0) {\n    return;\n  }\n  saute();\n  descendre(n - 1);\n}\n\ndescendre(4);",
    requis: [{ re: /function\s+descendre/, msg: "Garde la fonction descendre(n) !" }],
    etang: etang(6, 1, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0, 'mouche']]),
    api(sim){
      return { saute: () => allerA(sim, sim.frog.x + 1, sim.frog.y) };
    },
    check(sim){
      if (sim.frog.x === 4 && sim.mangees > 0) return true;
      return `La grenouille est sur la case ${sim.frog.x} au lieu de la case 4. descendre(4) doit faire exactement 4 sauts.`;
    }
  },
  {
    titre: "La factorielle",
    lecon: `📖 La récursivité brille quand un problème <b>se définit par lui-même</b>.
      La <b>factorielle</b> : <code>5! = 5 × 4 × 3 × 2 × 1</code>… autrement dit
      <code>n! = n × (n-1)!</code> avec le cas de base <code>1! = 1</code>.
      La définition mathématique EST déjà le code récursif !`,
    objectif: `Complète <code>factorielle(n)</code> : si <code>n ≤ 1</code> renvoie 1,
      sinon renvoie <code>n * factorielle(n - 1)</code>. La grenouille sautera sur la case <code>factorielle(3)</code>.`,
    decortiquer: [
      { titre: "Un problème défini par lui-même", code:
`function factorielle(n) {
  if (n <= 1) return 1;           // cas de base
  return n * factorielle(n - 1);  // n × (n-1)!
}
factorielle(4)   // 24` }
    ],
    exos: [
      { type: 'predire', enonce: `<code>factorielle(3)</code> = 3 × 2 × 1 vaut… ?`,
        options: ["6", "9", "3"], bonne: 0,
        explication: "3 × 2 × 1 = 6." },
      { type: 'completer', enonce: `Complète l'appel récursif sur un problème <b>plus petit</b>.`,
        extract: ['factorielle'],
        codeInitial: "function factorielle(n) {\n  if (n <= 1) return 1;\n  return n * factorielle(n ___ 1);\n}",
        solution: "function factorielle(n) {\n  if (n <= 1) return 1;\n  return n * factorielle(n - 1);\n}",
        verifie: v => (typeof v.factorielle === 'function' && v.factorielle(4) === 24) || "factorielle doit s'appeler avec n - 1.",
        indice: "factorielle(n - 1)." },
      { type: 'bug', enonce: `Le <b>cas de base renvoie 0</b>, ce qui annule tout le produit. Corrige.`,
        extract: ['factorielle'],
        codeInitial: "function factorielle(n) {\n  if (n <= 1) return 0;\n  return n * factorielle(n - 1);\n}",
        solution: "function factorielle(n) {\n  if (n <= 1) return 1;\n  return n * factorielle(n - 1);\n}",
        verifie: v => (typeof v.factorielle === 'function' && v.factorielle(3) === 6) || "Le cas de base doit renvoyer 1 (multiplier par 0 donne 0).",
        indice: "Le cas de base est return 1, pas 0." },
      { type: 'ecrire', enonce: `Écris <code>factorielle(n)</code> (cas de base <code>n ≤ 1</code> → 1, sinon <code>n * factorielle(n - 1)</code>).`,
        extract: ['factorielle'],
        codeInitial: "// function factorielle(n) { ... }\n",
        solution: "function factorielle(n) {\n  if (n <= 1) return 1;\n  return n * factorielle(n - 1);\n}",
        verifie: (v, code) => (typeof v.factorielle === 'function' && v.factorielle(3) === 6 && v.factorielle(5) === 120 && /function/.test(code)) || "factorielle(3) = 6 et factorielle(5) = 120.",
        indice: "if (n <= 1) return 1; return n * factorielle(n - 1);" }
    ],
    codeInitial: "function factorielle(n) {\n  if (n <= 1) {\n    return 1;\n  }\n  // renvoie n multiplié par factorielle(n - 1)\n  return 1;\n}\n",
    indice: "return n * factorielle(n - 1);  — la fonction s'appelle elle-même avec un problème plus petit.",
    solution: "function factorielle(n) {\n  if (n <= 1) {\n    return 1;\n  }\n  return n * factorielle(n - 1);\n}",
    requis: [
      { re: /function\s+factorielle/, msg: "Garde la fonction factorielle(n) !" },
      { re: /factorielle\s*\(\s*n\s*-\s*1\s*\)/, msg: "La fonction doit s'appeler elle-même : factorielle(n - 1)" }
    ],
    etang: etang(8, 1, 0, 0, [[0, 0], [6, 0, 'mouche']]),
    extract: ['factorielle'],
    after(v, sim){
      if (typeof v.factorielle !== 'function') return "Il faut une fonction nommée factorielle !";
      try {
        if (v.factorielle(1) !== 1) return "factorielle(1) devrait renvoyer 1 (le cas de base).";
        const r = v.factorielle(3);
        if (r !== 6) return `factorielle(3) devrait renvoyer 6 (3 × 2 × 1), mais renvoie ${r}.`;
        if (v.factorielle(5) !== 120) return "factorielle(5) devrait renvoyer 120. Vérifie la multiplication récursive !";
      } catch (e){ return traduireErreur(e); }
      allerA(sim, 6, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "factorielle(3) n'a pas mené la grenouille à la case 6.";
    }
  },
  {
    titre: "La somme récursive",
    lecon: `📖 Les tableaux aussi se pensent récursivement :
      la somme d'un tableau = <b>le premier élément + la somme du reste</b>.
      Le cas de base ? Un tableau <b>vide</b> a une somme de 0.
      <code>liste.slice(1)</code> donne le tableau sans son premier élément.`,
    objectif: `Complète <code>sommeListe(liste)</code> <b>sans boucle</b> :
      tableau vide → 0, sinon <code>liste[0]</code> + la somme récursive du reste (<code>liste.slice(1)</code>).`,
    decortiquer: [
      { titre: "Premier élément + somme du reste", code:
`function sommeListe(liste) {
  if (liste.length === 0) return 0;              // cas de base : vide → 0
  return liste[0] + sommeListe(liste.slice(1));  // premier + somme du reste
}
sommeListe([1, 2, 3])   // 6` }
    ],
    exos: [
      { type: 'predire', enonce: `La somme d'un tableau = le premier élément + … ?`,
        options: ["le dernier élément", "la somme du reste", "rien"], bonne: 1,
        explication: "On additionne le premier élément à la somme (récursive) de tout le reste." },
      { type: 'completer', enonce: `Complète pour prendre le tableau <b>sans son premier élément</b>.`,
        extract: ['sommeListe'],
        codeInitial: "function sommeListe(liste) {\n  if (liste.length === 0) return 0;\n  return liste[0] + sommeListe(liste.slice(___));\n}",
        solution: "function sommeListe(liste) {\n  if (liste.length === 0) return 0;\n  return liste[0] + sommeListe(liste.slice(1));\n}",
        verifie: v => (typeof v.sommeListe === 'function' && v.sommeListe([1, 2, 3]) === 6) || "slice(1) donne le tableau sans son premier élément.",
        indice: "liste.slice(1)." },
      { type: 'bug', enonce: `La fonction se rappelle sur le <b>même</b> tableau (jamais plus petit) : appels infinis. Corrige.`,
        extract: ['sommeListe'],
        codeInitial: "function sommeListe(liste) {\n  if (liste.length === 0) return 0;\n  return liste[0] + sommeListe(liste);\n}",
        solution: "function sommeListe(liste) {\n  if (liste.length === 0) return 0;\n  return liste[0] + sommeListe(liste.slice(1));\n}",
        verifie: v => (typeof v.sommeListe === 'function' && v.sommeListe([1, 2, 3]) === 6) || "Rétrécis le tableau à chaque appel : liste.slice(1).",
        indice: "Rappelle sur liste.slice(1), pas liste." },
      { type: 'ecrire', enonce: `Écris <code>sommeListe(liste)</code> récursive (vide → 0, sinon <code>liste[0]</code> + somme du reste).`,
        extract: ['sommeListe'],
        codeInitial: "// function sommeListe(liste) { ... }\n",
        solution: "function sommeListe(liste) {\n  if (liste.length === 0) return 0;\n  return liste[0] + sommeListe(liste.slice(1));\n}",
        verifie: (v, code) => (typeof v.sommeListe === 'function' && v.sommeListe([1, 2, 3]) === 6 && v.sommeListe([]) === 0 && /function/.test(code)) || "sommeListe([1,2,3]) = 6 et sommeListe([]) = 0.",
        indice: "if (liste.length === 0) return 0; return liste[0] + sommeListe(liste.slice(1));" }
    ],
    codeInitial: "function sommeListe(liste) {\n  if (liste.length === 0) {\n    return 0;\n  }\n  // renvoie le premier élément + sommeListe du reste : liste.slice(1)\n  return 0;\n}\n",
    indice: "return liste[0] + sommeListe(liste.slice(1));  — le problème rétrécit à chaque appel jusqu'au tableau vide.",
    solution: "function sommeListe(liste) {\n  if (liste.length === 0) {\n    return 0;\n  }\n  return liste[0] + sommeListe(liste.slice(1));\n}",
    requis: [
      { re: /function\s+sommeListe/, msg: "Garde la fonction sommeListe(liste) !" },
      { re: /\.slice\s*\(/, msg: "Rétrécis le tableau avec liste.slice(1) !" }
    ],
    etang: etang(8, 1, 0, 0, [[0, 0], [6, 0, 'mouche']]),
    extract: ['sommeListe'],
    after(v, sim){
      if (typeof v.sommeListe !== 'function') return "Il faut une fonction nommée sommeListe !";
      try {
        if (v.sommeListe([]) !== 0) return "sommeListe([]) devrait renvoyer 0 (le cas de base).";
        if (v.sommeListe([4]) !== 4) return "sommeListe([4]) devrait renvoyer 4.";
        const r = v.sommeListe([1, 2, 3]);
        if (r !== 6) return `sommeListe([1, 2, 3]) devrait renvoyer 6, mais renvoie ${r}.`;
      } catch (e){ return traduireErreur(e); }
      allerA(sim, 6, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "La somme récursive n'a pas mené la grenouille à la case 6.";
    }
  },
  {
    titre: "Fibonacci",
    lecon: `📖 La suite de <b>Fibonacci</b> : chaque nombre est la somme des deux précédents.
      0, 1, 1, 2, 3, 5, 8, 13… On la trouve dans les tournesols, les coquillages
      et les entretiens d'embauche 😄. Sa définition est doublement récursive :
      <code>fib(n) = fib(n-1) + fib(n-2)</code>, avec <code>fib(0) = 0</code> et <code>fib(1) = 1</code>.`,
    objectif: `Complète <code>fibonacci(n)</code> : si <code>n ≤ 1</code> renvoie <code>n</code>,
      sinon la somme des deux appels récursifs. La grenouille sautera sur la case <code>fibonacci(6)</code>.`,
    decortiquer: [
      { titre: "Doublement récursif", code:
`function fibonacci(n) {
  if (n <= 1) return n;                    // fib(0)=0, fib(1)=1
  return fibonacci(n - 1) + fibonacci(n - 2);  // somme des deux précédents
}
fibonacci(6)   // 8  (0, 1, 1, 2, 3, 5, 8)` }
    ],
    exos: [
      { type: 'predire', enonce: `Suite de Fibonacci : 0, 1, 1, 2, 3, 5, … le prochain est ?`,
        options: ["6", "8", "7"], bonne: 1,
        explication: "Chaque terme est la somme des deux précédents : 3 + 5 = 8." },
      { type: 'completer', enonce: `Complète le <b>second</b> appel récursif.`,
        extract: ['fibonacci'],
        codeInitial: "function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n ___ 2);\n}",
        solution: "function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}",
        verifie: v => (typeof v.fibonacci === 'function' && v.fibonacci(6) === 8) || "Le second appel est fibonacci(n - 2).",
        indice: "fibonacci(n - 2)." },
      { type: 'bug', enonce: `Il n'y a qu'<b>un seul</b> appel récursif : ce n'est pas Fibonacci. Corrige.`,
        extract: ['fibonacci'],
        codeInitial: "function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1);\n}",
        solution: "function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}",
        verifie: v => (typeof v.fibonacci === 'function' && v.fibonacci(6) === 8) || "Fibonacci additionne DEUX appels : fibonacci(n-1) + fibonacci(n-2).",
        indice: "Ajoute + fibonacci(n - 2)." },
      { type: 'ecrire', enonce: `Écris <code>fibonacci(n)</code> (n ≤ 1 → n, sinon <code>fibonacci(n-1) + fibonacci(n-2)</code>).`,
        extract: ['fibonacci'],
        codeInitial: "// function fibonacci(n) { ... }\n",
        solution: "function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}",
        verifie: (v, code) => (typeof v.fibonacci === 'function' && v.fibonacci(6) === 8 && v.fibonacci(7) === 13 && /function/.test(code)) || "fibonacci(6) = 8 et fibonacci(7) = 13.",
        indice: "if (n <= 1) return n; return fibonacci(n - 1) + fibonacci(n - 2);" }
    ],
    codeInitial: "function fibonacci(n) {\n  if (n <= 1) {\n    return n;\n  }\n  // renvoie fibonacci(n - 1) + fibonacci(n - 2)\n  return 0;\n}\n",
    indice: "return fibonacci(n - 1) + fibonacci(n - 2);  — DEUX appels récursifs, additionnés.",
    solution: "function fibonacci(n) {\n  if (n <= 1) {\n    return n;\n  }\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}",
    requis: [
      { re: /function\s+fibonacci/, msg: "Garde la fonction fibonacci(n) !" },
      { re: /n\s*-\s*1/, msg: "Il faut l'appel fibonacci(n - 1) !" },
      { re: /n\s*-\s*2/, msg: "Il faut aussi l'appel fibonacci(n - 2) !" }
    ],
    etang: etang(10, 1, 0, 0, [[0, 0], [8, 0, 'mouche']]),
    extract: ['fibonacci'],
    after(v, sim){
      if (typeof v.fibonacci !== 'function') return "Il faut une fonction nommée fibonacci !";
      try {
        if (v.fibonacci(1) !== 1) return "fibonacci(1) devrait renvoyer 1 (cas de base).";
        if (v.fibonacci(2) !== 1) return "fibonacci(2) devrait renvoyer 1 (0 + 1).";
        const r = v.fibonacci(6);
        if (r !== 8) return `fibonacci(6) devrait renvoyer 8 (la suite : 0, 1, 1, 2, 3, 5, 8), mais renvoie ${r}.`;
      } catch (e){ return traduireErreur(e); }
      allerA(sim, 8, 0);
    },
    check(sim){
      if (sim.mangees > 0) return true;
      return "fibonacci(6) n'a pas mené la grenouille à la case 8.";
    },
    bravo(){ return "🎉 Cas de base, appels récursifs, Fibonacci : la récursivité est domptée ! 🌀🐸"; }
  }
  ]
},
{
  id: 14, piste: 'algo', nom: "Parcours de grille", emoji: "🗺️",
  description: "boucles imbriquées, chemins, obstacles",
  mascotte: grenouille("Le grand final : parcourir tout l'étang ligne par ligne, éviter les rochers et attraper toutes les mouches !"),
  niveaux: [
  {
    titre: "Balayer toute la grille",
    lecon: `📖 Pour visiter <b>toutes les cases</b> d'une grille, on imbrique deux boucles :
      celle du dehors parcourt les <b>lignes</b> (y), celle du dedans les <b>colonnes</b> (x).
      <code>for (let y = 0; ...) { for (let x = 0; ...) { visiter(x, y); } }</code>
      La grille est balayée ligne par ligne, comme la lecture d'un livre. 📖`,
    objectif: `L'étang fait <b>3 × 3</b> cases, toutes couvertes de nénuphars — et de mouches !
      Avec deux boucles imbriquées et <code>sauteA(x, y)</code>, fais visiter toutes les cases à la grenouille.`,
    decortiquer: [
      { titre: "Balayer ligne par ligne", code:
`for (let y = 0; y < 3; y++) {     // lignes
  for (let x = 0; x < 3; x++) {   // colonnes
    // visiter(x, y)
  }
}
// 3 lignes × 3 colonnes = 9 cases` }
    ],
    exos: [
      { type: 'predire', enonce: `Pour visiter toutes les cases d'une grille, on imbrique… ?`,
        options: ["une seule boucle", "deux boucles"], bonne: 1,
        explication: "Une boucle pour les lignes, une pour les colonnes : deux boucles imbriquées." },
      { type: 'predire', enonce: `Une grille <b>3 × 3</b> a combien de cases ?`,
        options: ["3", "6", "9"], bonne: 2,
        explication: "3 lignes × 3 colonnes = 9 cases." },
      { type: 'completer', enonce: `Complète pour compter les cases balayées (→ 9).`,
        extract: ['visites'],
        codeInitial: "let visites = 0;\nfor (let y = 0; y < 3; y++) {\n  for (let x = 0; x < 3; x++) {\n    visites = visites ___ 1;\n  }\n}",
        solution: "let visites = 0;\nfor (let y = 0; y < 3; y++) {\n  for (let x = 0; x < 3; x++) {\n    visites = visites + 1;\n  }\n}",
        verifie: v => v.visites === 9 || "3 × 3 = 9 cases : visites = visites + 1.",
        indice: "Ajoute 1 à chaque case : visites = visites + 1." },
      { type: 'ecrire', enonce: `Balaye une grille <b>2 lignes × 4 colonnes</b> et compte les cases dans <code>visites</code> (→ 8).`,
        extract: ['visites'],
        codeInitial: "let visites = 0;\n// deux boucles imbriquées : 2 lignes, 4 colonnes\n",
        solution: "let visites = 0;\nfor (let y = 0; y < 2; y++) {\n  for (let x = 0; x < 4; x++) {\n    visites = visites + 1;\n  }\n}",
        verifie: (v, code) => (v.visites === 8 && /for[\s\S]*for/.test(code)) || "2 × 4 = 8 cases.",
        indice: "Boucle y de 0 à 2, x de 0 à 4, et +1 par case." }
    ],
    codeInitial: "// sauteA(x, y) saute sur la case (x, y).\n// Visite les 9 cases de la grille 3 x 3 !\n\nsauteA(1, 0);\n",
    indice: "for (let y = 0; y < 3; y++) { for (let x = 0; x < 3; x++) { sauteA(x, y); } }",
    solution: "for (let y = 0; y < 3; y++) {\n  for (let x = 0; x < 3; x++) {\n    sauteA(x, y);\n  }\n}",
    requis: [{ re: /for[\s\S]+for/, msg: "Il faut DEUX boucles imbriquées pour balayer une grille !" }],
    etang: etang(3, 3, 0, 0, [
      [0, 0], [1, 0, 'mouche'], [2, 0, 'mouche'],
      [0, 1, 'mouche'], [1, 1, 'mouche'], [2, 1, 'mouche'],
      [0, 2, 'mouche'], [1, 2, 'mouche'], [2, 2, 'mouche']
    ]),
    api(sim){
      return { sauteA: (x, y) => allerA(sim, x, y) };
    },
    check(sim){
      if (sim.mangees === 8) return true;
      return `${sim.mangees} mouche(s) sur 8 : certaines cases n'ont pas été visitées !`;
    }
  },
  {
    titre: "Le chemin en L",
    lecon: `📖 Pour aller d'un point A à un point B sur une grille, le chemin le plus simple
      est <b>en L</b> : d'abord tout le déplacement horizontal, puis tout le vertical.
      Le nombre de pas est <code>cible.x</code> fois à droite, puis <code>cible.y</code> fois en bas —
      c'est la « distance de Manhattan », comme les taxis à New York ! 🚕`,
    objectif: `L'objet <code>cible</code> donne la position de la mouche — elle change selon la situation !
      Avec deux boucles, avance de <code>cible.x</code> pas à <b>droite</b>, puis <code>cible.y</code> pas en <b>bas</b>.
      (Les nénuphars ne couvrent que le chemin en L : pas de raccourci !)`,
    decortiquer: [
      { titre: "D'abord l'horizontal, puis le vertical", code:
`for (let i = 0; i < cible.x; i++) { droite(); }  // tout l'horizontal
for (let i = 0; i < cible.y; i++) { bas(); }      // puis tout le vertical
// distance de Manhattan : cible.x + cible.y pas` }
    ],
    exos: [
      { type: 'predire', enonce: `Le chemin en L fait d'abord… ?`,
        options: ["tout l'horizontal, puis le vertical", "des diagonales"], bonne: 0,
        explication: "On avance à droite jusqu'à la bonne colonne, puis on descend : un « L »." },
      { type: 'completer', enonce: `Complète pour compter aussi les pas <b>verticaux</b> (attendu : 5).`,
        extract: ['pas'],
        codeInitial: "let cible = { x: 3, y: 2 };\nlet pas = 0;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;\nfor (let i = 0; i < cible.___; i++) pas = pas + 1;",
        solution: "let cible = { x: 3, y: 2 };\nlet pas = 0;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;\nfor (let i = 0; i < cible.y; i++) pas = pas + 1;",
        verifie: v => v.pas === 5 || "Le vertical, c'est cible.y : 3 + 2 = 5 pas.",
        indice: "La deuxième boucle va jusqu'à cible.y." },
      { type: 'bug', enonce: `Les deux boucles utilisent <code>cible.x</code> : le vertical est faux. Corrige.`,
        extract: ['pas'],
        codeInitial: "let cible = { x: 4, y: 2 };\nlet pas = 0;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;",
        solution: "let cible = { x: 4, y: 2 };\nlet pas = 0;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;\nfor (let i = 0; i < cible.y; i++) pas = pas + 1;",
        verifie: v => v.pas === 6 || "La 2e boucle doit aller jusqu'à cible.y : 4 + 2 = 6.",
        indice: "Deuxième boucle : i < cible.y." },
      { type: 'ecrire', enonce: `Compte les pas du chemin en L pour <code>cible = { x: 2, y: 3 }</code> dans <code>pas</code> (→ 5).`,
        extract: ['pas'],
        codeInitial: "let cible = { x: 2, y: 3 };\nlet pas = 0;\n// compte cible.x pas à droite, puis cible.y pas en bas\n",
        solution: "let cible = { x: 2, y: 3 };\nlet pas = 0;\nfor (let i = 0; i < cible.x; i++) pas = pas + 1;\nfor (let i = 0; i < cible.y; i++) pas = pas + 1;",
        verifie: (v, code) => (v.pas === 5 && /cible\.x/.test(code) && /cible\.y/.test(code)) || "2 (droite) + 3 (bas) = 5 pas.",
        indice: "Une boucle jusqu'à cible.x, une autre jusqu'à cible.y." }
    ],
    codeInitial: "// droite() et bas() avancent d'une case.\n// Va jusqu'à cible : d'abord TOUT l'horizontal, puis le vertical.\n\ndroite();\nbas();\n",
    indice: "for (let i = 0; i < cible.x; i++) { droite(); } puis la même chose avec cible.y et bas();",
    solution: "for (let i = 0; i < cible.x; i++) {\n  droite();\n}\nfor (let i = 0; i < cible.y; i++) {\n  bas();\n}",
    requis: [
      { re: /\bfor\b/, msg: "Utilise des boucles : le nombre de pas dépend de la cible !" },
      { re: /cible\s*\.\s*x/, msg: "Le nombre de pas à droite est cible.x !" },
      { re: /cible\s*\.\s*y/, msg: "Le nombre de pas en bas est cible.y !" }
    ],
    scenarios: [
      { label: "la cible est en (3, 2)", env: { cible: { x: 3, y: 2 } },
        etang: etang(5, 4, 0, 0, [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2, 'mouche']]) },
      { label: "la cible est en (2, 3)", env: { cible: { x: 2, y: 3 } },
        etang: etang(4, 5, 0, 0, [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3, 'mouche']]) }
    ],
    api(sim){
      return {
        droite: () => allerA(sim, sim.frog.x + 1, sim.frog.y),
        bas: () => allerA(sim, sim.frog.x, sim.frog.y + 1)
      };
    },
    check(sim, v, env){
      if (sim.frog.x === env.cible.x && sim.frog.y === env.cible.y && sim.mangees > 0) return true;
      return `La grenouille est en (${sim.frog.x},${sim.frog.y}), mais la cible est en (${env.cible.x},${env.cible.y}).`;
    }
  },
  {
    titre: "La collecte sélective",
    lecon: `📖 Parcourir, c'est bien ; <b>choisir où aller</b>, c'est mieux !
      On combine le parcours et la condition : à chaque case, on décide
      d'y aller <b>ou pas</b> selon ce qu'elle contient.
      Parcours + filtre = le cœur de la plupart des algorithmes de jeu. 🎮`,
    objectif: `Le tableau <code>cases</code> décrit la rangée : <code>"mouche"</code> ou <code>"serpent"</code> 🐍.
      Saute avec <code>sauteA(i)</code> <b>uniquement</b> sur les cases mouche — un serpent, et c'est fini !`,
    decortiquer: [
      { titre: "Parcours + condition", code:
`for (let i = 0; i < cases.length; i++) {
  if (cases[i] === "mouche") {   // on n'y va QUE si c'est une mouche
    sauteA(i);
  }
}` }
    ],
    exos: [
      { type: 'predire', enonce: `La collecte sélective, c'est un parcours + … ?`,
        options: ["une condition", "une deuxième grille"], bonne: 0,
        explication: "On parcourt tout, mais on n'agit que sur les cases qui remplissent une condition." },
      { type: 'completer', enonce: `Complète pour ne compter que les <b>"mouche"</b> (→ 3).`,
        extract: ['prises'],
        codeInitial: "let cases = [\"mouche\", \"serpent\", \"mouche\", \"serpent\", \"mouche\"];\nlet prises = 0;\nfor (let i = 0; i < cases.length; i++) {\n  if (cases[i] === ___) prises = prises + 1;\n}",
        solution: "let cases = [\"mouche\", \"serpent\", \"mouche\", \"serpent\", \"mouche\"];\nlet prises = 0;\nfor (let i = 0; i < cases.length; i++) {\n  if (cases[i] === \"mouche\") prises = prises + 1;\n}",
        verifie: v => v.prises === 3 || "Ne compte que les \"mouche\" : il y en a 3.",
        indice: "if (cases[i] === \"mouche\")." },
      { type: 'bug', enonce: `Sans condition, le code compte <b>tout</b>, serpents compris. Ajoute le filtre.`,
        extract: ['prises'],
        codeInitial: "let cases = [\"mouche\", \"serpent\", \"mouche\"];\nlet prises = 0;\nfor (let i = 0; i < cases.length; i++) {\n  prises = prises + 1;\n}",
        solution: "let cases = [\"mouche\", \"serpent\", \"mouche\"];\nlet prises = 0;\nfor (let i = 0; i < cases.length; i++) {\n  if (cases[i] === \"mouche\") prises = prises + 1;\n}",
        verifie: v => v.prises === 2 || "N'incrémente que si cases[i] === \"mouche\" : il y en a 2.",
        indice: "Entoure l'incrément d'un if (cases[i] === \"mouche\")." },
      { type: 'ecrire', enonce: `Compte seulement les <b>"or"</b> de <code>["or", "pierre", "or", "or"]</code> dans <code>prises</code> (→ 3).`,
        extract: ['prises'],
        codeInitial: "let cases = [\"or\", \"pierre\", \"or\", \"or\"];\nlet prises = 0;\n// compte seulement les \"or\"\n",
        solution: "let cases = [\"or\", \"pierre\", \"or\", \"or\"];\nlet prises = 0;\nfor (let i = 0; i < cases.length; i++) {\n  if (cases[i] === \"or\") prises = prises + 1;\n}",
        verifie: (v, code) => (v.prises === 3 && /\bif\b/.test(code)) || "Il y a trois \"or\".",
        indice: "Parcours le tableau et fais +1 quand cases[i] === \"or\"." }
    ],
    codeInitial: "// ⚠️ Ce code visite TOUTES les cases... même les serpents !\n// Ajoute la condition qui saute seulement sur les mouches.\n\nfor (let i = 1; i < cases.length; i++) {\n  sauteA(i);\n}\n",
    indice: "Dans la boucle : if (cases[i] === \"mouche\") { sauteA(i); }  — on ne saute que si c'est une mouche.",
    solution: "for (let i = 1; i < cases.length; i++) {\n  if (cases[i] === \"mouche\") {\n    sauteA(i);\n  }\n}",
    requis: [{ re: /\bfor\b/, msg: "Garde la boucle qui parcourt les cases !" }],
    scenarios: [
      { label: "serpents en 2 et 4", env: { cases: ["depart", "mouche", "serpent", "mouche", "serpent", "mouche"] },
        etang: etang(7, 1, 0, 0, [[0, 0], [1, 0, 'mouche'], [2, 0, 'serpent'], [3, 0, 'mouche'], [4, 0, 'serpent'], [5, 0, 'mouche']]) },
      { label: "serpent en 1", env: { cases: ["depart", "serpent", "mouche", "mouche"] },
        etang: etang(5, 1, 0, 0, [[0, 0], [1, 0, 'serpent'], [2, 0, 'mouche'], [3, 0, 'mouche']]) }
    ],
    api(sim){
      return { sauteA: x => allerA(sim, x, 0) };
    },
    check(sim, v, env){
      const attendu = env.cases.filter(c => c === "mouche").length;
      if (sim.mangees === attendu) return true;
      return `${sim.mangees} mouche(s) sur ${attendu} : visite toutes les cases mouche, et seulement elles !`;
    }
  },
  {
    titre: "Le grand parcours final",
    lecon: `📖 Le boss final réunit TOUT : deux boucles pour balayer la grille,
      une condition pour éviter les obstacles, et la grille elle-même dans un
      tableau de tableaux : <code>grille[y][x]</code> donne le contenu de la case (x, y).
      C'est exactement ainsi que fonctionnent les vrais jeux vidéo ! 🕹️`,
    objectif: `La grille 3 × 3 contient des <code>"mouche"</code> et des <code>"rocher"</code> 🪨.
      Balaye-la avec deux boucles, lis <code>grille[y][x]</code>, et saute <b>seulement</b> sur les mouches.
      Attrape les 6 mouches sans te cogner !`,
    decortiquer: [
      { titre: "Balayer une grille 2D avec condition", code:
`for (let y = 0; y < grille.length; y++) {
  for (let x = 0; x < grille[y].length; x++) {
    if (grille[y][x] === "mouche") { /* sauteA(x, y) */ }
  }
}
// grille[y][x] = contenu de la case (x, y)` }
    ],
    exos: [
      { type: 'predire', enonce: `Dans une grille (tableau de tableaux), la case (x, y) se lit… ?`,
        options: ["grille[x][y]", "grille[y][x]", "grille[x + y]"], bonne: 1,
        explication: "On indexe d'abord la ligne (y), puis la colonne (x) : grille[y][x]." },
      { type: 'completer', enonce: `Complète pour compter les <b>"mouche"</b> de la grille (→ 3).`,
        extract: ['prises'],
        codeInitial: "let grille = [[\"mouche\", \"rocher\"], [\"mouche\", \"mouche\"]];\nlet prises = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === \"mouche\") prises = prises ___ 1;\n  }\n}",
        solution: "let grille = [[\"mouche\", \"rocher\"], [\"mouche\", \"mouche\"]];\nlet prises = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === \"mouche\") prises = prises + 1;\n  }\n}",
        verifie: v => v.prises === 3 || "Il y a 3 mouches : prises = prises + 1.",
        indice: "Ajoute 1 : prises = prises + 1." },
      { type: 'bug', enonce: `Les index sont <b>inversés</b> (<code>grille[x][y]</code>) : ça sort de la grille. Corrige.`,
        extract: ['prises'],
        codeInitial: "let grille = [[\"mouche\", \"mouche\", \"mouche\"], [\"rocher\", \"mouche\", \"rocher\"]];\nlet prises = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[x][y] === \"mouche\") prises = prises + 1;\n  }\n}",
        solution: "let grille = [[\"mouche\", \"mouche\", \"mouche\"], [\"rocher\", \"mouche\", \"rocher\"]];\nlet prises = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === \"mouche\") prises = prises + 1;\n  }\n}",
        verifie: v => v.prises === 4 || "Lis grille[y][x] (ligne d'abord) : il y a 4 mouches.",
        indice: "Remets les index dans l'ordre : grille[y][x]." },
      { type: 'ecrire', enonce: `Balaye la grille et compte les <b>"mouche"</b> dans <code>prises</code> (→ 4).`,
        extract: ['prises'],
        codeInitial: "let grille = [[\"mouche\", \"rocher\"], [\"rocher\", \"mouche\"], [\"mouche\", \"mouche\"]];\nlet prises = 0;\n// balaye la grille (grille[y][x]) et compte les \"mouche\"\n",
        solution: "let grille = [[\"mouche\", \"rocher\"], [\"rocher\", \"mouche\"], [\"mouche\", \"mouche\"]];\nlet prises = 0;\nfor (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === \"mouche\") prises = prises + 1;\n  }\n}",
        verifie: (v, code) => (v.prises === 4 && /for[\s\S]*for/.test(code) && /grille\[y\]\[x\]/.test(code)) || "Il y a 4 mouches dans la grille.",
        indice: "Deux boucles imbriquées, et if (grille[y][x] === \"mouche\")." }
    ],
    codeInitial: "// grille[y][x] contient \"depart\", \"mouche\" ou \"rocher\".\n// Balaye toute la grille et saute seulement sur les mouches !\n\nsauteA(1, 0);\n",
    indice: "Deux boucles (y puis x), et dans le cœur : if (grille[y][x] === \"mouche\") { sauteA(x, y); }",
    solution: "for (let y = 0; y < grille.length; y++) {\n  for (let x = 0; x < grille[y].length; x++) {\n    if (grille[y][x] === \"mouche\") {\n      sauteA(x, y);\n    }\n  }\n}",
    requis: [
      { re: /for[\s\S]+for/, msg: "Il faut deux boucles imbriquées pour balayer la grille !" },
      { re: /grille\s*\[/, msg: "Lis le contenu des cases avec grille[y][x] !" }
    ],
    scenarios: [
      { label: "rochers en (2,0) et (1,1)", env: { grille: [
          ["depart", "mouche", "rocher"],
          ["mouche", "rocher", "mouche"],
          ["mouche", "mouche", "mouche"]
        ] },
        etang: etang(3, 3, 0, 0, [
          [0, 0], [1, 0, 'mouche'],
          [0, 1, 'mouche'], [2, 1, 'mouche'],
          [0, 2, 'mouche'], [1, 2, 'mouche'], [2, 2, 'mouche']
        ], [[2, 0, 'rocher'], [1, 1, 'rocher']]) }
    ],
    api(sim){
      return { sauteA: (x, y) => allerA(sim, x, y) };
    },
    check(sim, v, env){
      const attendu = env.grille.flat().filter(c => c === "mouche").length;
      if (sim.cogne) return "Bonk ! La grenouille a foncé dans un rocher. Vérifie la condition avant de sauter !";
      if (sim.mangees === attendu) return true;
      return `${sim.mangees} mouche(s) sur ${attendu} : certaines mouches attendent encore !`;
    },
    bravo(){ return "🏆 <b>Piste Algo terminée !</b> Séquences, accumulateurs, recherche, tri, récursivité, parcours… tu es officiellement un algorithmicien. Bravo, champion ! 🐸👑"; }
  }
  ]
}
];

// ---------- Mode défi ⚡ : seuil de lignes par niveau ----------
// Sur un niveau déjà réussi, on propose de le refaire en un nombre de
// lignes « utiles » (ni vides, ni commentaires) ≤ defiLignes. Le seuil
// dérive de la solution officielle : réussir aussi concis que la
// référence, mais SANS avoir vu la solution (cf. Level.jsx). On ne pose
// un défi que là où la concision est un vrai choix — solutions d'au
// moins 3 lignes ; en dessous, tout code correct le remplirait, ce ne
// serait pas un défi. Un defiLignes déjà présent à la main est respecté.
MONDES.forEach(m => m.niveaux.forEach(niv => {
  if (niv.defiLignes == null && typeof niv.solution === 'string'){
    const n = compterLignes(niv.solution);
    if (n >= 3) niv.defiLignes = n;
  }
}));

// Thème complet d'un monde : sa mascotte par-dessus le thème par défaut
// du moteur (messages de chute, serpent, hors-limites…).
export function themeDuMonde(monde){
  return { ...THEME_DEFAUT, ...(monde.mascotte || {}) };
}

// ---------- Aides de navigation / progression ----------

export const TOTAL_NIVEAUX = MONDES.reduce((n, m) => n + m.niveaux.length, 0);

export function cleNiveau(mondeIdx, niveauIdx){
  return MONDES[mondeIdx].id + '-' + (niveauIdx + 1);
}

export function mondesDePiste(piste){
  return MONDES.filter(m => m.piste === piste);
}

// Numéro du monde à l'intérieur de sa piste (affiché à l'écran).
export function numeroDuMonde(monde){
  return mondesDePiste(monde.piste).indexOf(monde) + 1;
}

export function nomPiste(id){
  const p = PISTES.find(p => p.id === id);
  return p ? p.nom : id;
}

// Liste plate des niveaux jouables, dans l'ordre de progression.
// Avec `piste`, seule cette piste est listée (la progression de chaque
// piste est indépendante de l'autre).
export function listeNiveaux(piste){
  const liste = [];
  MONDES.forEach((m, mondeIdx) => {
    if (m.verrouille) return;
    if (piste && m.piste !== piste) return;
    m.niveaux.forEach((_, niveauIdx) =>
      liste.push({ mondeIdx, niveauIdx, cle: cleNiveau(mondeIdx, niveauIdx) }));
  });
  return liste;
}

export function premierNiveauDePiste(piste){
  return listeNiveaux(piste)[0] || null;
}

// Un niveau est jouable s'il est le premier de son monde (chaque monde
// s'ouvre d'emblée), déjà réussi, ou si le niveau précédent du même monde
// a été réussi. La progression reste linéaire À L'INTÉRIEUR d'un monde.
export function estDebloque(mondeIdx, niveauIdx, faits){
  const monde = MONDES[mondeIdx];
  if (!monde || monde.verrouille) return false;
  if (niveauIdx < 0 || niveauIdx >= monde.niveaux.length) return false;
  if (niveauIdx === 0) return true;
  if (faits.has(cleNiveau(mondeIdx, niveauIdx))) return true;
  return faits.has(cleNiveau(mondeIdx, niveauIdx - 1));
}

// Badge 🎯 « entraînement parfait » : gagné quand TOUS les micro-exercices
// d'un niveau enrichi ont été réussis du premier coup. `exosNiveau` est le
// sous-objet de sauvegarde exos[cle] ({ [index]: { premierCoup } }).
// Récompense additive : n'affecte pas la formule d'étoiles du puzzle.
export function badgeExos(niveau, exosNiveau){
  if (!Array.isArray(niveau.exos) || niveau.exos.length === 0) return false;
  const faits = exosNiveau || {};
  return niveau.exos.every((_, i) => faits[i] && faits[i].premierCoup);
}

// Niveau suivant à l'intérieur de la même piste (null en fin de piste).
export function prochainNiveau(mondeIdx, niveauIdx){
  const liste = listeNiveaux(MONDES[mondeIdx].piste);
  const idx = liste.findIndex(e => e.mondeIdx === mondeIdx && e.niveauIdx === niveauIdx);
  return idx >= 0 ? liste[idx + 1] || null : null;
}

// Vrai quand TOUS les niveaux d'une piste sont réussis (clés dans `faits`).
// Sert à déclencher l'écran de victoire finale de la piste JS.
export function pisteTerminee(piste, faits){
  const liste = listeNiveaux(piste);
  return liste.length > 0 && liste.every(n => faits.has(n.cle));
}
