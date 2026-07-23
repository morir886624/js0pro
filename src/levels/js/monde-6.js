// Monde 6 (piste js). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, echapper } from '../_helpers.js';

export default {
  id: 6,
  piste: 'js',
  nom: 'Les objets',
  emoji: '🧩',
  description: 'propriétés, imbriqués, méthodes, this, destructuring, Object.keys, spread, ?.',
  mascotte: {
    emoji: '🦉',
    nom: 'la chouette',
    verbe: 'plane()',
    butin: '🗝️',
    pouvoir:
      "La chouette est la sage de l'étang : elle connaît les propriétés de chaque chose. Avec les objets, range x, y et energie dans une seule boîte bien organisée — et collecte les clés 🗝️ !",
    bulleMiam: 'Une clé ! 🗝️',
    msgHorsLimites: "😱 La chouette a plané hors de l'étang ! Vérifie tes valeurs.",
    msgChute: x =>
      `💦 Splash ! La chouette a plongé dans l'eau (case ${x}). Elle ne peut se percher que sur les nénuphars !`,
  },
  memo: `
    <h3>Créer et lire</h3>
    <pre>const o = { nom: "Zoe", pos: { x: 1, y: 2 } };
o.nom                     // lire ; o.nom = "Ada" modifie
o.pos.x                   // imbriqué : un point par niveau
const { x, y } = o.pos;   // destructuring : 2 variables d'un coup</pre>
    <h3>Méthodes</h3>
    <pre>const compteur = {
  n: 0,
  ajouter() { this.n = this.n + 1; }   // this = l'objet lui-même
};
compteur.ajouter();</pre>
    <h3>Explorer et copier</h3>
    <pre>Object.keys(o)      // les noms      ["nom", "pos"]
Object.values(o)    // les valeurs
Object.entries(o)   // les paires [clé, valeur]
const copie = { ...o, vu: true };   // spread : copie + ajout</pre>
    <h3>Lire sans planter</h3>
    <pre>o.tresor?.x         // undefined si absent (pas d'erreur)
o.tresor?.x ?? 1    // idem, avec valeur de secours</pre>
    <h3>Pièges classiques</h3>
    <p>Dans un objet c'est <code>nom: valeur</code> (deux-points, pas <code>=</code>).
    Sans <code>this.</code>, une méthode ne voit pas les propriétés de son objet.</p>`,
  niveaux: [
    {
      titre: 'Lire des propriétés',
      lecon: `📖 Un <b>objet</b> regroupe plusieurs valeurs nommées (des <b>propriétés</b>) :
      <code>let heros = { nom: "Minerve", age: 5 };</code>
      On lit une propriété avec un point : <code>heros.nom</code> → "Minerve".
      Parfait pour décrire une chose entière avec une seule variable !
      <br><br>💼 <b>Dans une vraie appli :</b> tout ce qui vient d'un serveur est un objet —
      <code>utilisateur.pseudo</code>, <code>produit.prix</code>, <code>meteo.temperature</code>.
      Lire des propriétés est probablement le geste que tu feras le plus souvent
      de toute ta vie de développeur.`,
      objectif: `L'objet <code>cle</code> contient la position de la clé 🗝️ : <code>{ x: ..., y: ... }</code>.
      Lis ses propriétés pour remplir les variables <code>x</code> et <code>y</code>.`,
      decortiquer: [
        {
          titre: 'Lire une propriété avec le point',
          code: `let heros = { nom: "Minerve", age: 5 };
heros.nom    // "Minerve"  (le point lit une propriété)
heros.age    // 5`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Avec <code>let o = { a: 1, b: 2 };</code>, que vaut <code>o.b</code> ?`,
          options: ['1', '2', 'b'],
          bonne: 1,
          explication: 'o.b lit la propriété nommée b : elle vaut 2.',
        },
        {
          type: 'completer',
          enonce: `Complète le nom de la propriété pour lire le nombre de <b>pattes</b>.`,
          extract: ['p'],
          codeInitial: 'let chat = { nom: "Félix", pattes: 4 };\nlet p = chat.___;',
          solution: 'let chat = { nom: "Félix", pattes: 4 };\nlet p = chat.pattes;',
          verifie: v => v.p === 4 || 'Lis la propriété pattes : chat.pattes.',
          indice: 'Après le point, écris le nom exact : chat.pattes.',
        },
        {
          type: 'bug',
          enonce: `Le joueur a oublié le point : <code>ville</code> est pris pour une variable. Corrige.`,
          extract: ['v'],
          codeInitial: 'let o = { ville: "Lyon" };\nlet v = o[ville];',
          solution: 'let o = { ville: "Lyon" };\nlet v = o.ville;',
          verifie: v => v.v === 'Lyon' || 'Lis la propriété avec un point : o.ville.',
          indice: 'Utilise le point : o.ville.',
        },
        {
          type: 'ecrire',
          enonce: `Avec <code>let jeu = { titre: "Froggy", note: 5 };</code>, mets la <b>note</b> dans <code>n</code>.`,
          extract: ['n'],
          codeInitial: 'let jeu = { titre: "Froggy", note: 5 };\n// let n = ...\n',
          solution: 'let jeu = { titre: "Froggy", note: 5 };\nlet n = jeu.note;',
          verifie: (v, code) =>
            (v.n === 5 && /jeu\.note/.test(code)) || 'n doit recevoir jeu.note.',
          indice: 'let n = jeu.note;',
        },
      ],
      codeInitial:
        "// L'objet cle contient les coordonnées de la clé.\n// Lis ses propriétés avec le point !\n\nlet x = 0;\nlet y = 0;\n",
      indice:
        "let x = cle.x; et let y = cle.y;  — le point permet de lire une propriété de l'objet.",
      solution: 'let x = cle.x;\nlet y = cle.y;',
      requis: [
        { re: /cle\s*\.\s*x/, msg: "Lis la propriété x de l'objet : cle.x" },
        { re: /cle\s*\.\s*y/, msg: "Lis la propriété y de l'objet : cle.y" },
      ],
      scenarios: [
        {
          label: 'la clé est en (4, 2)',
          env: { cle: { x: 4, y: 2 } },
          etang: etang(6, 4, 0, 0, [
            [0, 0],
            [4, 2, 'mouche'],
          ]),
        },
        {
          label: 'la clé est en (1, 3)',
          env: { cle: { x: 1, y: 3 } },
          etang: etang(5, 4, 0, 0, [
            [0, 0],
            [1, 3, 'mouche'],
          ]),
        },
      ],
      extract: ['x', 'y'],
      after(v, sim) {
        if (typeof v.x !== 'number' || typeof v.y !== 'number')
          return "x et y doivent contenir les nombres lus dans l'objet cle.";
        allerA(sim, v.x, v.y);
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        return `La chouette est en (${sim.frog.x},${sim.frog.y}), mais la clé est en (${env.cle.x},${env.cle.y}).`;
      },
    },
    {
      titre: 'Créer un objet',
      lecon: `📖 On crée un objet avec des <b>accolades</b> et des paires <code>nom: valeur</code> :
      <code>let point = { x: 2, y: 7 };</code>
      Chaque propriété est séparée par une virgule.
      On peut aussi modifier après coup : <code>point.x = 3;</code>
      <br><br>💼 <b>Dans une vraie appli :</b> à chaque formulaire envoyé, ton code fabrique un
      objet : <code>{ email: champEmail, mdp: champMdp }</code>. Les objets sont le format
      dans lequel les applications pensent, stockent et échangent leurs données (le fameux JSON !).`,
      objectif: `La clé 🗝️ est sur la case <b>(5, 1)</b>. Crée un objet <code>cible</code>
      avec les deux propriétés <code>x</code> et <code>y</code> qui donnent cette position.`,
      decortiquer: [
        {
          titre: 'Fabriquer un objet',
          code: `let point = { x: 2, y: 7 };   // propriétés séparées par des virgules
point.x = 3;                  // on peut modifier après coup
// point vaut { x: 3, y: 7 }`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Dans un objet, on sépare deux propriétés par… ?`,
          options: ['un point-virgule ;', 'une virgule ,', 'un deux-points :'],
          bonne: 1,
          explication:
            'Les propriétés sont séparées par des virgules ; le deux-points relie un nom à sa valeur.',
        },
        {
          type: 'completer',
          enonce: `Complète la valeur pour que le personnage se nomme <b>"Zoe"</b>.`,
          extract: ['perso'],
          codeInitial: 'let perso = { nom: ___, pv: 100 };',
          solution: 'let perso = { nom: "Zoe", pv: 100 };',
          verifie: v => (v.perso && v.perso.nom === 'Zoe') || 'La propriété nom doit valoir "Zoe".',
          indice: 'Mets le texte entre guillemets : nom: "Zoe".',
        },
        {
          type: 'bug',
          enonce: `Le joueur a utilisé <code>=</code> au lieu de <code>:</code> dans l'objet. Corrige.`,
          extract: ['o'],
          codeInitial: 'let o = { x = 5 };',
          solution: 'let o = { x: 5 };',
          verifie: v =>
            (v.o && v.o.x === 5) || 'Dans un objet, on relie nom et valeur par deux-points : x: 5.',
          indice: 'Remplace le = par : → { x: 5 }.',
        },
        {
          type: 'ecrire',
          enonce: `Crée un objet <code>cible</code> avec <code>x</code> = <b>5</b> et <code>y</code> = <b>1</b>.`,
          extract: ['cible'],
          codeInitial: '// let cible = ...\n',
          solution: 'let cible = { x: 5, y: 1 };',
          verifie: (v, code) =>
            (v.cible && v.cible.x === 5 && v.cible.y === 1 && /\{/.test(code)) ||
            'cible doit valoir { x: 5, y: 1 }.',
          indice: 'let cible = { x: 5, y: 1 };',
        },
      ],
      codeInitial:
        '// Crée un objet avec deux propriétés, x et y,\n// pour viser la case (5, 1).\n\nlet cible = null;\n',
      indice:
        'let cible = { x: 5, y: 1 };  — deux propriétés entre accolades, séparées par une virgule.',
      solution: 'let cible = { x: 5, y: 1 };',
      requis: [
        { re: /\{[\s\S]*x\s*:/, msg: 'Crée un objet avec une propriété x : { x: ..., y: ... }' },
        { re: /y\s*:/, msg: 'Ajoute la propriété y à ton objet !' },
      ],
      etang: etang(7, 3, 0, 0, [
        [0, 0],
        [5, 1, 'mouche'],
      ]),
      extract: ['cible'],
      after(v, sim) {
        if (!v.cible || typeof v.cible !== 'object')
          return 'cible doit être un objet créé avec des accolades : { x: ..., y: ... }';
        if (typeof v.cible.x !== 'number' || typeof v.cible.y !== 'number')
          return "L'objet cible doit avoir deux propriétés nombres : x et y.";
        allerA(sim, v.cible.x, v.cible.y);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return `La chouette est en (${sim.frog.x},${sim.frog.y}), mais la clé est en (5,1).`;
      },
    },
    {
      titre: 'Objets imbriqués',
      lecon: `📖 Une propriété peut elle-même être un <b>objet</b> : on parle d'objets <b>imbriqués</b>.
      <code>let heros = { sac: { or: 10 } };</code>
      Pour descendre jusqu'à la valeur, on <b>enchaîne les points</b> :
      <code>heros.sac.or</code> → 10. Autant de points que de niveaux à traverser !
      <br><br>💼 <b>Dans une vraie appli :</b> les données réelles sont profondes :
      <code>commande.client.adresse.ville</code>, <code>reponse.data.articles[0].titre</code>.
      Savoir descendre dans un objet imbriqué, c'est savoir lire n'importe quelle réponse d'API.`,
      objectif: `L'objet <code>carte</code> cache la clé 🗝️ dans un sous-objet <code>tresor</code> :
      <code>{ tresor: { x: ..., y: ... } }</code>. Descends jusqu'à <code>carte.tresor.x</code>
      et <code>carte.tresor.y</code> pour remplir <code>x</code> et <code>y</code>.`,
      decortiquer: [
        {
          titre: 'Enchaîner les points',
          code: `let heros = { sac: { or: 10 } };
heros.sac        // { or: 10 }  (une propriété qui est un objet)
heros.sac.or     // 10  (un point par niveau à traverser)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Avec <code>let o = { a: { b: 7 } };</code>, que vaut <code>o.a.b</code> ?`,
          options: ['{ b: 7 }', '7', 'undefined'],
          bonne: 1,
          explication: "o.a est l'objet { b: 7 }, et o.a.b descend jusqu'à 7.",
        },
        {
          type: 'completer',
          enonce: `Complète pour lire le <b>score</b> imbriqué (→ 42).`,
          extract: ['s'],
          codeInitial: 'let jeu = { joueur: { score: 42 } };\nlet s = jeu.joueur.___;',
          solution: 'let jeu = { joueur: { score: 42 } };\nlet s = jeu.joueur.score;',
          verifie: v => v.s === 42 || "Descends jusqu'à jeu.joueur.score.",
          indice: 'jeu.joueur.score.',
        },
        {
          type: 'bug',
          enonce: `Le joueur a sauté un niveau (<code>tresor</code>) : il obtient undefined. Corrige.`,
          extract: ['px'],
          codeInitial: 'let o = { carte: { tresor: { x: 3 } } };\nlet px = o.carte.x;',
          solution: 'let o = { carte: { tresor: { x: 3 } } };\nlet px = o.carte.tresor.x;',
          verifie: v => v.px === 3 || 'Il faut traverser tresor aussi : o.carte.tresor.x.',
          indice: 'Ajoute .tresor : o.carte.tresor.x.',
        },
        {
          type: 'ecrire',
          enonce: `Avec <code>let boite = { interieur: { valeur: 9 } };</code>, mets <b>9</b> dans <code>n</code>.`,
          extract: ['n'],
          codeInitial: 'let boite = { interieur: { valeur: 9 } };\n// let n = ...\n',
          solution: 'let boite = { interieur: { valeur: 9 } };\nlet n = boite.interieur.valeur;',
          verifie: (v, code) =>
            (v.n === 9 && /interieur\.valeur/.test(code)) ||
            'n doit valoir boite.interieur.valeur.',
          indice: 'let n = boite.interieur.valeur;',
        },
      ],
      codeInitial:
        "// La position est cachée dans carte.tresor : { tresor: { x, y } }.\n// Enchaîne les points pour descendre jusqu'à x et y !\n\nlet x = 0;\nlet y = 0;\n",
      indice:
        'let x = carte.tresor.x; et let y = carte.tresor.y;  — deux points pour traverser les deux objets.',
      solution: 'let x = carte.tresor.x;\nlet y = carte.tresor.y;',
      requis: [
        {
          re: /carte\s*\.\s*tresor\s*\.\s*x/,
          msg: "Descends jusqu'à la propriété imbriquée : carte.tresor.x",
        },
        { re: /carte\s*\.\s*tresor\s*\.\s*y/, msg: 'Et carte.tresor.y pour la profondeur !' },
      ],
      scenarios: [
        {
          label: 'le trésor est en (4, 2)',
          env: { carte: { tresor: { x: 4, y: 2 } } },
          etang: etang(6, 4, 0, 0, [
            [0, 0],
            [4, 2, 'mouche'],
          ]),
        },
        {
          label: 'le trésor est en (2, 1)',
          env: { carte: { tresor: { x: 2, y: 1 } } },
          etang: etang(5, 3, 0, 0, [
            [0, 0],
            [2, 1, 'mouche'],
          ]),
        },
      ],
      extract: ['x', 'y'],
      after(v, sim) {
        if (typeof v.x !== 'number' || typeof v.y !== 'number')
          return 'x et y doivent contenir les nombres lus dans carte.tresor.';
        allerA(sim, v.x, v.y);
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        return `La chouette est en (${sim.frog.x},${sim.frog.y}), mais la clé est en (${env.carte.tresor.x},${env.carte.tresor.y}).`;
      },
    },
    {
      titre: 'Méthodes et this',
      lecon: `📖 Une propriété peut être une fonction : c'est une <b>méthode</b>.
      À l'intérieur, <code>this</code> désigne <b>l'objet lui-même</b> :
      <code>let compteur = { n: 0, ajouter() { this.n = this.n + 1; } };</code>
      <code>compteur.ajouter();</code> → compteur.n vaut 1.
      <br><br>💼 <b>Dans une vraie appli :</b> les objets utiles <b>savent faire des choses</b> :
      <code>panier.ajouter(article)</code>, <code>lecteur.play()</code>,
      <code>compte.debiter(50)</code>. Regrouper les données ET les actions qui les
      manipulent, c'est le premier pas vers les classes (monde 8 !).`,
      objectif: `Complète la méthode <code>plane(n)</code> : elle doit <b>ajouter n</b> à <code>this.position</code>.
      Après <code>plane(2)</code> et <code>plane(3)</code>, la chouette sera sur la case 5 — la clé 🗝️ !`,
      decortiquer: [
        {
          titre: 'Une méthode et this',
          code: `let compteur = {
  n: 0,
  ajouter() { this.n = this.n + 1; }  // this = l'objet lui-même
};
compteur.ajouter();   // compteur.n vaut 1`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Dans une méthode, <code>this</code> désigne… ?`,
          options: ['la fonction', "l'objet lui-même", 'rien du tout'],
          bonne: 1,
          explication: "this pointe vers l'objet sur lequel la méthode est appelée.",
        },
        {
          type: 'completer',
          enonce: `Complète pour ajouter <code>n</code> à l'or de l'objet (sac.or doit valoir 8).`,
          extract: ['sac'],
          codeInitial:
            'let sac = {\n  or: 5,\n  gagner(n) { this.or = this.___ + n; }\n};\nsac.gagner(3);',
          solution:
            'let sac = {\n  or: 5,\n  gagner(n) { this.or = this.or + n; }\n};\nsac.gagner(3);',
          verifie: v => (v.sac && v.sac.or === 8) || 'this.or + n doit donner 8 après gagner(3).',
          indice: "Relis l'or actuel avec this.or : this.or = this.or + n.",
        },
        {
          type: 'bug',
          enonce: `La méthode oublie <code>this</code> : <code>n</code> n'existe pas. Corrige.`,
          extract: ['c'],
          codeInitial: 'let c = { n: 0, inc() { n = n + 1; } };\nc.inc();',
          solution: 'let c = { n: 0, inc() { this.n = this.n + 1; } };\nc.inc();',
          verifie: v =>
            (v.c && v.c.n === 1) || "Pour toucher la propriété de l'objet, écris this.n.",
          indice: 'Ajoute this. devant n : this.n = this.n + 1.',
        },
        {
          type: 'ecrire',
          enonce: `Complète la méthode <code>double()</code> pour qu'elle fasse <code>this.v = this.v * 2</code>.`,
          extract: ['obj'],
          codeInitial: 'let obj = {\n  v: 5,\n  double() {\n    // ...\n  }\n};\nobj.double();',
          solution:
            'let obj = {\n  v: 5,\n  double() {\n    this.v = this.v * 2;\n  }\n};\nobj.double();',
          verifie: (v, code) =>
            (v.obj && v.obj.v === 10 && /this\.v/.test(code)) ||
            'Après double(), obj.v doit valoir 10.',
          indice: 'this.v = this.v * 2;',
        },
      ],
      codeInitial:
        "const chouette = {\n  position: 0,\n  plane(n) {\n    // ajoute n à la position de l'objet (utilise this !)\n  }\n};\n\nchouette.plane(2);\nchouette.plane(3);\n",
      indice:
        "Dans la méthode : this.position = this.position + n;  — this désigne l'objet chouette.",
      solution:
        'const chouette = {\n  position: 0,\n  plane(n) {\n    this.position = this.position + n;\n  }\n};\n\nchouette.plane(2);\nchouette.plane(3);',
      requis: [
        {
          re: /this\s*\.\s*position/,
          msg: "Utilise this.position pour modifier la position de l'objet !",
        },
      ],
      etang: etang(7, 1, 0, 0, [
        [0, 0],
        [5, 0, 'mouche'],
      ]),
      extract: ['chouette'],
      after(v, sim) {
        if (!v.chouette || typeof v.chouette.plane !== 'function')
          return "L'objet chouette doit garder sa méthode plane(n) !";
        if (v.chouette.position !== 5)
          return `Après plane(2) et plane(3), position devrait valoir 5, mais elle vaut ${v.chouette.position}.`;
        allerA(sim, v.chouette.position, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La chouette n'a pas atteint la clé de la case 5.";
      },
    },
    {
      titre: 'Le destructuring',
      lecon: `📖 Le <b>destructuring</b> extrait plusieurs propriétés d'un coup :
      <code>const { x, y } = point;</code>
      crée les variables <code>x</code> et <code>y</code> à partir de <code>point.x</code> et <code>point.y</code>.
      Une ligne au lieu de deux — les pros ne font plus autrement !
      <br><br>💼 <b>Dans une vraie appli :</b> tu le verras partout dès la première ligne d'un
      vrai projet : <code>const { useState } = React;</code>,
      <code>function Carte({ titre, image })</code>… Le destructuring est devenu la façon
      standard de recevoir des données en JavaScript moderne.`,
      objectif: `L'objet <code>point</code> contient la position de la clé 🗝️.
      Extrais <code>x</code> et <code>y</code> en <b>une seule ligne</b> grâce au destructuring.`,
      decortiquer: [
        {
          titre: "Extraire plusieurs propriétés d'un coup",
          code: `const point = { x: 3, y: 7 };
const { x, y } = point;   // crée x (3) et y (7) en une ligne
// équivaut à const x = point.x; const y = point.y;`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Avec <code>const { a } = { a: 5, b: 9 };</code>, que vaut <code>a</code> ?`,
          options: ['5', '9', '{ a: 5, b: 9 }'],
          bonne: 0,
          explication:
            "Le destructuring crée une variable a qui prend la propriété a de l'objet : 5.",
        },
        {
          type: 'completer',
          enonce: `Complète pour extraire la propriété <code>nom</code> (→ "Zoe").`,
          extract: ['nom'],
          codeInitial: 'const perso = { nom: "Zoe", pv: 100 };\nconst { ___ } = perso;',
          solution: 'const perso = { nom: "Zoe", pv: 100 };\nconst { nom } = perso;',
          verifie: v => v.nom === 'Zoe' || 'Mets le nom de la propriété entre accolades : { nom }.',
          indice: 'const { nom } = perso;',
        },
        {
          type: 'bug',
          enonce: `Le joueur a utilisé des crochets <code>[ ]</code> (pour tableaux) au lieu des accolades. Corrige.`,
          extract: ['x', 'y'],
          codeInitial: 'const [ x, y ] = { x: 2, y: 3 };',
          solution: 'const { x, y } = { x: 2, y: 3 };',
          verifie: v =>
            (v.x === 2 && v.y === 3) ||
            'Pour un objet, le destructuring utilise des accolades { }.',
          indice: 'Remplace [ ] par { } : const { x, y } = ...;',
        },
        {
          type: 'ecrire',
          enonce: `Avec <code>const p = { x: 4, y: 1 };</code>, extrais <code>x</code> et <code>y</code> en <b>une ligne</b> (destructuring).`,
          extract: ['x', 'y'],
          codeInitial: 'const p = { x: 4, y: 1 };\n// const { ... } = p;\n',
          solution: 'const p = { x: 4, y: 1 };\nconst { x, y } = p;',
          verifie: (v, code) =>
            (v.x === 4 && v.y === 1 && /\{[^}]*\}\s*=/.test(code)) ||
            "Extrais les deux d'un coup : const { x, y } = p.",
          indice: 'const { x, y } = p;',
        },
      ],
      codeInitial:
        "// Extrais x et y de l'objet point en UNE ligne,\n// avec la syntaxe du destructuring.\n\nlet x = 0;\nlet y = 0;\n",
      indice: 'const { x, y } = point;  — les accolades à gauche du = font le destructuring.',
      solution: 'const { x, y } = point;',
      requis: [
        { re: /(const|let)\s*\{/, msg: 'Utilise le destructuring : const { x, y } = point;' },
      ],
      scenarios: [
        {
          label: 'point vaut { x: 3, y: 2 }',
          env: { point: { x: 3, y: 2 } },
          etang: etang(5, 3, 0, 0, [
            [0, 0],
            [3, 2, 'mouche'],
          ]),
        },
        {
          label: 'point vaut { x: 2, y: 0 }',
          env: { point: { x: 2, y: 0 } },
          etang: etang(4, 2, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['x', 'y'],
      after(v, sim) {
        if (typeof v.x !== 'number' || typeof v.y !== 'number')
          return 'x et y doivent contenir les valeurs extraites de point.';
        allerA(sim, v.x, v.y);
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        return `La chouette est en (${sim.frog.x},${sim.frog.y}), mais la clé est en (${env.point.x},${env.point.y}).`;
      },
      bravo() {
        return "🎉 Destructuring maîtrisé ! Encore deux secrets d'objets à percer…";
      },
    },
    {
      titre: 'Parcourir un objet : Object.keys / values / entries',
      lecon: `📖 Pour explorer un objet, trois outils renvoient un <b>tableau</b> :
      <code>Object.keys(obj)</code> → les noms des propriétés ;
      <code>Object.values(obj)</code> → leurs valeurs ;
      <code>Object.entries(obj)</code> → des paires <code>[clé, valeur]</code>.
      On peut alors les parcourir avec une boucle !
      <br><br>💼 <b>Dans une vraie appli :</b> parfois on ne connaît pas les noms des propriétés
      à l'avance — un fichier de traductions, des réglages utilisateur, des statistiques par
      pays. <code>Object.keys/values/entries</code> transforment l'objet en tableau…
      et tout le monde 5 (map, filter, reduce) redevient disponible !`,
      objectif: `L'objet <code>inventaire</code> contient plusieurs propriétés. La clé 🗝️ se trouve sur la case
      égale au <b>nombre de propriétés</b> de l'objet. Calcule-le avec <code>Object.keys(...).length</code>.`,
      decortiquer: [
        {
          titre: 'Clés, valeurs, paires',
          code: `const perso = { nom: "Zoe", pv: 100, niv: 5 };
Object.keys(perso);      // ["nom", "pv", "niv"]
Object.values(perso);    // ["Zoe", 100, 5]
Object.entries(perso);   // [["nom","Zoe"], ["pv",100], ["niv",5]]
Object.keys(perso).length;   // 3 (nombre de propriétés)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>Object.keys({ x: 1, y: 2 }).length</code> ?`,
          options: ['1', '2', '3'],
          bonne: 1,
          explication:
            'L\'objet a deux propriétés (x et y) : keys renvoie ["x","y"], de longueur 2.',
        },
        {
          type: 'predire',
          enonce: `Que renvoie <code>Object.values({ a: 10, b: 20 })</code> ?`,
          options: ['["a", "b"]', '[10, 20]'],
          bonne: 1,
          explication: 'values renvoie les VALEURS des propriétés : [10, 20].',
        },
        {
          type: 'completer',
          enonce: `Additionne les valeurs de l'objet (→ 6) : complète la méthode.`,
          extract: ['somme'],
          codeInitial:
            'const scores = { a: 1, b: 2, c: 3 };\nlet somme = 0;\nfor (const v of Object.___(scores)) {\n  somme = somme + v;\n}',
          solution:
            'const scores = { a: 1, b: 2, c: 3 };\nlet somme = 0;\nfor (const v of Object.values(scores)) {\n  somme = somme + v;\n}',
          verifie: v =>
            v.somme === 6 || 'Pour parcourir les valeurs, utilise Object.values(scores).',
          indice: 'Object.values(scores) donne [1, 2, 3].',
        },
        {
          type: 'ecrire',
          enonce: `Range dans <code>nbProps</code> le nombre de propriétés de <code>{ a: 1, b: 2, c: 3, d: 4 }</code>.`,
          extract: ['nbProps'],
          codeInitial: 'const obj = { a: 1, b: 2, c: 3, d: 4 };\n// let nbProps = ...\n',
          solution:
            'const obj = { a: 1, b: 2, c: 3, d: 4 };\nlet nbProps = Object.keys(obj).length;',
          verifie: (v, code) =>
            (v.nbProps === 4 && /Object\.keys/.test(code)) || 'Object.keys(obj).length vaut 4.',
          indice: 'let nbProps = Object.keys(obj).length;',
        },
      ],
      codeInitial:
        '// La case de la clé = le nombre de propriétés de inventaire.\n\nlet cible = 0;\n',
      indice:
        'let cible = Object.keys(inventaire).length;  — keys renvoie le tableau des propriétés, .length les compte.',
      solution: 'let cible = Object.keys(inventaire).length;',
      requis: [
        {
          re: /Object\.keys\s*\(/,
          msg: 'Compte les propriétés avec Object.keys(inventaire).length !',
        },
      ],
      scenarios: [
        {
          label: 'inventaire a 3 propriétés',
          env: { inventaire: { epee: 1, bouclier: 1, potion: 2 } },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: 'inventaire a 2 propriétés',
          env: { inventaire: { carte: 1, corde: 1 } },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['cible'],
      after(v, sim) {
        if (typeof v.cible !== 'number')
          return 'cible doit être le nombre de propriétés, calculé avec Object.keys.';
        allerA(sim, v.cible, 0);
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        const attendu = Object.keys(env.inventaire).length;
        return `La chouette est sur la case ${sim.frog.x}, mais l'objet a ${attendu} propriété(s).`;
      },
      bravo() {
        return '🎉 Object.keys, values, entries : plus aucun objet ne te résiste !';
      },
    },
    {
      titre: 'Fusionner et lire prudemment : spread objet et ?.',
      lecon: `📖 Deux outils modernes pour les objets :
      le <b>spread</b> <code>{ ...a, b: 2 }</code> copie les propriétés de <code>a</code> et en ajoute ;
      le <b>chaînage optionnel</b> <code>obj?.prop</code> lit une propriété <b>sans planter</b> si <code>obj</code> est absent
      (il renvoie <code>undefined</code>). Combiné à <code>??</code>, on fournit une valeur de secours.
      <br><br>💼 <b>Dans une vraie appli :</b> « Cannot read properties of undefined » est
      probablement l'erreur JavaScript la plus vue au monde — un profil sans photo, une
      commande sans adresse… <code>?.</code> la neutralise, et le spread
      (<code>{ ...ancien, vu: true }</code>) met à jour sans casser l'original, le réflexe
      central en React.`,
      objectif: `L'objet <code>carte</code> a <b>parfois</b> un <code>tresor</code> avec une position <code>x</code>, parfois non.
      Lis <code>carte.tresor?.x</code> sans planter, et prends la case <code>1</code> par défaut (avec <code>??</code>) s'il n'y a pas de trésor.`,
      decortiquer: [
        {
          titre: 'Copier, et lire sans risque',
          code: `const base = { pv: 100 };
const perso = { ...base, nom: "Zoe" };   // { pv: 100, nom: "Zoe" }

const vide = {};
vide.stats;          // undefined
vide.stats.force;    // ❌ PLANTE (undefined n'a pas de .force)
vide.stats?.force;   // ✅ undefined, sans planter
vide.stats?.force ?? 0;   // 0 (valeur de secours)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>const u = {};</code> — que vaut <code>u.profil?.nom</code> ?`,
          options: ['undefined', 'une erreur (plantage)'],
          bonne: 0,
          explication:
            "?. s'arrête proprement dès que la gauche est absente : il renvoie undefined au lieu de planter.",
        },
        {
          type: 'predire',
          enonce: `Avec <code>const b = { ...{ x: 1 }, y: 2 };</code>, que vaut <code>b.x</code> ?`,
          options: ['1', 'undefined', '2'],
          bonne: 0,
          explication: "Le spread copie x: 1 dans b, puis y: 2 s'ajoute : b vaut { x: 1, y: 2 }.",
        },
        {
          type: 'completer',
          enonce: `Fusionne : <code>fusion</code> doit avoir <code>x</code> (de <code>a</code>) et <code>y</code>.`,
          extract: ['fusion'],
          codeInitial: 'const a = { x: 1 };\nconst fusion = { ___a, y: 2 };',
          solution: 'const a = { x: 1 };\nconst fusion = { ...a, y: 2 };',
          verifie: v =>
            (v.fusion && v.fusion.x === 1 && v.fusion.y === 2) ||
            'Étale a avec ...a : { ...a, y: 2 }.',
          indice: "Le spread objet s'écrit { ...a, y: 2 }.",
        },
        {
          type: 'ecrire',
          enonce: `Range dans <code>ville</code> la valeur <code>lieu.adresse?.ville</code>, ou <code>"?"</code> si elle manque.`,
          env: { lieu: {} },
          extract: ['ville'],
          codeInitial: '// let ville = ...\n',
          solution: 'let ville = lieu.adresse?.ville ?? "?";',
          verifie: (v, code) =>
            (v.ville === '?' && /\?\./.test(code)) ||
            'lieu.adresse est absent : lieu.adresse?.ville ?? "?" donne "?".',
          indice: 'let ville = lieu.adresse?.ville ?? "?";',
        },
      ],
      codeInitial:
        '// carte.tresor existe parfois, parfois non.\n// Lis carte.tresor?.x, ou 1 par défaut.\n\nlet cible = carte.tresor.x;\n',
      indice:
        'let cible = carte.tresor?.x ?? 1;  — le ?. évite le plantage, le ?? donne la case 1 par défaut.',
      solution: 'let cible = carte.tresor?.x ?? 1;',
      requis: [{ re: /\?\./, msg: 'Lis la position sans planter avec le chaînage optionnel ?. !' }],
      scenarios: [
        {
          label: "carte n'a pas de trésor → case 1 par défaut",
          env: { carte: {} },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'carte a un trésor en x: 3',
          env: { carte: { tresor: { x: 3 } } },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['cible'],
      after(v, sim) {
        if (typeof v.cible !== 'number')
          return 'cible doit être un nombre. Sans trésor, prends la case 1 par défaut avec ?? 1.';
        allerA(sim, v.cible, 0);
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        const attendu = env.carte.tresor?.x ?? 1;
        return `La chouette est sur la case ${sim.frog.x}, mais la clé est sur la case ${attendu}.`;
      },
      bravo() {
        return "🎉 Spread et ?. maîtrisés ! La sage chouette t'attend pour le PROJET final 🦉";
      },
    },
    {
      titre: 'PROJET — Le grimoire de la chouette',
      lecon: `🦉 Chaque nuit, la chouette reçoit une <b>mission</b> : un objet avec un nom et,
      parfois, un perchoir de destination — parfois pas (les grimoires anciens sont
      incomplets…). Ton programme doit extraire proprement, lire <b>sans jamais planter</b>,
      et archiver une fiche de mission complète sans abîmer l'originale.
      <br><br>💼 <b>Dans une vraie appli :</b> c'est le quotidien du travail avec une API :
      un objet arrive, potentiellement incomplet ; on en extrait ce qu'on attend
      (destructuring), on lit le reste défensivement (<code>?.</code> + <code>??</code>),
      et on produit une nouvelle version enrichie sans modifier l'entrée (spread).
      Ce projet rassemble <b>tout le monde 6</b> : propriétés, imbrication, destructuring,
      lecture prudente et copie.`,
      objectif: `Trois étapes : extrais <code>nom</code> de la mission par
      <b>destructuring</b> ; calcule <code>x</code> et <code>y</code> depuis
      <code>mission.perchoir</code> avec <code>?.</code> et <code>??</code> (défaut :
      la case <b>(1, 0)</b>) ; archive <code>fiche</code> = une <b>copie</b> de la mission
      (spread) complétée par <code>prete: true</code>. La chouette planera vers (x, y) 🗝️.`,
      decortiquer: [
        {
          titre: 'Lire des données incomplètes',
          code: `const mission = { nom: "Brume" };   // pas de perchoir !

mission.perchoir.x          // ❌ PLANTE
mission.perchoir?.x         // undefined, sans planter
mission.perchoir?.x ?? 1    // 1 : la valeur de secours
// Le duo ?. + ?? lit N'IMPORTE QUEL objet sans risque.`,
        },
        {
          titre: "Enrichir sans abîmer l'original",
          code: `const brute = { nom: "Brume", niveau: 2 };
const fiche = { ...brute, prete: true };
// fiche : { nom: "Brume", niveau: 2, prete: true }
// brute n'a PAS changé : on peut la relire, la rejouer,
// la comparer — c'est la base des mises à jour sûres.`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `<code>const m = { nom: "A" };</code> — que vaut <code>m.perchoir?.x</code> ?`,
          options: ['une erreur (plantage)', 'undefined', '0'],
          bonne: 1,
          explication:
            "m.perchoir est absent : ?. s'arrête proprement et renvoie undefined au lieu de planter.",
        },
        {
          type: 'refactoriser',
          enonce: `Ce code marche mais date d'un autre âge : extraction ligne à ligne et
          <code>if</code> défensif. Réécris-le avec un <b>destructuring</b> pour
          <code>nom</code> et <code>pv</code>, et <code>?.</code> + <code>??</code> pour
          <code>force</code> (mêmes résultats : "Zoe", 100, 0).`,
          env: { perso: { nom: 'Zoe', pv: 100 } },
          codeInitial:
            'let nom = perso.nom;\nlet pv = perso.pv;\nlet force = 0;\nif (perso.stats && perso.stats.force) {\n  force = perso.stats.force;\n}',
          solution: 'const { nom, pv } = perso;\nlet force = perso.stats?.force ?? 0;',
          extract: ['nom', 'pv', 'force'],
          verifie: (v, code) => {
            if (!/(const|let)\s*\{/.test(code))
              return 'Extrais nom et pv en une ligne : const { nom, pv } = perso;';
            if (!/\?\./.test(code)) return 'Lis les stats sans if, avec le chaînage optionnel ?.';
            if (/\bif\s*\(/.test(code)) return 'Plus de if : ?. et ?? suffisent.';
            if (v.nom !== 'Zoe' || v.pv !== 100 || v.force !== 0)
              return 'Le comportement a changé ! Attendu : nom "Zoe", pv 100, force 0.';
            return true;
          },
          indice: 'const { nom, pv } = perso; let force = perso.stats?.force ?? 0;',
        },
        {
          type: 'lire',
          enonce: `Lis la fiche de vol <b>en entier</b>, puis remplace les trois <code>___</code> :
          l'opérateur de copie, la méthode qui liste les propriétés, et l'opérateur de secours.`,
          codeInitial: `// ── La fiche de vol ──────────────────────
const base = { espece: "chouette hulotte", envergure: 95 };

// La fiche complète : une COPIE de base + le surnom
const fiche = { ___base, surnom: "Minerve" };

// Combien de renseignements sur la fiche ?
const nb = Object.___(fiche).length;

// Le cri, pas encore renseigné : "?" par défaut
const cri = fiche.cri ___ "?";
parle(fiche.surnom + " : " + nb + " infos");`,
          solution: `const base = { espece: "chouette hulotte", envergure: 95 };
const fiche = { ...base, surnom: "Minerve" };
const nb = Object.keys(fiche).length;
const cri = fiche.cri ?? "?";
parle(fiche.surnom + " : " + nb + " infos");`,
          extract: ['fiche', 'nb', 'cri'],
          verifie: v => {
            if (!v.fiche || v.fiche.surnom !== 'Minerve' || v.fiche.espece !== 'chouette hulotte')
              return 'fiche doit copier base (spread ...) et ajouter le surnom.';
            if (v.nb !== 3) return 'La fiche a 3 propriétés : Object.keys(fiche).length.';
            if (v.cri !== '?') return 'fiche.cri est absent : ?? "?" fournit le secours.';
            return true;
          },
          indice: "Trous dans l'ordre : ... (spread), keys, ?? (coalescence).",
        },
        {
          type: 'predire',
          enonce: `<code>const sac = { n: 2, prendre() { this.n = this.n + 1; } };
          sac.prendre();</code> — que vaut <code>sac.n</code> ?`,
          options: ['2', '3', 'undefined'],
          bonne: 1,
          explication:
            "Dans la méthode, this désigne l'objet sac : this.n passe de 2 à 3. Les objets portent leurs données ET leurs actions.",
        },
      ],
      codeInitial: `// ─── LE GRIMOIRE DE LA CHOUETTE ─────────────────────
// mission : { nom, perchoir? } — le perchoir manque
// parfois ! Perchoir par défaut : la case (1, 0).

// 1. EXTRAIRE — le nom, par destructuring
let nom = "";

// 2. LIRE PRUDEMMENT — x et y du perchoir
//    (?. et ?? : aucun plantage possible)
let x = mission.perchoir.x;
let y = mission.perchoir.y;

// 3. ARCHIVER — fiche : copie de mission (spread)
//    complétée par prete: true
let fiche = mission;
`,
      indice:
        'Étape 1 : const { nom } = mission;. Étape 2 : mission.perchoir?.x ?? 1 et mission.perchoir?.y ?? 0. Étape 3 : { ...mission, prete: true }.',
      solution: `// 1. EXTRAIRE
const { nom } = mission;

// 2. LIRE PRUDEMMENT
let x = mission.perchoir?.x ?? 1;
let y = mission.perchoir?.y ?? 0;

// 3. ARCHIVER
let fiche = { ...mission, prete: true };`,
      requis: [
        { re: /(const|let)\s*\{/, msg: 'Étape 1 : extrais le nom par destructuring !' },
        { re: /\?\./, msg: 'Étape 2 : lis le perchoir sans planter, avec ?. !' },
        { re: /\?\?/, msg: 'Étape 2 : fournis la case par défaut avec ?? !' },
        { re: /\.\.\./, msg: 'Étape 3 : copie la mission avec le spread { ...mission, … } !' },
      ],
      scenarios: [
        {
          label: 'mission complète, perchoir en (4, 2)',
          env: { mission: { nom: 'Nuit claire', perchoir: { x: 4, y: 2 } } },
          etang: etang(6, 4, 0, 0, [
            [0, 0],
            [4, 2, 'mouche'],
          ]),
        },
        {
          label: 'grimoire incomplet : pas de perchoir → (1, 0)',
          env: { mission: { nom: 'Brume' } },
          etang: etang(5, 2, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'perchoir en (2, 1)',
          env: { mission: { nom: 'Pleine lune', perchoir: { x: 2, y: 1 } } },
          etang: etang(5, 3, 0, 0, [
            [0, 0],
            [2, 1, 'mouche'],
          ]),
        },
      ],
      extract: ['nom', 'x', 'y', 'fiche'],
      after(v, sim) {
        if (typeof v.nom !== 'string' || v.nom.length === 0)
          return 'nom doit contenir le nom de la mission (destructuring, étape 1).';
        if (typeof v.x !== 'number' || typeof v.y !== 'number')
          return 'x et y doivent être des nombres — pense au défaut ?? quand le perchoir manque.';
        if (!v.fiche || typeof v.fiche !== 'object')
          return 'fiche doit être un objet (la copie enrichie de mission).';
        if (v.fiche.prete !== true) return 'La fiche doit porter prete: true (étape 3).';
        allerA(sim, v.x, v.y);
      },
      check(sim, v, env) {
        const xa = env.mission.perchoir?.x ?? 1;
        const ya = env.mission.perchoir?.y ?? 0;
        if (v.nom !== env.mission.nom)
          return `nom devrait valoir "${env.mission.nom}" — extrais-le de la mission, sans le recopier en dur.`;
        if (v.fiche.nom !== env.mission.nom)
          return 'La fiche doit copier TOUTES les propriétés de la mission (spread), dont son nom.';
        if (env.mission.perchoir === v.fiche.perchoir && v.fiche === env.mission)
          return 'fiche doit être une COPIE ({ ...mission, … }), pas la mission elle-même !';
        if (sim.mangees > 0) return true;
        return `La chouette est en (${sim.frog.x},${sim.frog.y}), mais la clé est en (${xa},${ya}). Relis l'étape 2 (?? pour le défaut).`;
      },
      bravo(v) {
        return `🦉🏅 Mission « ${echapper(v.nom)} » archivée ! Extraire, lire défensivement,
        copier sans casser : tu sais maintenant manipuler les données comme elles arrivent
        vraiment — incomplètes. Fin du monde des objets 🧩`;
      },
    },
  ],
};
