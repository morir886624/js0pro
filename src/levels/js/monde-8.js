// Monde 8 (piste js). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA } from '../_helpers.js';

export default {
  id: 8,
  piste: 'js',
  nom: 'Avancé',
  emoji: '🚀',
  description: 'classes, héritage, closures, promesses, async/await, chaînes, try/catch',
  mascotte: {
    emoji: '🐉',
    nom: "le dragon d'eau",
    verbe: 'fonce()',
    butin: '💎',
    pouvoir:
      "Le boss final ! Avec les classes, crée tes propres créatures ; avec les promesses et async/await, dompte ses attaques qui se chargent avec délai. Collecte les gemmes 💎 de l'étang !",
    bulleMiam: 'Une gemme ! 💎',
    msgHorsLimites: "😱 Le dragon a foncé hors de l'étang ! Vérifie tes valeurs.",
    msgChute: x =>
      `🌊 Le dragon a plongé dans les abysses (case ${x}) ! Il ne peut émerger que sur les nénuphars géants.`,
  },
  niveaux: [
    {
      titre: 'Les classes',
      lecon: `📖 Une <b>classe</b> est un moule à objets :
      <code>class Animal { constructor(nom) { this.nom = nom; } }</code>
      <code>const a = new Animal("Léo");</code> fabrique un objet grâce au <b>constructeur</b>.
      Les méthodes s'écrivent directement dans la classe, sans le mot function.`,
      objectif: `Crée ta propre créature ! Complète la classe <code>Dragon</code> : ajoute la méthode <code>fonce(n)</code>
      qui ajoute n à <code>this.position</code>. Après <code>vague.fonce(4)</code>, direction la gemme 💎 de la case 4 !`,
      decortiquer: [
        {
          titre: 'Un moule à objets',
          code: `class Animal {
  constructor(nom) { this.nom = nom; }   // appelé par new
  crier() { return this.nom + " crie"; } // méthode (sans le mot function)
}
const a = new Animal("Léo");   // a.nom vaut "Léo"`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `On fabrique un objet à partir d'une classe avec le mot-clé… ?`,
          options: ['make', 'new', 'class'],
          bonne: 1,
          explication: 'new Classe(...) appelle le constructeur et fabrique un nouvel objet.',
        },
        {
          type: 'completer',
          enonce: `Complète le constructeur pour enregistrer le <code>nom</code>.`,
          extract: ['c'],
          codeInitial:
            'class Chat {\n  constructor(nom) {\n    this.___ = nom;\n  }\n}\nconst c = new Chat("Félix");',
          solution:
            'class Chat {\n  constructor(nom) {\n    this.nom = nom;\n  }\n}\nconst c = new Chat("Félix");',
          verifie: v => (v.c && v.c.nom === 'Félix') || 'Range le paramètre dans this.nom.',
          indice: 'this.nom = nom;',
        },
        {
          type: 'bug',
          enonce: `Le joueur a oublié <code>new</code> : appeler la classe directement plante. Corrige.`,
          extract: ['c'],
          codeInitial:
            'class Chat {\n  constructor(nom) { this.nom = nom; }\n}\nconst c = Chat("Félix");',
          solution:
            'class Chat {\n  constructor(nom) { this.nom = nom; }\n}\nconst c = new Chat("Félix");',
          verifie: v => (v.c && v.c.nom === 'Félix') || "Fabrique l'objet avec new Chat(...).",
          indice: 'Ajoute new : const c = new Chat("Félix");',
        },
        {
          type: 'ecrire',
          enonce: `Crée une classe <code>Point</code> dont le constructeur range <code>x</code> dans <code>this.x</code>, puis <code>const p = new Point(7)</code>.`,
          extract: ['p'],
          codeInitial: '// class Point { ... }\n// const p = new Point(7);\n',
          solution: 'class Point {\n  constructor(x) { this.x = x; }\n}\nconst p = new Point(7);',
          verifie: (v, code) =>
            (v.p && v.p.x === 7 && /class/.test(code) && /new/.test(code)) || 'p.x doit valoir 7.',
          indice: 'class Point { constructor(x) { this.x = x; } } puis const p = new Point(7);',
        },
      ],
      codeInitial:
        '// Ajoute la méthode fonce(n) : elle ajoute n à this.position.\n\nclass Dragon {\n  constructor(nom) {\n    this.nom = nom;\n    this.position = 0;\n  }\n}\n\nconst vague = new Dragon("Vague");\nvague.fonce(4);\n',
      indice:
        'Dans la classe, après le constructeur :  fonce(n) { this.position = this.position + n; }',
      solution:
        'class Dragon {\n  constructor(nom) {\n    this.nom = nom;\n    this.position = 0;\n  }\n  fonce(n) {\n    this.position = this.position + n;\n  }\n}\n\nconst vague = new Dragon("Vague");\nvague.fonce(4);',
      requis: [
        { re: /class\s+Dragon/, msg: 'Garde la classe Dragon !' },
        { re: /new\s+Dragon/, msg: 'Crée la créature avec new Dragon(...) !' },
      ],
      etang: etang(6, 1, 0, 0, [
        [0, 0],
        [4, 0, 'mouche'],
      ]),
      extract: ['vague'],
      after(v, sim) {
        if (!v.vague || typeof v.vague !== 'object')
          return 'vague doit être un objet créé avec new Dragon(...).';
        if (v.vague.position !== 4)
          return `Après fonce(4), la position de vague devrait être 4, mais elle vaut ${v.vague.position}.`;
        allerA(sim, v.vague.position, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le dragon n'a pas atteint la gemme de la case 4.";
      },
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
        {
          titre: 'Hériter et redéfinir',
          code: `class Animal { son() { return "..."; } }
class Chien extends Animal {   // hérite de Animal
  son() { return "Wouf"; }     // redéfinit la méthode
}
new Chien().son()   // "Wouf"`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Pour faire hériter une classe d'une autre, on utilise… ?`,
          options: ['inherits', 'extends', 'super'],
          bonne: 1,
          explication:
            'class Fille extends Mere { } fait hériter Fille de tout ce que possède Mere.',
        },
        {
          type: 'completer',
          enonce: `Complète le mot-clé pour hériter de <code>Animal</code>.`,
          extract: ['mot'],
          codeInitial:
            'class Animal {\n  parler() { return "..."; }\n}\nclass Chien ___ Animal {\n  parler() { return "Wouf"; }\n}\nlet mot = new Chien().parler();',
          solution:
            'class Animal {\n  parler() { return "..."; }\n}\nclass Chien extends Animal {\n  parler() { return "Wouf"; }\n}\nlet mot = new Chien().parler();',
          verifie: (v, code) =>
            (v.mot === 'Wouf' && /extends/.test(code)) || 'Fais hériter avec extends.',
          indice: 'class Chien extends Animal { ... }',
        },
        {
          type: 'bug',
          enonce: `La sous-classe n'hérite pas : la méthode <code>salut</code> est introuvable. Corrige.`,
          extract: ['r'],
          codeInitial:
            'class Base {\n  salut() { return "hey"; }\n}\nclass Sous {\n}\nlet r = new Sous().salut();',
          solution:
            'class Base {\n  salut() { return "hey"; }\n}\nclass Sous extends Base {\n}\nlet r = new Sous().salut();',
          verifie: v => v.r === 'hey' || "Sans extends, Sous n'a pas la méthode salut de Base.",
          indice: 'class Sous extends Base { }',
        },
        {
          type: 'ecrire',
          enonce: `Crée <code>Amelioree</code> qui hérite de <code>Base</code> et redéfinit <code>valeur()</code> pour renvoyer <b>10</b>.`,
          extract: ['n'],
          codeInitial:
            'class Base {\n  valeur() { return 5; }\n}\n// class Amelioree extends Base { valeur() ... }\nlet n = new Amelioree().valeur();',
          solution:
            'class Base {\n  valeur() { return 5; }\n}\nclass Amelioree extends Base {\n  valeur() { return 10; }\n}\nlet n = new Amelioree().valeur();',
          verifie: (v, code) =>
            (v.n === 10 && /extends/.test(code)) ||
            'Amelioree doit hériter de Base et renvoyer 10.',
          indice: 'class Amelioree extends Base { valeur() { return 10; } }',
        },
      ],
      codeInitial:
        'class Dragon {\n  constructor(nom) {\n    this.nom = nom;\n    this.position = 0;\n  }\n  fonce(n) {\n    this.position = this.position + n;\n  }\n}\n\n// Crée ici DragonCeleste : il hérite de Dragon\n// et sa méthode fonce(n) avance de n * 2.\n\nconst eclair = new DragonCeleste("Eclair");\neclair.fonce(3);\n',
      indice:
        'class DragonCeleste extends Dragon { fonce(n) { this.position = this.position + n * 2; } }',
      solution:
        'class Dragon {\n  constructor(nom) {\n    this.nom = nom;\n    this.position = 0;\n  }\n  fonce(n) {\n    this.position = this.position + n;\n  }\n}\n\nclass DragonCeleste extends Dragon {\n  fonce(n) {\n    this.position = this.position + n * 2;\n  }\n}\n\nconst eclair = new DragonCeleste("Eclair");\neclair.fonce(3);',
      requis: [
        {
          re: /extends\s+Dragon/,
          msg: 'Fais hériter ta classe : class DragonCeleste extends Dragon { ... }',
        },
      ],
      etang: etang(8, 1, 0, 0, [
        [0, 0],
        [6, 0, 'mouche'],
      ]),
      extract: ['eclair'],
      after(v, sim) {
        if (!v.eclair || typeof v.eclair !== 'object')
          return 'eclair doit être un objet créé avec new DragonCeleste(...).';
        if (v.eclair.nom !== 'Eclair')
          return 'Le constructeur hérité doit toujours enregistrer le nom !';
        if (v.eclair.position !== 6)
          return `Après fonce(3), la position d'eclair devrait être 6 (3 * 2), mais elle vaut ${v.eclair.position}.`;
        allerA(sim, v.eclair.position, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le dragon céleste n'a pas atteint la gemme de la case 6.";
      },
    },
    {
      titre: 'Les closures',
      lecon: `📖 Une fonction peut en <b>renvoyer une autre</b> — et la fonction renvoyée
      <b>se souvient</b> des variables qui l'entouraient : c'est une <b>closure</b>.
      <code>function creerAjout(n) { return function(x) { return x + n; }; }</code>
      <code>const ajoute5 = creerAjout(5);</code> → <code>ajoute5(2)</code> vaut 7 : le <code>n</code> est mémorisé !`,
      objectif: `Complète <code>creerSort(puissance)</code> : il doit <b>renvoyer une fonction</b>
      qui, une fois appelée, fait <code>fonce(puissance)</code>. Deux sorts de puissances 2 et 3
      mèneront le dragon à la gemme 💎 de la case 5.`,
      decortiquer: [
        {
          titre: 'Une fonction qui se souvient',
          code: `function creerAjout(n) {
  return function(x) { return x + n; };  // se souvient de n
}
const ajoute5 = creerAjout(5);
ajoute5(2)   // 7  (le n = 5 est mémorisé)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Avec <code>creerAjout(n) { return x => x + n; }</code>, que vaut <code>creerAjout(5)(2)</code> ?`,
          options: ['2', '5', '7'],
          bonne: 2,
          explication:
            'creerAjout(5) renvoie une fonction qui se souvient de n = 5 ; appelée avec 2, elle rend 7.',
        },
        {
          type: 'completer',
          enonce: `Complète l'opérateur de la fonction renvoyée (triple(4) doit valoir 12).`,
          extract: ['r'],
          codeInitial:
            'function multiplieur(facteur) {\n  return function(x) { return x ___ facteur; };\n}\nconst triple = multiplieur(3);\nlet r = triple(4);',
          solution:
            'function multiplieur(facteur) {\n  return function(x) { return x * facteur; };\n}\nconst triple = multiplieur(3);\nlet r = triple(4);',
          verifie: v => v.r === 12 || 'La fonction renvoyée multiplie x par facteur : x * facteur.',
          indice: 'Multiplie : return x * facteur;',
        },
        {
          type: 'bug',
          enonce: `<code>creerAjout</code> renvoie un nombre au lieu d'une fonction : impossible de l'appeler. Corrige.`,
          extract: ['r'],
          codeInitial:
            'function creerAjout(n) {\n  return n;\n}\nconst ajoute5 = creerAjout(5);\nlet r = ajoute5(2);',
          solution:
            'function creerAjout(n) {\n  return function(x) { return x + n; };\n}\nconst ajoute5 = creerAjout(5);\nlet r = ajoute5(2);',
          verifie: v => v.r === 7 || 'creerAjout doit RENVOYER une fonction, pas n directement.',
          indice: 'return function(x) { return x + n; };',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>creerSalut(prefixe)</code> qui renvoie une fonction : <code>creerSalut("Salut ")("Zoe")</code> vaut <b>"Salut Zoe"</b>.`,
          extract: ['m'],
          codeInitial:
            '// function creerSalut(prefixe) { return ... }\nconst bonjour = creerSalut("Salut ");\nlet m = bonjour("Zoe");',
          solution:
            'function creerSalut(prefixe) {\n  return function(nom) { return prefixe + nom; };\n}\nconst bonjour = creerSalut("Salut ");\nlet m = bonjour("Zoe");',
          verifie: (v, code) =>
            (v.m === 'Salut Zoe' && /return/.test(code)) ||
            'La fonction renvoyée doit combiner prefixe + nom.',
          indice: 'return function(nom) { return prefixe + nom; };',
        },
      ],
      codeInitial:
        '// creerSort(n) doit RENVOYER une fonction qui se souvient de n.\n// Une fois appelée, cette fonction avance le dragon de n cases.\n\nfunction creerSort(puissance) {\n  // renvoie ici une fonction qui appelle fonce avec puissance\n}\n\nconst eclair = creerSort(2);\nconst vague = creerSort(3);\neclair();\nvague();\n',
      indice:
        'Dans creerSort : return function() { fonce(puissance); };  — la fonction renvoyée se souvient de puissance.',
      solution:
        'function creerSort(puissance) {\n  return function() {\n    fonce(puissance);\n  };\n}\n\nconst eclair = creerSort(2);\nconst vague = creerSort(3);\neclair();\nvague();',
      requis: [
        {
          re: /return\s+function/,
          msg: 'creerSort doit RENVOYER une fonction : return function() { ... }',
        },
        { re: /fonce\s*\(/, msg: 'La fonction renvoyée doit appeler fonce(puissance) !' },
      ],
      etang: etang(7, 1, 0, 0, [
        [0, 0],
        [2, 0],
        [5, 0, 'mouche'],
      ]),
      api(sim) {
        return { fonce: n => allerA(sim, sim.frog.x + n, 0) };
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return `Le dragon est sur la case ${sim.frog.x}, mais la gemme est sur la case 5. Chaque sort doit se souvenir de sa puissance !`;
      },
    },
    {
      titre: 'Les promesses',
      lecon: `📖 Certaines valeurs n'arrivent <b>pas tout de suite</b> : c'est une <b>promesse</b> (Promise).
      Impossible de l'utiliser comme un nombre ! On branche la suite avec <code>.then</code> :
      <code>promesse.then(valeur =&gt; { ... });</code>
      — « QUAND la valeur arrivera, fais ceci avec elle ».`,
      objectif: `Le souffle du dragon met du temps à se charger : <code>chargerSouffle()</code> renvoie
      une <b>promesse</b> de puissance, pas un nombre ! Branche <code>.then</code> sur la promesse,
      et appelle <code>fonceA(...)</code> avec la puissance une fois qu'elle est arrivée.`,
      decortiquer: [
        {
          titre: 'Une valeur qui arrive plus tard',
          code: `promesse.then(valeur => {
  // s'exécute QUAND la valeur arrive
});
// une promesse n'est pas un nombre : impossible de l'utiliser directement`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Une promesse donne sa valeur… ?`,
          options: ['tout de suite, comme un nombre', 'plus tard (dans un .then ou avec await)'],
          bonne: 1,
          explication:
            "La valeur n'est pas encore là : on la récupère dans un .then, ou plus tard avec await.",
        },
        {
          type: 'predire',
          enonce: `<code>.then(v => { ... })</code> sert à… ?`,
          options: ['exécuter du code quand la valeur arrive', 'annuler la promesse'],
          bonne: 0,
          explication:
            '.then branche la suite : « quand la valeur sera prête, fais ceci avec elle ».',
        },
        {
          type: 'completer',
          enonce: `Complète la méthode pour récupérer la valeur de la promesse (r doit valoir 5).`,
          extract: ['r'],
          codeInitial: 'let r = 0;\nawait Promise.resolve(5).___(v => { r = v; });',
          solution: 'let r = 0;\nawait Promise.resolve(5).then(v => { r = v; });',
          verifie: (v, code) =>
            (v.r === 5 && /\.then/.test(code)) || 'Récupère la valeur avec .then.',
          indice: 'Promise.resolve(5).then(v => { r = v; }).',
        },
        {
          type: 'bug',
          enonce: `Sans <code>await</code>, l'extraction a lieu <b>avant</b> l'arrivée de la valeur : r reste 0. Corrige.`,
          extract: ['r'],
          codeInitial: 'let r = 0;\nPromise.resolve(9).then(v => { r = v; });',
          solution: 'let r = 0;\nawait Promise.resolve(9).then(v => { r = v; });',
          verifie: (v, code) =>
            (v.r === 9 && /await/.test(code)) ||
            "Le .then s'exécute trop tard : attends-le avec await.",
          indice: 'Ajoute await devant : await Promise.resolve(9).then(...).',
        },
      ],
      codeInitial:
        '// chargerSouffle() renvoie une PROMESSE : la puissance arrive plus tard !\n// fonceA(n) fait foncer le dragon sur la case n.\n\nconst puissance = chargerSouffle();\nfonceA(puissance);\n',
      indice:
        "chargerSouffle().then(puissance => { fonceA(puissance); });  — le code du then s'exécute quand la valeur arrive.",
      solution: 'chargerSouffle().then(puissance => {\n  fonceA(puissance);\n});',
      requis: [{ re: /\.then\s*\(/, msg: 'Branche la suite avec .then(...) sur la promesse !' }],
      scenarios: [
        {
          label: 'le souffle se charge à la puissance 5',
          env: { puissance: 5 },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [5, 0, 'mouche'],
          ]),
        },
        {
          label: 'le souffle se charge à la puissance 3',
          env: { puissance: 3 },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      api(sim, env) {
        return {
          chargerSouffle: () => Promise.resolve(env.puissance),
          fonceA: n => allerA(sim, n, 0),
        };
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        return `Le dragon est sur la case ${sim.frog.x}, mais la gemme est sur la case ${env.puissance}. La puissance n'existe que dans le .then !`;
      },
    },
    {
      titre: 'async / await',
      lecon: `📖 <code>await</code> met le code <b>en pause</b> jusqu'à ce que la promesse soit tenue,
      puis donne directement la valeur :
      <code>const valeur = await promesse;</code>
      Plus simple à lire que .then ! (Ici tu peux utiliser await directement ;
      dans un vrai programme, on l'écrit dans une fonction <code>async</code>.)`,
      objectif: `Le dragon charge <b>deux attaques</b> : <code>chargerAttaque(1)</code> puis
      <code>chargerAttaque(2)</code> renvoient chacune une <b>promesse</b> de puissance.
      Attends chaque promesse avec <code>await</code>, puis <code>fonceA(...)</code> sur la somme des deux puissances !`,
      decortiquer: [
        {
          titre: 'Attendre proprement avec await',
          code: `const valeur = await promesse;  // met le code en pause jusqu'à la valeur
// plus lisible que .then
// (dans un vrai programme, await vit dans une fonction async)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Le mot-clé <code>await</code> sert à… ?`,
          options: ['accélérer le code', "attendre qu'une promesse soit tenue"],
          bonne: 1,
          explication:
            "await suspend le code jusqu'à ce que la promesse livre sa valeur, puis la renvoie.",
        },
        {
          type: 'completer',
          enonce: `Complète pour <b>attendre</b> la promesse (a doit valoir 5).`,
          extract: ['a'],
          codeInitial: 'let a = ___ Promise.resolve(5);',
          solution: 'let a = await Promise.resolve(5);',
          verifie: (v, code) =>
            (v.a === 5 && /await/.test(code)) || 'Attends la valeur avec await.',
          indice: 'let a = await Promise.resolve(5);',
        },
        {
          type: 'bug',
          enonce: `Sans <code>await</code>, <code>a</code> est une promesse, pas un nombre : l'addition dérape. Corrige.`,
          extract: ['b'],
          codeInitial: 'let a = Promise.resolve(6);\nlet b = a + 1;',
          solution: 'let a = await Promise.resolve(6);\nlet b = a + 1;',
          verifie: (v, code) =>
            (v.b === 7 && /await/.test(code)) ||
            "a est une promesse : attends-la avec await avant d'additionner.",
          indice: 'let a = await Promise.resolve(6);',
        },
        {
          type: 'ecrire',
          enonce: `Attends <code>p1</code> et <code>p2</code> avec <code>await</code>, puis mets leur <b>somme</b> dans <code>total</code> (→ 5).`,
          extract: ['total'],
          codeInitial:
            'const p1 = Promise.resolve(2);\nconst p2 = Promise.resolve(3);\nlet total = 0;\n// attends p1 et p2, puis total = somme\n',
          solution:
            'const p1 = Promise.resolve(2);\nconst p2 = Promise.resolve(3);\nlet a = await p1;\nlet b = await p2;\nlet total = a + b;',
          verifie: (v, code) =>
            (v.total === 5 && /await/.test(code)) || 'Attends les deux promesses, puis additionne.',
          indice: 'let a = await p1; let b = await p2; let total = a + b;',
        },
      ],
      codeInitial:
        '// chargerAttaque(n) renvoie une PROMESSE de puissance.\n// Sans await, a et b ne sont pas des nombres !\n\nconst a = chargerAttaque(1);\nconst b = chargerAttaque(2);\nfonceA(a + b);\n',
      indice:
        "const a = await chargerAttaque(1);  — await met le code en pause jusqu'à l'arrivée de la valeur. Pareil pour b.",
      solution:
        'const a = await chargerAttaque(1);\nconst b = await chargerAttaque(2);\nfonceA(a + b);',
      requis: [{ re: /\bawait\b/, msg: 'Attends les promesses avec le mot-clé await !' }],
      scenarios: [
        {
          label: 'les attaques se chargent à pleine puissance',
          env: { facteur: 2 },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
          ]),
        },
        {
          label: 'les attaques se chargent à moitié',
          env: { facteur: 1 },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      api(sim, env) {
        return {
          chargerAttaque: n => Promise.resolve(n * env.facteur),
          fonceA: n => allerA(sim, n, 0),
        };
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        return `Le dragon est sur la case ${sim.frog.x}, mais la gemme est sur la case ${3 * env.facteur}. As-tu bien attendu les DEUX promesses avec await ?`;
      },
    },
    {
      titre: 'Promise.all : le sort final',
      lecon: `📖 Pour attendre <b>plusieurs promesses à la fois</b> :
      <code>const [a, b] = await Promise.all([p1, p2]);</code>
      Promise.all lance tout en parallèle et renvoie le <b>tableau des résultats</b>,
      dans le même ordre. Destructuring + await + tableaux : le grand final !`,
      objectif: `Le sort final combine l'eau 💧 et la foudre ⚡ : <code>sortEau()</code> et <code>sortFoudre()</code>
      renvoient chacun une promesse de puissance. Attends les deux avec <code>Promise.all</code>,
      puis <code>fonceA(...)</code> sur la somme des deux puissances — la dernière gemme t'attend !`,
      decortiquer: [
        {
          titre: 'Attendre plusieurs promesses à la fois',
          code: `const [a, b] = await Promise.all([p1, p2]);  // les deux en parallèle
// renvoie le tableau des résultats, dans le même ordre`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>await Promise.all([p1, p2])</code> renvoie… ?`,
          options: ['la 1re promesse', 'un tableau des deux résultats', 'rien'],
          bonne: 1,
          explication:
            "Promise.all attend tout et renvoie le tableau des résultats, dans l'ordre des promesses.",
        },
        {
          type: 'completer',
          enonce: `Complète pour attendre les deux promesses ensemble (total doit valoir 5).`,
          extract: ['total'],
          codeInitial:
            'const p1 = Promise.resolve(2);\nconst p2 = Promise.resolve(3);\nconst [a, b] = await Promise.___([p1, p2]);\nlet total = a + b;',
          solution:
            'const p1 = Promise.resolve(2);\nconst p2 = Promise.resolve(3);\nconst [a, b] = await Promise.all([p1, p2]);\nlet total = a + b;',
          verifie: (v, code) =>
            (v.total === 5 && /Promise\.all/.test(code)) ||
            'Attends les deux avec Promise.all([...]).',
          indice: 'await Promise.all([p1, p2]);',
        },
        {
          type: 'bug',
          enonce: `Le joueur a oublié les crochets du tableau : Promise.all veut une <b>liste</b>. Corrige.`,
          extract: ['total'],
          codeInitial:
            'const p1 = Promise.resolve(4);\nconst p2 = Promise.resolve(1);\nconst [a, b] = await Promise.all(p1, p2);\nlet total = a + b;',
          solution:
            'const p1 = Promise.resolve(4);\nconst p2 = Promise.resolve(1);\nconst [a, b] = await Promise.all([p1, p2]);\nlet total = a + b;',
          verifie: (v, code) =>
            (v.total === 5 && /Promise\.all\s*\(\s*\[/.test(code)) ||
            'Passe un tableau : Promise.all([p1, p2]).',
          indice: 'Entoure les promesses de crochets : Promise.all([p1, p2]).',
        },
        {
          type: 'ecrire',
          enonce: `Avec <code>Promise.all</code>, additionne <code>pA</code> et <code>pB</code> dans <code>total</code> (→ 8).`,
          extract: ['total'],
          codeInitial:
            'const pA = Promise.resolve(6);\nconst pB = Promise.resolve(2);\nlet total = 0;\n// total = somme via Promise.all\n',
          solution:
            'const pA = Promise.resolve(6);\nconst pB = Promise.resolve(2);\nconst [a, b] = await Promise.all([pA, pB]);\nlet total = a + b;',
          verifie: (v, code) =>
            (v.total === 8 && /Promise\.all/.test(code)) || '6 + 2 = 8, via Promise.all([pA, pB]).',
          indice: 'const [a, b] = await Promise.all([pA, pB]); let total = a + b;',
        },
      ],
      codeInitial:
        '// Les deux sorts doivent se charger EN MÊME TEMPS.\n// Attends-les avec Promise.all, puis additionne les puissances.\n\nconst eau = sortEau();\nconst foudre = sortFoudre();\nfonceA(eau + foudre);\n',
      indice:
        'const [eau, foudre] = await Promise.all([sortEau(), sortFoudre()]);  puis fonceA(eau + foudre);',
      solution:
        'const [eau, foudre] = await Promise.all([sortEau(), sortFoudre()]);\nfonceA(eau + foudre);',
      requis: [
        {
          re: /Promise\s*\.\s*all/,
          msg: 'Attends les deux sorts ensemble avec Promise.all([...]) !',
        },
      ],
      scenarios: [
        {
          label: "sort d'eau 2, sort de foudre 3",
          env: { eau: 2, foudre: 3 },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [5, 0, 'mouche'],
          ]),
        },
        {
          label: "sort d'eau 4, sort de foudre 2",
          env: { eau: 4, foudre: 2 },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
          ]),
        },
      ],
      api(sim, env) {
        return {
          sortEau: () => Promise.resolve(env.eau),
          sortFoudre: () => Promise.resolve(env.foudre),
          fonceA: n => allerA(sim, n, 0),
        };
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        return `Le dragon est sur la case ${sim.frog.x}, mais la gemme est sur la case ${env.eau + env.foudre}.`;
      },
      bravo() {
        return "🎉 Promise.all : le grand final de l'asynchrone ! Encore deux runes à graver…";
      },
    },
    {
      titre: 'Les chaînes de caractères',
      lecon: `📖 Le texte (une <b>chaîne</b>) offre plein d'outils :
      <code>.length</code> (nombre de caractères), <code>.toUpperCase()</code>/<code>.toLowerCase()</code>,
      <code>.slice(0, 3)</code> (une portion), <code>.split(" ")</code> (couper en tableau),
      <code>.includes("or")</code>, et les <b>gabarits</b> <code>\`Salut \${nom}\`</code> qui insèrent des valeurs dans du texte.`,
      objectif: `Le grimoire dicte une <code>formule</code> (du texte). La gemme 💎 est sur la case égale au
      <b>nombre de mots</b> de la formule. Coupe la phrase avec <code>split(" ")</code> et compte les mots.`,
      decortiquer: [
        {
          titre: 'Manipuler du texte',
          code: `const mot = "Dragon";
mot.length;              // 6
mot.toUpperCase();       // "DRAGON"
mot.slice(0, 3);         // "Dra"
"a b c".split(" ");      // ["a", "b", "c"]
\`Salut \${mot} !\`;        // "Salut Dragon !"`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>"froggy".length</code> ?`,
          options: ['5', '6', '7'],
          bonne: 1,
          explication: 'f-r-o-g-g-y : six caractères.',
        },
        {
          type: 'predire',
          enonce: `Que vaut <code>\`J'ai \${2 + 3} vies\`</code> ?`,
          options: ['"J\'ai 2 + 3 vies"', '"J\'ai 5 vies"'],
          bonne: 1,
          explication: 'Dans un gabarit `...`, ${ } insère le RÉSULTAT du calcul : 5.',
        },
        {
          type: 'completer',
          enonce: `Coupe la phrase en mots pour que <code>n</code> vaille 3.`,
          extract: ['n'],
          codeInitial: 'const phrase = "eau de feu";\nlet n = phrase.___(" ").length;',
          solution: 'const phrase = "eau de feu";\nlet n = phrase.split(" ").length;',
          verifie: v =>
            v.n === 3 || 'split(" ") coupe sur les espaces : ["eau","de","feu"], longueur 3.',
          indice: 'Utilise split(" ") pour couper sur les espaces.',
        },
        {
          type: 'ecrire',
          enonce: `Range dans <code>cri</code> le mot <code>"dragon"</code> tout en <b>majuscules</b>.`,
          extract: ['cri'],
          codeInitial: '// let cri = ...\n',
          solution: 'let cri = "dragon".toUpperCase();',
          verifie: (v, code) =>
            (v.cri === 'DRAGON' && /toUpperCase/.test(code)) ||
            'toUpperCase() met tout en majuscules : "DRAGON".',
          indice: 'let cri = "dragon".toUpperCase();',
        },
      ],
      codeInitial:
        '// La case de la gemme = le nombre de mots de la formule.\n// (Attention : formule.length compte les LETTRES, pas les mots !)\n\nlet cible = formule.length;\n',
      indice:
        'let cible = formule.split(" ").length;  — split(" ") coupe la phrase en tableau de mots, .length les compte.',
      solution: 'let cible = formule.split(" ").length;',
      requis: [{ re: /\.split\s*\(/, msg: 'Coupe la formule en mots avec split(" ") !' }],
      scenarios: [
        {
          label: 'formule "eau et feu" (3 mots)',
          env: { formule: 'eau et feu' },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: 'formule "glace de foudre vive" (4 mots)',
          env: { formule: 'glace de foudre vive' },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [4, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['cible'],
      after(v, sim) {
        if (typeof v.cible !== 'number')
          return 'cible doit être le nombre de mots, calculé avec split.';
        allerA(sim, v.cible, 0);
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        const attendu = env.formule.split(' ').length;
        return `Le dragon est sur la case ${sim.frog.x}, mais la formule a ${attendu} mots.`;
      },
      bravo() {
        return "🎉 Les chaînes n'ont plus de secret : length, split, slice, majuscules et gabarits !";
      },
    },
    {
      titre: 'Gérer les erreurs : try / catch / throw',
      lecon: `📖 Certaines opérations peuvent <b>échouer</b>. Pour ne pas tout faire planter :
      <code>try { code risqué } catch (e) { plan de secours }</code> — si le <code>try</code> lève une erreur,
      on saute dans le <code>catch</code>. Toi-même peux signaler un problème avec <code>throw "message"</code>.`,
      objectif: `Le sort <code>invoquer()</code> est parfois <b>instable</b> et lève une erreur !
      Mets-le dans un <code>try</code> et fonce sur sa puissance ; si ça plante, <code>catch</code> l'erreur
      et fonce sur la case <b>1</b> par sécurité.`,
      decortiquer: [
        {
          titre: 'Essayer, rattraper, signaler',
          code: `try {
  const donnees = JSON.parse(texte);   // peut échouer
  utiliser(donnees);
} catch (e) {
  console.log("échec :", e);           // plan de secours
}

function racine(n) {
  if (n < 0) throw "nombre négatif !";  // je signale un problème
  return Math.sqrt(n);
}`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Si le code dans <code>try</code> lève une erreur, où va-t-on ?`,
          options: ['dans le bloc catch', 'le programme plante'],
          bonne: 0,
          explication: "catch attrape l'erreur : le programme continue au lieu de planter.",
        },
        {
          type: 'completer',
          enonce: `Complète le mot-clé qui <b>attrape</b> l'erreur (resultat doit valoir "erreur").`,
          extract: ['resultat'],
          codeInitial:
            'let resultat = "ok";\ntry {\n  resultat = JSON.parse("pas du json");\n} ___ (e) {\n  resultat = "erreur";\n}',
          solution:
            'let resultat = "ok";\ntry {\n  resultat = JSON.parse("pas du json");\n} catch (e) {\n  resultat = "erreur";\n}',
          verifie: v =>
            v.resultat === 'erreur' || "Le bloc qui attrape l'erreur s'écrit catch (e) { ... }.",
          indice: 'Le mot-clé est catch : } catch (e) { ...',
        },
        {
          type: 'bug',
          enonce: `<code>risque()</code> lève une erreur non gérée : le code plante. Entoure-le d'un <code>try/catch</code>.`,
          extract: ['msg'],
          codeInitial: 'function risque() { throw "boum"; }\nlet msg = "ok";\nmsg = risque();',
          solution:
            'function risque() { throw "boum"; }\nlet msg = "ok";\ntry {\n  msg = risque();\n} catch (e) {\n  msg = "rattrapé";\n}',
          verifie: (v, code) =>
            (v.msg === 'rattrapé' && /catch/.test(code)) ||
            'Mets msg = risque(); dans un try, et msg = "rattrapé" dans le catch.',
          indice: 'try { msg = risque(); } catch (e) { msg = "rattrapé"; }',
        },
        {
          type: 'ecrire',
          enonce: `Écris <code>function positif(n)</code> qui <b>throw</b> <code>"négatif"</code> si n &lt; 0, sinon renvoie n.`,
          extract: ['positif'],
          codeInitial: '// ta fonction positif ici\n',
          solution: 'function positif(n) {\n  if (n < 0) throw "négatif";\n  return n;\n}',
          verifie: v => {
            if (typeof v.positif !== 'function') return 'Déclare la fonction positif.';
            try {
              if (v.positif(4) !== 4) return 'positif(4) doit renvoyer 4.';
            } catch {
              return "positif(4) ne doit pas lever d'erreur.";
            }
            try {
              v.positif(-1);
              return 'positif(-1) doit lever une erreur avec throw.';
            } catch {
              return true;
            }
          },
          indice: 'function positif(n) { if (n < 0) throw "négatif"; return n; }',
        },
      ],
      codeInitial:
        "// invoquer() plante parfois. Protège l'appel !\n// En cas d'échec, fonce sur la case 1.\n\nconst p = invoquer();\nfonceA(p);\n",
      indice: 'try { const p = invoquer(); fonceA(p); } catch (e) { fonceA(1); }',
      solution: 'try {\n  const p = invoquer();\n  fonceA(p);\n} catch (e) {\n  fonceA(1);\n}',
      requis: [
        { re: /try\s*\{/, msg: "Entoure l'appel risqué d'un bloc try { ... } !" },
        { re: /catch\s*\(/, msg: "Rattrape l'erreur avec catch (e) { ... } !" },
      ],
      scenarios: [
        {
          label: 'sort instable → il plante, fonce en case 1',
          env: { instable: true },
          etang: etang(4, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'sort stable → puissance 5',
          env: { instable: false },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [5, 0, 'mouche'],
          ]),
        },
      ],
      api(sim, env) {
        return {
          invoquer: () => {
            if (env.instable) throw new Error('sort instable !');
            return 5;
          },
          fonceA: n => allerA(sim, n, 0),
        };
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        const attendu = env.instable ? 1 : 5;
        return `Le dragon devait finir sur la case ${attendu}, mais il est sur la case ${sim.frog.x}.`;
      },
      bravo() {
        return "🏆 <b>Piste JavaScript terminée !</b> Classes, héritage, promesses, async/await, chaînes et gestion d'erreurs : le dragon d'eau s'incline devant toi. Passe à la piste <b>Algo</b> pour devenir un maître complet ! 🐉💎";
      },
    },
  ],
};
