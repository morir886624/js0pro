// Monde 5 (piste js). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA } from '../_helpers.js';

export default {
  id: 5,
  piste: 'js',
  nom: 'Les tableaux',
  emoji: '🗂️',
  description: 'index, push, map, filter, reduce, find, indexOf, sort',
  mascotte: {
    emoji: '🐟',
    nom: 'le poisson',
    verbe: 'nage()',
    butin: '🦐',
    danger: '🦈',
    pouvoir:
      'Le poisson nage dans un banc — un tableau ! Index, push, map, filter, reduce : manipule des listes entières pour le mener aux crevettes 🦐 en évitant le brochet 🦈.',
    bulleMiam: 'Une crevette ! 🦐',
    bulleDanger: 'Le brochet ! 🦈',
    msgDanger: '🦈 Glups ! Le brochet guettait sur cette case et a gobé le poisson !',
    msgHorsLimites: "😱 Le poisson a sauté hors de l'étang ! Vérifie tes valeurs.",
    msgChute: x =>
      `🦈 La case ${x} est en eau libre, là où rôde le brochet ! Le poisson doit rester dans les herbiers.`,
  },
  memo: `
    <h3>Lire et écrire</h3>
    <pre>t[0]                  // premier (les index partent de 0)
t[t.length - 1]       // dernier
t.length              // nombre d'éléments
t.push(x)  t.pop()    // ajouter à la fin / retirer le dernier</pre>
    <h3>Les trois grandes</h3>
    <pre>t.map(x => x * 2)             // TRANSFORMER chaque élément
t.filter(x => x > 3)          // GARDER ceux qui passent
t.reduce((a, x) => a + x, 0)  // RÉSUMER en une seule valeur</pre>
    <h3>Interroger</h3>
    <pre>t.find(x => …)      // premier qui passe (sinon undefined)
t.some(x => …)      // au moins un ? → true/false
t.every(x => …)     // tous ? → true/false
t.includes(v)       // v est dedans ? ; t.indexOf(v) → sa position
t.sort((a, b) => a - b)   // tri numérique croissant</pre>
    <h3>Pièges classiques</h3>
    <p>Les index partent de 0 (dernier = <code>length - 1</code>).
    <code>sort()</code> sans comparaison trie comme du texte (10 avant 2).
    <code>map</code>/<code>filter</code> renvoient un NOUVEAU tableau — l'original
    reste intact.</p>`,
  niveaux: [
    {
      titre: 'Index et length',
      lecon: `📖 Un <b>tableau</b> range plusieurs valeurs dans une seule variable :
      <code>let cases = [5, 2, 7];</code>
      On accède à un élément par son <b>index</b> (à partir de 0) : <code>cases[0]</code> vaut 5.
      <code>cases.length</code> donne le nombre d'éléments — le dernier est donc <code>cases[cases.length - 1]</code>.
      <br><br>💼 <b>Dans une vraie appli :</b> presque toutes les données sont des listes —
      messages d'un chat, produits d'une boutique, photos d'un album. « Le premier », « le
      dernier », « combien ? » : ces trois questions se posent des centaines de fois par jour,
      et <code>[0]</code>, <code>[length - 1]</code> et <code>.length</code> y répondent.`,
      objectif: `Le tableau <code>cases</code> change à chaque situation. La crevette 🦐 attend toujours sur
      la case du <b>dernier élément</b> du tableau. Range-la dans <code>derniere</code> !`,
      decortiquer: [
        {
          titre: 'Accéder par index',
          code: `let cases = [5, 2, 7];   // trois éléments
cases[0]                 // 5  (l'index commence à 0)
cases.length             // 3  (nombre d'éléments)
cases[cases.length - 1]  // 7  (le dernier)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>[10, 20, 30][1]</code> ?`,
          options: ['10', '20', '30'],
          bonne: 1,
          explication: "L'index 1 désigne le DEUXIÈME élément (on compte à partir de 0) : 20.",
        },
        {
          type: 'completer',
          enonce: `Complète l'index pour lire le <b>premier</b> élément.`,
          extract: ['premier'],
          codeInitial: 'let t = [4, 8, 15];\nlet premier = t[___];',
          solution: 'let t = [4, 8, 15];\nlet premier = t[0];',
          verifie: v => v.premier === 4 || "Le premier élément est à l'index 0.",
          indice: 'Le tout premier index est 0 : t[0].',
        },
        {
          type: 'bug',
          enonce: `Le joueur veut le <b>dernier</b> élément mais dépasse le tableau (undefined). Corrige.`,
          extract: ['dernier'],
          codeInitial: 'let t = [3, 6, 9];\nlet dernier = t[t.length];',
          solution: 'let t = [3, 6, 9];\nlet dernier = t[t.length - 1];',
          verifie: v => v.dernier === 9 || 't.length vaut 3, mais le dernier index est length - 1.',
          indice: 'Le dernier index est t.length - 1, pas t.length.',
        },
        {
          type: 'ecrire',
          enonce: `Range dans <code>taille</code> le <b>nombre d'éléments</b> de <code>[1, 2, 3, 4]</code>.`,
          extract: ['taille'],
          codeInitial: '// let taille = ...\n',
          solution: 'let taille = [1, 2, 3, 4].length;',
          verifie: (v, code) =>
            (v.taille === 4 && /\.length/.test(code)) ||
            'Utilise .length pour compter les éléments.',
          indice: 'let taille = [1, 2, 3, 4].length;',
        },
      ],
      codeInitial:
        '// La crevette est sur la case du DERNIER élément du tableau.\n// Attention : la taille du tableau change selon la situation !\n\nlet derniere = cases[0];\n',
      indice: 'Le dernier index est length - 1 : cases[cases.length - 1].',
      solution: 'let derniere = cases[cases.length - 1];',
      requis: [
        { re: /\.length/, msg: 'Utilise cases.length pour trouver le dernier élément !' },
        { re: /cases\s*\[/, msg: 'Accède au tableau avec les crochets : cases[...]' },
      ],
      scenarios: [
        {
          label: 'cases vaut [5, 2, 7]',
          env: { cases: [5, 2, 7] },
          etang: etang(9, 1, 0, 0, [
            [0, 0],
            [7, 0, 'mouche'],
          ]),
        },
        {
          label: 'cases vaut [3, 1]',
          env: { cases: [3, 1] },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['derniere'],
      after(v, sim) {
        if (typeof v.derniere !== 'number')
          return 'derniere doit contenir un nombre pris dans le tableau.';
        allerA(sim, v.derniere, 0);
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        return `Le poisson a nagé jusqu'à la case ${sim.frog.x}, mais le dernier élément du tableau est ${env.cases[env.cases.length - 1]}.`;
      },
    },
    {
      titre: 'Ajouter avec push',
      lecon: `📖 Un tableau peut <b>grandir</b> : <code>tableau.push(valeur)</code> ajoute
      la valeur <b>à la fin</b> du tableau.
      <code>let sac = [1]; sac.push(2);</code> → sac vaut [1, 2].
      (À l'inverse, <code>tableau.pop()</code> retire le dernier élément.)
      <br><br>💼 <b>Dans une vraie appli :</b> les listes se construisent au fil de l'eau :
      chaque message envoyé fait un <code>push</code> dans la conversation, chaque article
      ajouté un <code>push</code> dans le panier, chaque action un <code>push</code> dans
      l'historique (et <code>pop</code> pour « Annuler » !).`,
      objectif: `Le tableau <code>chemin</code> contient déjà la case 2. Ajoute les cases <b>4</b> puis <b>6</b>
      avec <code>push</code> : le poisson suivra le chemin complet et gobera les 3 crevettes !`,
      decortiquer: [
        {
          titre: 'Faire grandir un tableau',
          code: `let sac = [1];
sac.push(2);   // ajoute à la FIN → [1, 2]
sac.push(3);   // → [1, 2, 3]
sac.pop();     // retire le dernier → [1, 2]`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Après <code>let a = [1, 2]; a.push(9);</code>, <code>a</code> vaut… ?`,
          options: ['[9, 1, 2]', '[1, 2, 9]', '[1, 9, 2]'],
          bonne: 1,
          explication: 'push ajoute TOUJOURS à la fin : [1, 2, 9].',
        },
        {
          type: 'completer',
          enonce: `Complète pour ajouter <b>8</b> à la fin (liste doit valoir [5, 8]).`,
          extract: ['liste'],
          codeInitial: 'let liste = [5];\nliste.push(___);',
          solution: 'let liste = [5];\nliste.push(8);',
          verifie: v => JSON.stringify(v.liste) === '[5,8]' || 'liste doit valoir [5, 8].',
          indice: 'Passe 8 à push : liste.push(8);',
        },
        {
          type: 'bug',
          enonce: `Le joueur a écrit des crochets au lieu des parenthèses : rien n'est ajouté. Corrige.`,
          extract: ['liste'],
          codeInitial: 'let liste = [1];\nliste.push[2];',
          solution: 'let liste = [1];\nliste.push(2);',
          verifie: v =>
            JSON.stringify(v.liste) === '[1,2]' ||
            'push est une fonction : appelle-la avec des parenthèses.',
          indice: "push s'appelle avec des parenthèses : liste.push(2);",
        },
        {
          type: 'ecrire',
          enonce: `Pars de <code>[2]</code>, ajoute <b>4</b> puis <b>6</b> avec push (→ [2, 4, 6]).`,
          extract: ['chemin'],
          codeInitial: 'let chemin = [2];\n// ajoute 4 puis 6\n',
          solution: 'let chemin = [2];\nchemin.push(4);\nchemin.push(6);',
          verifie: (v, code) =>
            (JSON.stringify(v.chemin) === '[2,4,6]' && /\.push/.test(code)) ||
            'chemin doit devenir [2, 4, 6].',
          indice: 'chemin.push(4); puis chemin.push(6);',
        },
      ],
      codeInitial:
        '// Le chemin contient déjà la case 2.\n// Ajoute 4 puis 6 à la fin du tableau.\n\n',
      indice:
        "chemin.push(4); puis chemin.push(6);  — l'ordre compte, le chemin doit être [2, 4, 6].",
      solution: 'chemin.push(4);\nchemin.push(6);',
      requis: [
        { re: /\.push\s*\(/, msg: 'Utilise chemin.push(...) pour ajouter des cases au chemin !' },
      ],
      etang: etang(8, 1, 0, 0, [
        [0, 0],
        [2, 0, 'mouche'],
        [4, 0, 'mouche'],
        [6, 0, 'mouche'],
      ]),
      api(sim) {
        sim.chemin = [2];
        return { chemin: sim.chemin };
      },
      after(v, sim) {
        if (JSON.stringify(sim.chemin) !== JSON.stringify([2, 4, 6]))
          return `Le chemin devrait être [2, 4, 6], mais il vaut [${sim.chemin.join(', ')}]. Ajoute 4 puis 6 avec push !`;
        for (const x of sim.chemin) allerA(sim, x, 0);
      },
      check(sim) {
        if (sim.mangees === 3) return true;
        return "Le poisson n'a pas gobé les 3 crevettes du chemin.";
      },
    },
    {
      titre: 'Transformer avec map',
      lecon: `📖 <code>map</code> fabrique un <b>nouveau tableau</b> en transformant chaque élément :
      <code>let doubles = [1, 2, 3].map(n =&gt; n * 2);</code> → [2, 4, 6]
      La fonction fléchée est appliquée à chaque élément, un par un.
      Le tableau d'origine n'est pas modifié.
      <br><br>💼 <b>Dans une vraie appli :</b> <code>map</code> transforme les données brutes en
      affichage : les prix en prix TTC, les dates en « il y a 2 h », les objets d'une API en
      lignes de tableau. En React, chaque liste à l'écran est littéralement un
      <code>donnees.map(d =&gt; …)</code>.`,
      objectif: `Les crevettes 🦐 sont sur les cases <b>doubles</b> de celles du tableau <code>nombres</code>.
      Crée <code>doubles</code> avec <code>map</code> : le poisson visitera chaque case du résultat.`,
      decortiquer: [
        {
          titre: 'Transformer chaque élément',
          code: `let n = [1, 2, 3];
let d = n.map(x => x * 2);   // nouveau tableau [2, 4, 6]
// n reste [1, 2, 3] : l'original n'est pas modifié`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que donne <code>[1, 2, 3].map(x => x + 1)</code> ?`,
          options: ['[1, 2, 3]', '[2, 3, 4]', '6'],
          bonne: 1,
          explication: 'map applique x + 1 à chaque élément : [2, 3, 4].',
        },
        {
          type: 'completer',
          enonce: `Complète l'opérateur pour <b>tripler</b> chaque élément (→ [3, 6, 9]).`,
          extract: ['triples'],
          codeInitial: 'let t = [1, 2, 3];\nlet triples = t.map(x => x ___ 3);',
          solution: 'let t = [1, 2, 3];\nlet triples = t.map(x => x * 3);',
          verifie: v => JSON.stringify(v.triples) === '[3,6,9]' || 'triples doit valoir [3, 6, 9].',
          indice: 'Multiplie par 3 : x => x * 3.',
        },
        {
          type: 'bug',
          enonce: `Avec des accolades, la fléchée oublie le <code>return</code> : le résultat est vide. Corrige.`,
          extract: ['r'],
          codeInitial: 'let t = [1, 2, 3];\nlet r = t.map(x => { x * 2 });',
          solution: 'let t = [1, 2, 3];\nlet r = t.map(x => x * 2);',
          verifie: v =>
            JSON.stringify(v.r) === '[2,4,6]' ||
            'Avec des accolades il faudrait return ; enlève-les : x => x * 2.',
          indice: 'Sans accolades, la fléchée renvoie directement : x => x * 2.',
        },
        {
          type: 'ecrire',
          enonce: `Avec <code>map</code>, crée <code>carres</code> = le carré de chaque élément de <code>[2, 3, 4]</code> (→ [4, 9, 16]).`,
          extract: ['carres'],
          codeInitial: '// let carres = ...\n',
          solution: 'let carres = [2, 3, 4].map(x => x * x);',
          verifie: (v, code) =>
            (JSON.stringify(v.carres) === '[4,9,16]' && /\.map/.test(code)) ||
            'carres doit valoir [4, 9, 16].',
          indice: 'let carres = [2, 3, 4].map(x => x * x);',
        },
      ],
      codeInitial:
        '// Les crevettes sont sur les cases doubles des valeurs de nombres.\n// Crée le tableau doubles avec map !\n\nlet doubles = nombres;\n',
      indice:
        'let doubles = nombres.map(n => n * 2);  — chaque élément est multiplié par 2 dans le nouveau tableau.',
      solution: 'let doubles = nombres.map(n => n * 2);',
      requis: [{ re: /\.map\s*\(/, msg: 'Utilise la méthode map pour transformer le tableau !' }],
      scenarios: [
        {
          label: 'nombres vaut [1, 2, 3]',
          env: { nombres: [1, 2, 3] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
            [4, 0, 'mouche'],
            [6, 0, 'mouche'],
          ]),
        },
        {
          label: 'nombres vaut [2, 3]',
          env: { nombres: [2, 3] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [4, 0, 'mouche'],
            [6, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['doubles'],
      after(v, sim, env) {
        const attendu = env.nombres.map(n => n * 2);
        if (!Array.isArray(v.doubles) || JSON.stringify(v.doubles) !== JSON.stringify(attendu))
          return `doubles devrait valoir [${attendu.join(', ')}]. Utilise map avec n => n * 2 !`;
        for (const x of v.doubles) allerA(sim, x, 0);
      },
      check(sim, v, env) {
        if (sim.mangees === env.nombres.length) return true;
        return "Le poisson n'a pas visité toutes les cases du tableau transformé.";
      },
    },
    {
      titre: 'Filtrer avec filter',
      lecon: `📖 <code>filter</code> fabrique un nouveau tableau en <b>gardant seulement</b>
      les éléments qui passent un test :
      <code>let petits = [3, 8, 1].filter(n =&gt; n &lt; 5);</code> → [3, 1]
      Au passage : <code>n % 2</code> donne le <b>reste</b> de la division par 2 — il vaut 0 si n est pair !
      <br><br>💼 <b>Dans une vraie appli :</b> chaque case à cocher d'une boutique (« en stock »,
      « moins de 50 € »), chaque onglet « non lus », chaque barre de recherche est un
      <code>filter</code> sur la liste complète. Filtrer sans toucher à l'original permet
      d'enlever le filtre… et de tout retrouver.`,
      objectif: `Seules les cases <b>paires</b> du tableau <code>nombres</code> ont un herbier avec une crevette 🦐.
      Crée le tableau <code>pairs</code> avec <code>filter</code> : le poisson visitera chaque case gardée.`,
      decortiquer: [
        {
          titre: 'Garder certains éléments',
          code: `let n = [3, 8, 1];
let petits = n.filter(x => x < 5);   // garde ceux qui passent le test → [3, 1]
8 % 2                                // 0 → pair ; 7 % 2 vaut 1 → impair`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que donne <code>[5, 2, 9, 1].filter(x => x &gt; 3)</code> ?`,
          options: ['[5, 9]', '[2, 1]', '[5, 2, 9, 1]'],
          bonne: 0,
          explication: 'filter garde ceux dont le test est vrai : 5 et 9 sont > 3.',
        },
        {
          type: 'predire',
          enonce: `Que vaut <code>6 % 2</code> ?`,
          options: ['0', '1', '3'],
          bonne: 0,
          explication: '6 est pair : le reste de sa division par 2 est 0.',
        },
        {
          type: 'completer',
          enonce: `Complète le test pour garder les nombres <b>pairs</b> (reste nul).`,
          extract: ['pairs'],
          codeInitial: 'let t = [3, 4, 7, 2];\nlet pairs = t.filter(x => x % 2 ___ 0);',
          solution: 'let t = [3, 4, 7, 2];\nlet pairs = t.filter(x => x % 2 === 0);',
          verifie: v =>
            JSON.stringify(v.pairs) === '[4,2]' ||
            'Garde les x dont le reste par 2 vaut 0 : x % 2 === 0.',
          indice: "Teste l'égalité avec === : x % 2 === 0.",
        },
        {
          type: 'ecrire',
          enonce: `Avec <code>filter</code>, garde dans <code>grands</code> les éléments de <code>[2, 9, 4, 7]</code> <b>&gt; 5</b> (→ [9, 7]).`,
          extract: ['grands'],
          codeInitial: '// let grands = ...\n',
          solution: 'let grands = [2, 9, 4, 7].filter(x => x > 5);',
          verifie: (v, code) =>
            (JSON.stringify(v.grands) === '[9,7]' && /\.filter/.test(code)) ||
            'grands doit valoir [9, 7].',
          indice: 'let grands = [2, 9, 4, 7].filter(x => x > 5);',
        },
      ],
      codeInitial:
        '// Garde seulement les nombres pairs (reste de la division par 2 égal à 0).\n\nlet pairs = nombres;\n',
      indice:
        'let pairs = nombres.filter(n => n % 2 === 0);  — le test n % 2 === 0 garde les nombres pairs.',
      solution: 'let pairs = nombres.filter(n => n % 2 === 0);',
      requis: [
        { re: /\.filter\s*\(/, msg: 'Utilise la méthode filter pour garder certains éléments !' },
        { re: /%/, msg: 'Teste la parité avec le reste de division : n % 2 === 0' },
      ],
      scenarios: [
        {
          label: 'nombres vaut [3, 4, 7, 2]',
          env: { nombres: [3, 4, 7, 2] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [4, 0, 'mouche'],
            [2, 0, 'mouche'],
          ]),
        },
        {
          label: 'nombres vaut [5, 6, 1, 8]',
          env: { nombres: [5, 6, 1, 8] },
          etang: etang(10, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
            [8, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['pairs'],
      after(v, sim, env) {
        const attendu = env.nombres.filter(n => n % 2 === 0);
        if (!Array.isArray(v.pairs) || JSON.stringify(v.pairs) !== JSON.stringify(attendu))
          return `pairs devrait valoir [${attendu.join(', ')}]. Garde les éléments dont n % 2 === 0 !`;
        for (const x of v.pairs) allerA(sim, x, 0);
      },
      check(sim, v, env) {
        if (sim.mangees === env.nombres.filter(n => n % 2 === 0).length) return true;
        return "Le poisson n'a pas visité toutes les cases paires.";
      },
    },
    {
      titre: 'Résumer avec reduce',
      lecon: `📖 <code>reduce</code> <b>résume</b> un tableau en une seule valeur :
      <code>let total = [1, 2, 3].reduce((acc, n) =&gt; acc + n, 0);</code> → 6
      <code>acc</code> est l'accumulateur (il démarre à 0, le 2e argument),
      et à chaque élément, on renvoie sa nouvelle valeur.
      <br><br>💼 <b>Dans une vraie appli :</b> le total du panier, la moyenne des notes,
      le temps total d'une playlist : chaque fois qu'une liste devient UN chiffre,
      c'est un <code>reduce</code>. C'est la méthode des récapitulatifs et des statistiques.`,
      objectif: `Le tableau <code>nombres</code> contient les longueurs des coups de nageoire du poisson.
      Calcule <code>total</code> avec <code>reduce</code> : la crevette 🦐 attend sur la case du total !`,
      decortiquer: [
        {
          titre: 'Résumer en une seule valeur',
          code: `let n = [1, 2, 3];
let total = n.reduce((acc, x) => acc + x, 0);  // 6
// acc démarre à 0 (2e argument) et accumule à chaque élément`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que vaut <code>[1, 2, 3, 4].reduce((a, n) => a + n, 0)</code> ?`,
          options: ['4', '10', '24'],
          bonne: 1,
          explication: 'reduce additionne tout : 1 + 2 + 3 + 4 = 10.',
        },
        {
          type: 'completer',
          enonce: `Complète l'opérateur pour <b>additionner</b> le tableau (→ 9).`,
          extract: ['total'],
          codeInitial: 'let t = [2, 3, 4];\nlet total = t.reduce((acc, n) => acc ___ n, 0);',
          solution: 'let t = [2, 3, 4];\nlet total = t.reduce((acc, n) => acc + n, 0);',
          verifie: v => v.total === 9 || 'La somme de [2, 3, 4] vaut 9.',
          indice: 'Accumule avec + : acc + n.',
        },
        {
          type: 'bug',
          enonce: `Le joueur voulait la somme mais a écrit <code>-</code> : le total est négatif. Corrige.`,
          extract: ['s'],
          codeInitial: 'let t = [1, 2, 3];\nlet s = t.reduce((a, n) => a - n, 0);',
          solution: 'let t = [1, 2, 3];\nlet s = t.reduce((a, n) => a + n, 0);',
          verifie: v => v.s === 6 || 'Pour additionner, utilise + : 0 + 1 + 2 + 3 = 6.',
          indice: "Remplace le - par un + dans l'accumulateur.",
        },
        {
          type: 'ecrire',
          enonce: `Avec <code>reduce</code>, calcule le <code>produit</code> de <code>[2, 3, 4]</code> (→ 24), en partant de <b>1</b>.`,
          extract: ['produit'],
          codeInitial: '// let produit = ...\n',
          solution: 'let produit = [2, 3, 4].reduce((a, n) => a * n, 1);',
          verifie: (v, code) =>
            (v.produit === 24 && /\.reduce/.test(code)) ||
            "2 × 3 × 4 = 24 ; pense à démarrer l'accumulateur à 1.",
          indice: 'let produit = [2, 3, 4].reduce((a, n) => a * n, 1);',
        },
      ],
      codeInitial: '// Additionne tous les éléments du tableau avec reduce.\n\nlet total = 0;\n',
      indice:
        'let total = nombres.reduce((acc, n) => acc + n, 0);  — acc accumule la somme, en partant de 0.',
      solution: 'let total = nombres.reduce((acc, n) => acc + n, 0);',
      requis: [
        { re: /\.reduce\s*\(/, msg: 'Utilise la méthode reduce pour additionner le tableau !' },
      ],
      scenarios: [
        {
          label: 'nombres vaut [1, 2, 3]',
          env: { nombres: [1, 2, 3] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [6, 0, 'mouche'],
          ]),
        },
        {
          label: 'nombres vaut [2, 2]',
          env: { nombres: [2, 2] },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [4, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['total'],
      after(v, sim) {
        if (typeof v.total !== 'number')
          return 'total doit contenir un nombre calculé avec reduce.';
        allerA(sim, v.total, 0);
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        const attendu = env.nombres.reduce((a, n) => a + n, 0);
        return `Le poisson a nagé jusqu'à la case ${sim.frog.x}, mais la somme du tableau vaut ${attendu}.`;
      },
      bravo() {
        return '🎉 reduce maîtrisé ! Encore deux bancs de crevettes à explorer…';
      },
    },
    {
      titre: 'Chercher : find, some, every',
      lecon: `📖 Trois méthodes qui <b>interrogent</b> un tableau avec une condition :
      <code>find</code> renvoie le <b>premier élément</b> qui correspond (ou <code>undefined</code>) ;
      <code>some</code> renvoie <code>true</code> si <b>au moins un</b> correspond ;
      <code>every</code> renvoie <code>true</code> si <b>tous</b> correspondent.
      <br><br>💼 <b>Dans une vraie appli :</b> <code>find</code> retrouve l'utilisateur par son
      identifiant, <code>every</code> vérifie que tous les champs du formulaire sont remplis
      avant d'activer « Envoyer », <code>some</code> détecte s'il reste au moins une tâche
      en retard pour afficher l'alerte.`,
      objectif: `Le tableau <code>cases</code> liste des numéros de cases. Avec <code>find</code>,
      trouve la <b>première</b> case supérieure ou égale à <code>4</code> et range-la dans <code>cible</code> :
      le poisson y nagera chercher la crevette 🦐.`,
      decortiquer: [
        {
          titre: 'Trouver, ou vérifier',
          code: `const notes = [8, 12, 15, 6];
notes.find(n => n >= 10);            // 12 (le premier qui passe)
notes.some(n => n >= 10);           // true (au moins une note ≥ 10)
notes.every(n => n >= 10);          // false (6 ne passe pas)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que renvoie <code>[5, 8, 2].find(n => n > 6)</code> ?`,
          options: ['true', '8', '[8]'],
          bonne: 1,
          explication: 'find renvoie le PREMIER élément qui passe le test : 8.',
        },
        {
          type: 'predire',
          enonce: `Que renvoie <code>[2, 4, 6].every(n => n % 2 === 0)</code> ?`,
          options: ['true', 'false'],
          bonne: 0,
          explication: 'every vérifie que TOUS passent : ici tous sont pairs → true.',
        },
        {
          type: 'completer',
          enonce: `Vrai s'il existe <b>au moins un</b> nombre négatif : complète la méthode.`,
          extract: ['aNegatif'],
          codeInitial: 'const t = [3, -1, 5];\nlet aNegatif = t.___(n => n < 0);',
          solution: 'const t = [3, -1, 5];\nlet aNegatif = t.some(n => n < 0);',
          verifie: v => v.aNegatif === true || "some renvoie true dès qu'un élément passe le test.",
          indice: '« au moins un » = some : t.some(n => n < 0).',
        },
        {
          type: 'ecrire',
          enonce: `Avec <code>find</code>, range dans <code>premierGrand</code> le premier élément de <code>[2, 3, 9, 4]</code> qui dépasse 5.`,
          extract: ['premierGrand'],
          codeInitial: 'const vals = [2, 3, 9, 4];\n// let premierGrand = ...\n',
          solution: 'const vals = [2, 3, 9, 4];\nlet premierGrand = vals.find(n => n > 5);',
          verifie: (v, code) =>
            (v.premierGrand === 9 && /\.find\s*\(/.test(code)) ||
            'find doit renvoyer 9 (le premier > 5).',
          indice: 'let premierGrand = vals.find(n => n > 5);',
        },
      ],
      codeInitial:
        '// cases = tableau de numéros de cases.\n// Trouve la 1re case >= 4 avec find.\n\nlet cible = cases[0];\n',
      indice:
        'let cible = cases.find(c => c >= 4);  — find renvoie le premier élément qui passe le test.',
      solution: 'let cible = cases.find(c => c >= 4);',
      requis: [
        { re: /\.find\s*\(/, msg: 'Utilise la méthode find pour trouver la première case >= 4 !' },
      ],
      scenarios: [
        {
          label: 'cases vaut [1, 3, 5, 7]',
          env: { cases: [1, 3, 5, 7] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [5, 0, 'mouche'],
          ]),
        },
        {
          label: 'cases vaut [2, 4, 6]',
          env: { cases: [2, 4, 6] },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [4, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['cible'],
      after(v, sim) {
        if (typeof v.cible !== 'number')
          return 'cible doit être le numéro de case trouvé avec find.';
        allerA(sim, v.cible, 0);
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        const attendu = env.cases.find(c => c >= 4);
        return `Le poisson est sur la case ${sim.frog.x}, mais la première case ≥ 4 est ${attendu}.`;
      },
      bravo() {
        return "🎉 find, some, every : tu interroges un tableau en un clin d'œil !";
      },
    },
    {
      titre: 'Localiser et trier : indexOf, includes, sort',
      lecon: `📖 <code>includes(x)</code> répond <code>true</code>/<code>false</code> : « x est-il dans le tableau ? » ;
      <code>indexOf(x)</code> renvoie sa <b>position</b> (ou <code>-1</code> s'il est absent) ;
      <code>sort</code> <b>range</b> le tableau. ⚠️ Pour des nombres, il faut lui donner
      une comparaison : <code>tab.sort((a, b) =&gt; a - b)</code> (sans elle, il trie comme du texte !).
      <br><br>💼 <b>Dans une vraie appli :</b> « trier par prix », « trier par date », « ce pseudo
      est-il déjà pris ? » : <code>sort</code> et <code>includes</code> sont derrière la moitié
      des écrans de liste. Et le tri « texte » qui place 10 avant 2 est un bug réellement
      croisé sur de vrais sites marchands.`,
      objectif: `Une crevette 🦐 se cache dans le tableau <code>cases</code>, à la valeur <code>secret</code>.
      Avec <code>indexOf</code>, trouve la <b>position</b> de <code>secret</code> dans <code>cases</code> : le poisson nagera jusqu'à cette case.`,
      decortiquer: [
        {
          titre: 'Où est-ce, et est-ce là ?',
          code: `const lettres = ["a", "b", "c"];
lettres.indexOf("b");        // 1 (sa position)
lettres.indexOf("z");        // -1 (absent)
lettres.includes("c");       // true

[3, 1, 2].sort((a, b) => a - b);   // [1, 2, 3] (comparaison numérique)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que renvoie <code>["x", "y", "z"].indexOf("z")</code> ?`,
          options: ['1', '2', '3'],
          bonne: 1,
          explication: 'Les positions commencent à 0 : x=0, y=1, z=2.',
        },
        {
          type: 'predire',
          enonce: `Que renvoie <code>[1, 2, 3].includes(5)</code> ?`,
          options: ['true', 'false', '-1'],
          bonne: 1,
          explication: "5 n'est pas dans le tableau : includes renvoie false.",
        },
        {
          type: 'completer',
          enonce: `Trie <code>[3, 1, 2]</code> en ordre croissant : complète la comparaison.`,
          extract: ['triees'],
          codeInitial: 'let triees = [3, 1, 2].sort((a, b) => a ___ b);',
          solution: 'let triees = [3, 1, 2].sort((a, b) => a - b);',
          verifie: v =>
            (Array.isArray(v.triees) && v.triees[0] === 1 && v.triees[2] === 3) ||
            "La comparaison numérique croissante s'écrit a - b.",
          indice: 'Pour trier des nombres en croissant : (a, b) => a - b.',
        },
        {
          type: 'bug',
          enonce: `Ce tri de nombres est faux (il trie comme du texte : 10 avant 2). Ajoute la comparaison.`,
          extract: ['t'],
          codeInitial: 'let t = [10, 2, 30].sort();',
          solution: 'let t = [10, 2, 30].sort((a, b) => a - b);',
          verifie: v =>
            (Array.isArray(v.t) && v.t[0] === 2 && v.t[1] === 10) ||
            'Sans comparaison, sort() range "10" avant "2". Ajoute (a, b) => a - b.',
          indice: 'Donne une fonction de comparaison : sort((a, b) => a - b).',
        },
      ],
      codeInitial:
        "// cases = tableau de nombres, secret = une valeur qui s'y trouve.\n// Trouve la POSITION de secret dans cases.\n\nlet cible = 0;\n",
      indice:
        "let cible = cases.indexOf(secret);  — indexOf renvoie la position (l'index) de la valeur.",
      solution: 'let cible = cases.indexOf(secret);',
      requis: [
        { re: /\.indexOf\s*\(/, msg: 'Utilise indexOf pour trouver la position de secret !' },
      ],
      scenarios: [
        {
          label: 'cases [3, 7, 5, 9], secret 5',
          env: { cases: [3, 7, 5, 9], secret: 5 },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
          ]),
        },
        {
          label: 'cases [8, 4, 6], secret 4',
          env: { cases: [8, 4, 6], secret: 4 },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['cible'],
      after(v, sim) {
        if (typeof v.cible !== 'number') return 'cible doit être la position trouvée avec indexOf.';
        allerA(sim, v.cible, 0);
      },
      check(sim, v, env) {
        if (sim.mangees > 0) return true;
        const attendu = env.cases.indexOf(env.secret);
        return `Le poisson est sur la case ${sim.frog.x}, mais secret (${env.secret}) est à la position ${attendu}.`;
      },
      bravo() {
        return "🎉 Localiser et trier, c'est acquis ! Dernier plongeon : le PROJET du banc 🐟";
      },
    },
    {
      titre: 'PROJET — Le sonar du banc',
      lecon: `🐟 Le sonar du banc crache ses relevés bruts : des demi-cases, avec des valeurs
      invalides au milieu (zéros, négatifs — un sonar, ça grésille). Ton travail : construire
      un <b>pipeline de données</b> qui nettoie, convertit, résume — puis envoie le poisson
      en tournée. C'est une chaîne : <code>filter</code> → <code>map</code> →
      <code>reduce</code>, chaque étape nourrissant la suivante.
      <br><br>💼 <b>Dans une vraie appli :</b> ce pipeline est LE geste quotidien du développeur :
      les données arrivent sales (API, capteurs, saisies), on les <b>filtre</b>, on les
      <b>transforme</b> pour l'affichage, on les <b>résume</b> pour le récapitulatif.
      Ce projet rassemble <b>tout le monde 5</b> : filter, map, reduce, length et le parcours.`,
      objectif: `Construis le pipeline : <code>valides</code> = les relevés <b>&gt; 0</b>
      (<code>filter</code>) ; <code>casesAVisiter</code> = chaque relevé <b>× 2</b>
      (<code>map</code>, les relevés sont en demi-cases) ; <code>total</code> = la somme des
      cases (<code>reduce</code>). Puis visite chaque case avec <code>nageA(...)</code> —
      le poisson gobera toutes les crevettes 🦐.`,
      decortiquer: [
        {
          titre: 'Le pipeline de données',
          code: `// Des données brutes à l'action, en chaîne :
const brutes = [1, -2, 3];
const valides = brutes.filter(n => n > 0);   // [1, 3]
const cases = valides.map(n => n * 2);       // [2, 6]
const total = cases.reduce((a, c) => a + c, 0); // 8
// Chaque étape produit un NOUVEAU tableau :
// les brutes restent intactes, on peut tout rejouer.`,
        },
        {
          titre: "L'ordre du pipeline compte",
          code: `// Filtrer PUIS transformer : on ne transforme que l'utile.
brutes.filter(n => n > 0).map(n => n * 2)   // ✓

// Transformer puis filtrer : -2 devient -4… et le test
// « > 0 » ne veut plus dire la même chose !
brutes.map(n => n * 2).filter(n => n > 0)   // piège`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Que donne <code>[1, -2, 2].filter(x =&gt; x &gt; 0).map(x =&gt; x * 2)</code> ?`,
          options: ['[2, 4]', '[2, -4, 4]', '[1, 2]'],
          bonne: 0,
          explication:
            'filter garde [1, 2], puis map double : [2, 4]. Le pipeline se lit de gauche à droite.',
        },
        {
          type: 'refactoriser',
          enonce: `Cette boucle mélange filtrage et transformation. Réécris-la en pipeline
          <code>filter</code> + <code>map</code> chaînés, sans boucle <code>for</code>
          (même résultat : <code>[50, 40]</code>).`,
          env: { vals: [2, 5, 4] },
          codeInitial:
            'let grands = [];\nfor (const n of vals) {\n  if (n > 3) {\n    grands.push(n * 10);\n  }\n}',
          solution: 'let grands = vals.filter(n => n > 3).map(n => n * 10);',
          extract: ['grands'],
          verifie: (v, code) => {
            if (!/\.filter\s*\(/.test(code)) return 'Le test « > 3 » devient un filter.';
            if (!/\.map\s*\(/.test(code)) return 'La transformation « × 10 » devient un map.';
            if (/\bfor\b/.test(code)) return 'Plus de boucle for : le pipeline fait tout.';
            if (JSON.stringify(v.grands) !== '[50,40]')
              return 'Le comportement a changé ! grands doit valoir [50, 40].';
            return true;
          },
          indice: 'let grands = vals.filter(n => n > 3).map(n => n * 10);',
        },
        {
          type: 'lire',
          enonce: `Lis le bulletin du banc <b>en entier</b>, puis remplace les trois
          <code>___</code> : le test qui écarte les pesées nulles, le point de départ de
          l'accumulateur, et la variable affichée.`,
          codeInitial: `// ── Le bulletin du banc ──────────────────
const pesees = [3, 0, 5, 2];

// On écarte les pesées nulles
const bonnes = pesees.filter(p => p ___ 0);

// Poids total du banc
const totalPoids = bonnes.reduce((acc, p) => acc + p, ___);

// La plus grosse prise (reduce peut AUSSI faire ça !)
const grosse = bonnes.reduce((m, p) => (p > m ? p : m), 0);

parle(___);   // affiche le poids total`,
          solution: `const pesees = [3, 0, 5, 2];
const bonnes = pesees.filter(p => p > 0);
const totalPoids = bonnes.reduce((acc, p) => acc + p, 0);
const grosse = bonnes.reduce((m, p) => (p > m ? p : m), 0);
parle(totalPoids);`,
          extract: ['bonnes', 'totalPoids', 'grosse'],
          verifie: (v, code) => {
            if (!Array.isArray(v.bonnes) || v.bonnes.length !== 3)
              return 'bonnes doit garder [3, 5, 2] : le test est p > 0.';
            if (v.totalPoids !== 10) return "totalPoids doit valoir 10 : l'accumulateur part de 0.";
            if (v.grosse !== 5) return 'grosse doit valoir 5 (la plus grosse pesée).';
            if (!/parle\s*\(\s*totalPoids\s*\)/.test(code))
              return 'Le dernier trou : affiche totalPoids avec parle(totalPoids).';
            return true;
          },
          indice:
            "Trous dans l'ordre : > (strictement positif), 0 (départ de l'accumulateur), totalPoids.",
        },
        {
          type: 'predire',
          enonce: `Après <code>const cases = valides.map(r =&gt; r * 2);</code>, que devient
          <code>valides</code> ?`,
          options: ['il est doublé aussi', 'il reste intact', 'il est vidé'],
          bonne: 1,
          explication:
            "map fabrique un NOUVEAU tableau : l'original n'est jamais modifié. C'est ce qui rend le pipeline rejouable et sûr.",
        },
      ],
      codeInitial: `// ─── LE SONAR DU BANC ───────────────────────────────
// releves : les relevés bruts du sonar, en DEMI-cases.
// Certains sont invalides : zéro ou négatifs !

// 1. VALIDER — garde seulement les relevés > 0
let valides = releves;

// 2. TRANSFORMER — demi-cases → cases (chacun × 2)
let casesAVisiter = valides;

// 3. RÉSUMER — la distance totale (somme des cases)
let total = 0;

// 4. AGIR — visite chaque case du banc
for (const c of casesAVisiter) {
  nageA(c);
}
`,
      indice:
        'Étape 1 : releves.filter(r => r > 0). Étape 2 : valides.map(r => r * 2). Étape 3 : casesAVisiter.reduce((acc, c) => acc + c, 0). La boucle de visite est déjà écrite.',
      solution: `// 1. VALIDER
let valides = releves.filter(r => r > 0);

// 2. TRANSFORMER
let casesAVisiter = valides.map(r => r * 2);

// 3. RÉSUMER
let total = casesAVisiter.reduce((acc, c) => acc + c, 0);

// 4. AGIR
for (const c of casesAVisiter) {
  nageA(c);
}`,
      requis: [
        { re: /\.filter\s*\(/, msg: 'Étape 1 : écarte les relevés invalides avec filter !' },
        { re: /\.map\s*\(/, msg: 'Étape 2 : convertis les demi-cases avec map !' },
        { re: /\.reduce\s*\(/, msg: 'Étape 3 : additionne avec reduce !' },
      ],
      scenarios: [
        {
          label: 'releves [1, -2, 3, 0, 2] → cases 2, 6, 4',
          env: { releves: [1, -2, 3, 0, 2] },
          etang: etang(8, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
            [6, 0, 'mouche'],
            [4, 0, 'mouche'],
          ]),
        },
        {
          label: 'releves [2, 0, 1] → cases 4, 2',
          env: { releves: [2, 0, 1] },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [4, 0, 'mouche'],
            [2, 0, 'mouche'],
          ]),
        },
        {
          label: 'releves [-1, 4] → case 8',
          env: { releves: [-1, 4] },
          etang: etang(10, 1, 0, 0, [
            [0, 0],
            [8, 0, 'mouche'],
          ]),
        },
      ],
      api(sim) {
        return { nageA: x => allerA(sim, x, 0) };
      },
      extract: ['valides', 'casesAVisiter', 'total'],
      check(sim, v, env) {
        const valides = env.releves.filter(r => r > 0);
        const attendues = valides.map(r => r * 2);
        const totalAttendu = attendues.reduce((a, c) => a + c, 0);
        if (!Array.isArray(v.valides) || JSON.stringify(v.valides) !== JSON.stringify(valides))
          return `valides devrait valoir [${valides.join(', ')}] : filtre les relevés > 0.`;
        if (
          !Array.isArray(v.casesAVisiter) ||
          JSON.stringify(v.casesAVisiter) !== JSON.stringify(attendues)
        )
          return `casesAVisiter devrait valoir [${attendues.join(', ')}] : chaque relevé × 2.`;
        if (v.total !== totalAttendu)
          return `total devrait valoir ${totalAttendu} (la somme des cases, via reduce).`;
        if (sim.mangees !== attendues.length)
          return `${sim.mangees} crevette(s) gobée(s) sur ${attendues.length} : visite chaque case du pipeline.`;
        return true;
      },
      bravo(v) {
        return `🐟🏅 Pipeline impeccable : ${v.valides.length} relevés retenus, ${v.total} cases
        parcourues au total ! Filtrer → transformer → résumer, c'est le trio qu'on retrouve dans
        tous les traitements de données du monde réel. Fin du monde des tableaux 🗂️`;
      },
    },
  ],
};
