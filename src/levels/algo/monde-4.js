// Monde 4 (piste algo). Déplacé depuis l'ancien src/levels.js — contenu inchangé.
import { etang, allerA, grenouille } from '../_helpers.js';

export default {
  id: 12,
  piste: 'algo',
  nom: 'Le tri',
  emoji: '📊',
  description: 'comparer, échanger, tri à bulles',
  mascotte: grenouille(
    "Remettre l'étang en ordre ! La grenouille compare, échange et trie les nénuphars comme un vrai algorithme de tri.",
  ),
  memo: `
    <h3>Comparer puis échanger</h3>
    <pre>if (b &lt; a) {
  const temp = a;
  a = b;
  b = temp;
}</pre>
    <h3>Le tri à bulles</h3>
    <pre>for (let i = 0; i &lt; t.length; i++) {
  for (let j = 0; j &lt; t.length - 1; j++) {
    if (t[j + 1] &lt; t[j]) { /* échanger */ }
  }
}</pre>
    <h3>La variable temporaire</h3>
    <p>Sans variable temporaire, la première valeur écrase la seconde avant qu'on ait pu la sauvegarder.
    <code>temp</code> sert de petit coffre-fort pendant l'échange.</p>
    <h3>Pièges classiques</h3>
    <p>On compare toujours des voisins dans le bon ordre. Et pour trier, il faut répéter la passe plusieurs fois,
    pas seulement une fois.</p>`,
  niveaux: [
    {
      titre: 'Comparer et échanger',
      lecon: `📖 Tous les algorithmes de tri reposent sur UNE brique :
      <b>comparer deux valeurs, et les échanger si elles sont dans le mauvais ordre</b>.
      <code>if (b &lt; a) { let temp = a; a = b; b = temp; }</code>
      Après ça, a contient forcément la plus petite des deux. C'est tout !`,
      objectif: `Les variables <code>a</code> et <code>b</code> contiennent deux cases.
      Si <code>b</code> est plus petite que <code>a</code>, échange-les : à la fin,
      <code>a</code> doit contenir la <b>plus petite</b> valeur — et la grenouille y sautera.`,
      decortiquer: [
        {
          titre: 'Comparer, échanger si besoin',
          code: `let a = 7, b = 3;
if (b < a) {                       // dans le mauvais ordre ?
  let temp = a; a = b; b = temp;   // on échange
}
// a vaut 3 (la plus petite), b vaut 7`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `La brique de base de tout tri, c'est… ?`,
          options: [
            'additionner deux valeurs',
            'comparer deux valeurs et les échanger si mal ordonnées',
          ],
          bonne: 1,
          explication:
            "Tous les tris répètent : comparer une paire, et l'échanger si elle est à l'envers.",
        },
        {
          type: 'completer',
          enonce: `Complète la comparaison pour mettre la plus petite dans <code>a</code> (attendu a = 2).`,
          extract: ['a', 'b'],
          codeInitial: 'let a = 8, b = 2;\nif (b ___ a) {\n  let temp = a; a = b; b = temp;\n}',
          solution: 'let a = 8, b = 2;\nif (b < a) {\n  let temp = a; a = b; b = temp;\n}',
          verifie: v =>
            (v.a === 2 && v.b === 8) || 'Échange si b est plus petit que a : if (b < a).',
          indice: 'Compare avec < : if (b < a).',
        },
        {
          type: 'bug',
          enonce: `L'échange se fait <b>toujours</b>, même quand c'est déjà en ordre. Ajoute la condition.`,
          extract: ['a', 'b'],
          codeInitial: 'let a = 2, b = 9;\nlet temp = a; a = b; b = temp;',
          solution: 'let a = 2, b = 9;\nif (b < a) {\n  let temp = a; a = b; b = temp;\n}',
          verifie: v =>
            (v.a === 2 && v.b === 9) ||
            "N'échange que si b < a, sinon tu casses un ordre déjà bon.",
          indice: "Entoure l'échange d'un if (b < a) { ... }.",
        },
        {
          type: 'ecrire',
          enonce: `Mets la plus petite valeur dans <code>a</code> (a = 6, b = 1 → attendu a = 1, b = 6).`,
          extract: ['a', 'b'],
          codeInitial: 'let a = 6, b = 1;\n// mets la plus petite dans a (échange conditionnel)\n',
          solution: 'let a = 6, b = 1;\nif (b < a) {\n  let temp = a; a = b; b = temp;\n}',
          verifie: (v, code) =>
            (v.a === 1 && v.b === 6 && /\bif\b/.test(code)) || 'À la fin, a = 1 et b = 6.',
          indice: 'if (b < a) { let temp = a; a = b; b = temp; }',
        },
      ],
      codeInitial:
        '// Mets la plus petite valeur dans a et la plus grande dans b.\n// (Ne les échange QUE si elles sont dans le mauvais ordre !)\n\n',
      indice: "if (b < a) { let temp = a; a = b; b = temp; }  — l'échange sous condition.",
      solution: 'if (b < a) {\n  let temp = a;\n  a = b;\n  b = temp;\n}',
      requis: [
        { re: /\bif\b/, msg: "N'échange que si nécessaire : il faut un if !" },
        { re: /[<>]/, msg: 'Compare a et b avec < ou > !' },
      ],
      scenarios: [
        {
          label: 'a vaut 7 et b vaut 3 (mauvais ordre)',
          env: { a: 7, b: 3 },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
        {
          label: 'a vaut 2 et b vaut 9 (déjà en ordre)',
          env: { a: 2, b: 9 },
          etang: etang(4, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['a', 'b'],
      after(v, sim, env) {
        const petit = Math.min(env.a, env.b),
          grand = Math.max(env.a, env.b);
        if (v.a !== petit || v.b !== grand)
          return `À la fin, a devrait valoir ${petit} et b devrait valoir ${grand} — mais a vaut ${v.a} et b vaut ${v.b}.`;
        allerA(sim, v.a, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "L'ordre n'est pas encore bon !";
      },
    },
    {
      titre: 'Une passe de bulles',
      lecon: `📖 Le <b>tri à bulles</b> parcourt le tableau et compare chaque élément
      avec son <b>voisin de droite</b> : <code>t[i]</code> et <code>t[i + 1]</code>.
      Mauvais ordre ? On les échange ! En une passe, la plus grande valeur
      « remonte » tout au bout, comme une bulle. 🫧`,
      objectif: `Fais <b>UNE passe</b> de tri à bulles sur le tableau <code>nombres</code> :
      compare chaque paire de voisins et échange-les si besoin. Attention à ne pas dépasser la fin du tableau !`,
      decortiquer: [
        {
          titre: 'Comparer chaque voisin',
          code: `let t = [4, 2, 5, 1];
for (let i = 0; i < t.length - 1; i++) {
  if (t[i] > t[i + 1]) {   // voisin de droite
    let temp = t[i]; t[i] = t[i + 1]; t[i + 1] = temp;
  }
}
// après une passe : [2, 4, 1, 5] (le plus grand a « bullé » au bout)`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `En UNE passe de bulles, quelle valeur arrive sûrement au bout ?`,
          options: ['la plus petite', 'la plus grande'],
          bonne: 1,
          explication:
            "La plus grande valeur « remonte » jusqu'au bout à chaque passe, comme une bulle.",
        },
        {
          type: 'completer',
          enonce: `Complète l'index du <b>voisin de droite</b>.`,
          extract: ['t'],
          codeInitial:
            'let t = [3, 1, 2];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i ___ 1]) {\n    let temp = t[i]; t[i] = t[i + 1]; t[i + 1] = temp;\n  }\n}',
          solution:
            'let t = [3, 1, 2];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) {\n    let temp = t[i]; t[i] = t[i + 1]; t[i + 1] = temp;\n  }\n}',
          verifie: v => JSON.stringify(v.t) === '[1,2,3]' || 'Le voisin de droite est t[i + 1].',
          indice: "t[i + 1] est l'élément juste à droite.",
        },
        {
          type: 'bug',
          enonce: `L'échange oublie la variable <b>temp</b> : les valeurs se perdent. Corrige.`,
          extract: ['t'],
          codeInitial:
            'let t = [4, 2, 5, 1];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) {\n    t[i] = t[i + 1];\n    t[i + 1] = t[i];\n  }\n}',
          solution:
            'let t = [4, 2, 5, 1];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) {\n    let temp = t[i];\n    t[i] = t[i + 1];\n    t[i + 1] = temp;\n  }\n}',
          verifie: v =>
            JSON.stringify(v.t) === '[2,4,1,5]' || "Sans temp, t[i] est écrasé avant d'être sauvé.",
          indice: 'let temp = t[i]; t[i] = t[i + 1]; t[i + 1] = temp;',
        },
        {
          type: 'ecrire',
          enonce: `Fais <b>une passe</b> de bulles sur <code>[5, 3, 4]</code> (→ [3, 4, 5]).`,
          extract: ['t'],
          codeInitial: 'let t = [5, 3, 4];\n// une passe de bulles\n',
          solution:
            'let t = [5, 3, 4];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) {\n    let temp = t[i]; t[i] = t[i + 1]; t[i + 1] = temp;\n  }\n}',
          verifie: (v, code) =>
            (JSON.stringify(v.t) === '[3,4,5]' && /\bfor\b/.test(code)) ||
            'Après une passe, t vaut [3, 4, 5].',
          indice: 'Parcours i de 0 à length-2 et échange les voisins mal ordonnés.',
        },
      ],
      codeInitial:
        "// Une passe : compare chaque élément avec son voisin de droite,\n// et échange-les s'ils sont dans le mauvais ordre.\n\n",
      indice:
        'Boucle i de 0 à nombres.length - 2. Si nombres[i] > nombres[i + 1], échange-les avec une variable temp.',
      solution:
        'for (let i = 0; i < nombres.length - 1; i++) {\n  if (nombres[i] > nombres[i + 1]) {\n    let temp = nombres[i];\n    nombres[i] = nombres[i + 1];\n    nombres[i + 1] = temp;\n  }\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /\bif\b/, msg: 'Compare les voisins avec un if !' },
        {
          re: /nombres\s*\[\s*i\s*\]/,
          msg: 'Accède aux éléments avec leur index : nombres[i] et nombres[i + 1]',
        },
      ],
      scenarios: [
        {
          label: 'nombres vaut [4, 2, 5, 1]',
          env: { depart: [4, 2, 5, 1], refuge: 5 },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [5, 0, 'mouche'],
          ]),
        },
        {
          label: 'nombres vaut [3, 1, 2]',
          env: { depart: [3, 1, 2], refuge: 3 },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      api(sim, env) {
        sim.tab = env.depart.slice();
        return { nombres: sim.tab };
      },
      after(v, sim, env) {
        const attendu = env.depart.slice();
        for (let i = 0; i < attendu.length - 1; i++) {
          if (attendu[i] > attendu[i + 1]) {
            const t = attendu[i];
            attendu[i] = attendu[i + 1];
            attendu[i + 1] = t;
          }
        }
        if (JSON.stringify(sim.tab) !== JSON.stringify(attendu))
          return `Après une passe, le tableau devrait être [${attendu.join(', ')}], mais il vaut [${sim.tab.join(', ')}].`;
        allerA(sim, env.refuge, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "La passe de bulles n'est pas encore correcte.";
      },
    },
    {
      titre: 'Le tri à bulles complet',
      lecon: `📖 Une passe ne suffit pas à tout trier — seule la plus grande valeur
      est garantie à sa place ! La solution : <b>répéter la passe</b> autant de fois
      qu'il y a d'éléments, avec une <b>deuxième boucle autour</b> de la première.
      Deux boucles imbriquées : voilà le tri à bulles complet. 🫧🫧`,
      objectif: `Trie <b>complètement</b> le tableau <code>nombres</code> du plus petit au plus grand,
      avec deux boucles imbriquées. La grenouille sautera sur la case du <b>premier</b> élément trié (le plus petit).`,
      decortiquer: [
        {
          titre: 'Répéter la passe',
          code: `for (let p = 0; p < t.length; p++) {       // répète la passe
  for (let j = 0; j < t.length - 1; j++) { // la passe elle-même
    if (t[j] > t[j + 1]) { /* échange */ }
  }
}
// deux boucles imbriquées → tableau entièrement trié`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Pourquoi UNE seule passe ne suffit-elle pas à tout trier ?`,
          options: ['elle ne place que le plus grand', 'elle inverse le tableau'],
          bonne: 0,
          explication:
            'Une passe ne garantit que la position du plus grand ; il faut répéter pour trier le reste.',
        },
        {
          type: 'predire',
          enonce: `Le tri à bulles complet utilise… ?`,
          options: ['une seule boucle', 'deux boucles imbriquées'],
          bonne: 1,
          explication:
            'Une boucle externe répète la passe (elle-même une boucle) autant de fois que nécessaire.',
        },
        {
          type: 'completer',
          enonce: `Complète le voisin de droite pour trier complètement (→ [1, 2, 3]).`,
          extract: ['t'],
          codeInitial:
            'let t = [3, 1, 2];\nfor (let p = 0; p < t.length; p++) {\n  for (let j = 0; j < t.length - 1; j++) {\n    if (t[j] > t[j ___ 1]) {\n      let temp = t[j]; t[j] = t[j + 1]; t[j + 1] = temp;\n    }\n  }\n}',
          solution:
            'let t = [3, 1, 2];\nfor (let p = 0; p < t.length; p++) {\n  for (let j = 0; j < t.length - 1; j++) {\n    if (t[j] > t[j + 1]) {\n      let temp = t[j]; t[j] = t[j + 1]; t[j + 1] = temp;\n    }\n  }\n}',
          verifie: v => JSON.stringify(v.t) === '[1,2,3]' || 'Le voisin est t[j + 1].',
          indice: 't[j + 1].',
        },
        {
          type: 'ecrire',
          enonce: `Trie <b>complètement</b> <code>[4, 2, 5, 1]</code> (→ [1, 2, 4, 5]) avec deux boucles imbriquées.`,
          extract: ['t'],
          codeInitial: 'let t = [4, 2, 5, 1];\n// trie complètement (deux boucles imbriquées)\n',
          solution:
            'let t = [4, 2, 5, 1];\nfor (let p = 0; p < t.length; p++) {\n  for (let j = 0; j < t.length - 1; j++) {\n    if (t[j] > t[j + 1]) {\n      let temp = t[j]; t[j] = t[j + 1]; t[j + 1] = temp;\n    }\n  }\n}',
          verifie: (v, code) =>
            (JSON.stringify(v.t) === '[1,2,4,5]' && /for[\s\S]*for/.test(code)) ||
            'Le tableau trié est [1, 2, 4, 5].',
          indice: 'Enveloppe la passe (boucle j) dans une boucle p qui la répète.',
        },
      ],
      codeInitial:
        '// Le tri complet : répète la passe de bulles avec une boucle\n// AUTOUR de celle que tu connais déjà.\n\nfor (let i = 0; i < nombres.length - 1; i++) {\n  if (nombres[i] > nombres[i + 1]) {\n    let temp = nombres[i];\n    nombres[i] = nombres[i + 1];\n    nombres[i + 1] = temp;\n  }\n}\n',
      indice:
        'Enveloppe la passe dans une boucle de plus : for (let p = 0; p < nombres.length; p++) { ...la passe avec j... }',
      solution:
        'for (let p = 0; p < nombres.length; p++) {\n  for (let j = 0; j < nombres.length - 1; j++) {\n    if (nombres[j] > nombres[j + 1]) {\n      let temp = nombres[j];\n      nombres[j] = nombres[j + 1];\n      nombres[j + 1] = temp;\n    }\n  }\n}',
      requis: [
        {
          re: /for[\s\S]+for/,
          msg: 'Il faut DEUX boucles imbriquées : une passe ne suffit pas à tout trier !',
        },
      ],
      scenarios: [
        {
          label: 'nombres vaut [4, 2, 5, 1, 3]',
          env: { depart: [4, 2, 5, 1, 3] },
          etang: etang(3, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'nombres vaut [9, 7, 8]',
          env: { depart: [9, 7, 8] },
          etang: etang(9, 1, 0, 0, [
            [0, 0],
            [7, 0, 'mouche'],
          ]),
        },
      ],
      api(sim, env) {
        sim.tab = env.depart.slice();
        return { nombres: sim.tab };
      },
      after(v, sim, env) {
        const attendu = env.depart.slice().sort((x, y) => x - y);
        if (JSON.stringify(sim.tab) !== JSON.stringify(attendu))
          return `Le tableau trié devrait être [${attendu.join(', ')}], mais il vaut [${sim.tab.join(', ')}]. Une seule passe ne suffit pas !`;
        allerA(sim, sim.tab[0], 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le tableau n'est pas complètement trié.";
      },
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
        {
          titre: 'Un drapeau pour le verdict',
          code: `let estTrie = true;
for (let i = 0; i < t.length - 1; i++) {
  if (t[i] > t[i + 1]) estTrie = false;   // une paire à l'envers → pas trié
}`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Un tableau est trié (croissant) si… ?`,
          options: [
            "aucun élément n'est plus grand que son voisin de droite",
            'le premier est le plus grand',
          ],
          bonne: 0,
          explication:
            "Trié croissant = chaque élément ≤ son voisin de droite ; une seule paire à l'envers suffit à dire « non ».",
        },
        {
          type: 'completer',
          enonce: `Complète pour baisser le drapeau dès qu'une paire est à l'envers (attendu : false).`,
          extract: ['estTrie'],
          codeInitial:
            'let t = [1, 5, 3];\nlet estTrie = true;\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) estTrie = ___;\n}',
          solution:
            'let t = [1, 5, 3];\nlet estTrie = true;\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) estTrie = false;\n}',
          verifie: v =>
            v.estTrie === false || "5 > 3 : ce tableau n'est pas trié, estTrie = false.",
          indice: 'estTrie = false;',
        },
        {
          type: 'bug',
          enonce: `La comparaison est inversée : un tableau <b>trié</b> est déclaré « pas trié ». Corrige.`,
          extract: ['estTrie'],
          codeInitial:
            'let t = [1, 2, 3];\nlet estTrie = true;\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] < t[i + 1]) estTrie = false;\n}',
          solution:
            'let t = [1, 2, 3];\nlet estTrie = true;\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) estTrie = false;\n}',
          verifie: (v, code) =>
            (v.estTrie === true && />/.test(code)) ||
            "Il faut détecter t[i] > t[i + 1] (mauvais ordre), pas l'inverse.",
          indice: 'Remplace < par > : if (t[i] > t[i + 1]).',
        },
        {
          type: 'ecrire',
          enonce: `Détermine si <code>[4, 1, 6]</code> est trié dans <code>estTrie</code> (→ false).`,
          extract: ['estTrie'],
          codeInitial: 'let t = [4, 1, 6];\nlet estTrie = true;\n// vérifie si t est trié\n',
          solution:
            'let t = [4, 1, 6];\nlet estTrie = true;\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) estTrie = false;\n}',
          verifie: (v, code) =>
            (v.estTrie === false && /\bfor\b/.test(code)) || "4 > 1 : le tableau n'est pas trié.",
          indice: 'Parcours les voisins : si t[i] > t[i + 1], estTrie = false.',
        },
      ],
      codeInitial:
        '// Le tableau est-il trié du plus petit au plus grand ?\n\nlet estTrie = true;\n',
      indice:
        'Boucle sur les index 0 à length - 2 : si valeurs[i] > valeurs[i + 1], alors estTrie = false;',
      solution:
        'let estTrie = true;\nfor (let i = 0; i < valeurs.length - 1; i++) {\n  if (valeurs[i] > valeurs[i + 1]) {\n    estTrie = false;\n  }\n}',
      requis: [
        { re: /\bfor\b/, msg: 'Parcours le tableau avec une boucle !' },
        { re: /\bif\b/, msg: 'Compare chaque paire de voisins avec un if !' },
      ],
      scenarios: [
        {
          label: 'valeurs vaut [1, 3, 5] (trié)',
          env: { valeurs: [1, 3, 5], refuge: 4 },
          etang: etang(6, 1, 0, 0, [
            [0, 0],
            [4, 0, 'mouche'],
          ]),
        },
        {
          label: 'valeurs vaut [2, 5, 4] (pas trié)',
          env: { valeurs: [2, 5, 4], refuge: 2 },
          etang: etang(4, 1, 0, 0, [
            [0, 0],
            [2, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['estTrie'],
      after(v, sim, env) {
        const attendu = env.valeurs.every((n, i) => i === 0 || env.valeurs[i - 1] <= n);
        if (v.estTrie !== attendu)
          return attendu
            ? 'Ce tableau EST trié : estTrie devrait valoir true.'
            : "Ce tableau n'est PAS trié : une paire de voisins est dans le mauvais ordre, estTrie devrait valoir false.";
        allerA(sim, env.refuge, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le verdict n'est pas encore correct.";
      },
      bravo() {
        return "🎉 Comparer, échanger, trier, vérifier : les algorithmes de tri n'ont plus de secret ! 📊🐸";
      },
    },
    {
      titre: 'PROJET — Le marché bien rangé',
      lecon: `📖 Le tri à bulles est une chorégraphie très simple : on compare deux voisins,
      on les échange s'ils sont dans le mauvais ordre, puis on recommence jusqu'à ce que tout soit rangé.
      Une variable temporaire garde la valeur en sécurité pendant l'échange.
      <br><br>💼 <b>Dans une vraie appli :</b> classer des prix, ordonner des dates, ranger des tâches
      ou préparer une liste avant de la chercher plus vite : le tri est partout.
      Ce projet rassemble <b>tout le monde 4</b> : comparaison, échange, boucles imbriquées et tri à bulles.`,
      objectif: `Trie le tableau <code>valeurs</code> dans l'ordre croissant, puis fais en sorte que
      <code>position</code> contienne l'index de <code>cible</code>. La grenouille sautera alors sur la bonne case.
      Si plusieurs valeurs sont égales, garde la première occurrence.`,
      decortiquer: [
        {
          titre: 'Échanger deux voisins',
          code: `let a = 7, b = 3;
if (b < a) {
  const temp = a;
  a = b;
  b = temp;
}
// a contient la plus petite valeur`,
        },
        {
          titre: 'Passer plusieurs fois sur le tableau',
          code: `for (let i = 0; i < valeurs.length; i++) {
  for (let j = 0; j < valeurs.length - 1; j++) {
    if (valeurs[j + 1] < valeurs[j]) {
      const temp = valeurs[j];
      valeurs[j] = valeurs[j + 1];
      valeurs[j + 1] = temp;
    }
  }
}
// plusieurs passes = tableau trié`,
        },
      ],
      exos: [
        {
          type: 'predire',
          enonce: `Après <code>if (b &lt; a) { const temp = a; a = b; b = temp; }</code>,
          que contient <code>a</code> ?`,
          options: ['la plus petite valeur', 'la plus grande valeur'],
          bonne: 0,
          explication:
            "L'échange place la plus petite des deux valeurs dans a, la plus grande dans b.",
        },
        {
          type: 'refactoriser',
          enonce: `Ce code fait le même échange deux fois. Simplifie-le en un seul échange propre,
          sans changer le résultat (<code>a</code> doit finir à <b>3</b> et <code>b</code> à <b>7</b>).`,
          extract: ['a', 'b'],
          codeInitial:
            'let a = 7, b = 3;\nif (b < a) { const temp = a; a = b; b = temp; }\nif (b < a) { const temp = a; a = b; b = temp; }',
          solution: 'let a = 7, b = 3;\nif (b < a) { const temp = a; a = b; b = temp; }',
          verifie: (v, code) => {
            if ((code.match(/if \(b < a\)/g) || []).length !== 1)
              return 'Un seul échange suffit : supprime le doublon.';
            if (v.a !== 3 || v.b !== 7)
              return 'Le résultat doit rester identique : a = 3 et b = 7.';
            return true;
          },
          indice: 'Un seul if (b < a) avec une variable temp.',
        },
        {
          type: 'lire',
          enonce: `Lis le tri à bulles <b>en entier</b>, puis complète les trois trous.`,
          extract: ['valeurs'],
          codeInitial: `let valeurs = [7, 3, 5];
for (let i = 0; i < valeurs.length; i++) {
  for (let j = 0; j < valeurs.length - 1; j++) {
    if (valeurs[j + 1] < valeurs[j]) {
      const temp = valeurs[j];
      valeurs[j] = valeurs[j + 1];
      valeurs[j + 1] = ___;
    }
  }
}
`,
          solution: `let valeurs = [7, 3, 5];
for (let i = 0; i < valeurs.length; i++) {
  for (let j = 0; j < valeurs.length - 1; j++) {
    if (valeurs[j + 1] < valeurs[j]) {
      const temp = valeurs[j];
      valeurs[j] = valeurs[j + 1];
      valeurs[j + 1] = temp;
    }
  }
}
`,
          verifie: v =>
            (v.valeurs[0] === 3 && v.valeurs[1] === 5 && v.valeurs[2] === 7) ||
            'Le tableau doit être trié en ordre croissant.',
          indice: 'temp, puis plusieurs passes sur le tableau.',
        },
        {
          type: 'predire',
          enonce: `Un tri à bulles ne compare qu'avec… ?`,
          options: ['les voisins', 'le premier et le dernier élément'],
          bonne: 0,
          explication:
            'Chaque passe compare les éléments voisins pour faire remonter les plus petits.',
        },
      ],
      codeInitial:
        "// Trie le tableau valeurs, puis place position sur l'index de cible.\n\nlet position = -1;\n",
      indice:
        'Deux boucles imbriquées, compare valeurs[j + 1] à valeurs[j], échange avec temp, puis position = valeurs.indexOf(cible).',
      solution: `for (let i = 0; i < valeurs.length; i++) {
  for (let j = 0; j < valeurs.length - 1; j++) {
    if (valeurs[j + 1] < valeurs[j]) {
      const temp = valeurs[j];
      valeurs[j] = valeurs[j + 1];
      valeurs[j + 1] = temp;
    }
  }
}

let position = valeurs.indexOf(cible);`,
      requis: [
        { re: /\bfor\b/, msg: 'Le tri à bulles a besoin de boucles !' },
        { re: /temp/, msg: 'Conserve la valeur intermédiaire avec temp !' },
        { re: /valeurs\s*\[/, msg: 'Manipule le tableau valeurs directement !' },
      ],
      scenarios: [
        {
          label: 'trier 7, 3, 5',
          env: { valeurs: [7, 3, 5], depart: [7, 3, 5], cible: 5 },
          etang: etang(5, 1, 0, 0, [
            [0, 0],
            [1, 0, 'mouche'],
          ]),
        },
        {
          label: 'trier 9, 1, 4, 6',
          env: { valeurs: [9, 1, 4, 6], depart: [9, 1, 4, 6], cible: 9 },
          etang: etang(7, 1, 0, 0, [
            [0, 0],
            [3, 0, 'mouche'],
          ]),
        },
      ],
      extract: ['position'],
      after(v, sim, env) {
        const attendu = env.depart
          .slice()
          .sort((a, b) => a - b)
          .indexOf(env.cible);
        if (v.position !== attendu)
          return `Après le tri, la cible ${env.cible} devrait être à l'index ${attendu}, mais position vaut ${v.position}.`;
        allerA(sim, v.position, 0);
      },
      check(sim) {
        if (sim.mangees > 0) return true;
        return "Le tri n'a pas encore mené la grenouille à la bonne case.";
      },
      bravo() {
        return '🎉 Comparer, échanger et répéter : le tri à bulles est maintenant sous ton contrôle ! 📊🐸';
      },
    },
  ],
};
